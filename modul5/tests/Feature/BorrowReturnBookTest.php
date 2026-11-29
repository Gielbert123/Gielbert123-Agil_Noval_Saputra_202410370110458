<?php

namespace Tests\Feature;

use App\Models\Book;
use App\Models\Member;
use Illuminate\Foundation\Testing\DatabaseTransactions;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class BorrowReturnBookTest extends TestCase
{
    use DatabaseTransactions;

    public function test_jwt_auth_middleware_and_borrow_return_flow(): void
    {
        $member = Member::firstOrCreate(['id' => 1], ['name' => 'Member Test']);
        $book = Book::create([
            'title' => 'Testing Book',
            'author' => 'Tester',
            'is_available' => true,
        ]);

        $this->getJson('/api/auth/me')->assertStatus(401);
        $this->postJson("/api/members/{$member->id}/borrow-book", [
            'book_id' => $book->id,
        ])->assertStatus(401);

        $registerResponse = $this->postJson('/api/auth/register', [
            'name' => 'Praktikan',
            'email' => 'praktikan@library.test',
            'password' => 'secret123',
        ]);
        $registerResponse->assertStatus(201)
            ->assertJsonPath('message', 'User registered successfully');

        $this->postJson('/api/auth/login', [
            'email' => 'praktikan@library.test',
            'password' => 'wrongpass',
        ])->assertStatus(401);

        $loginResponse = $this->postJson('/api/auth/login', [
            'email' => 'praktikan@library.test',
            'password' => 'secret123',
        ]);
        $loginResponse->assertStatus(200)
            ->assertJsonStructure(['message', 'user', 'token']);

        $token = $loginResponse->json('token');

        $this->withHeader('Authorization', "Bearer {$token}")
            ->getJson('/api/auth/me')
            ->assertStatus(200)
            ->assertJsonPath('user.email', 'praktikan@library.test');

        $this->withHeader('Authorization', "Bearer {$token}")
            ->postJson("/api/members/{$member->id}/borrow-book", [
                'book_id' => $book->id,
            ])
            ->assertStatus(200)
            ->assertJson(['message' => 'Buku berhasil dipinjam']);

        $book->refresh();
        $this->assertFalse((bool) $book->is_available);
        $this->assertEquals($member->id, $book->member_id);

        $this->getJson("/api/members/{$member->id}")
            ->assertStatus(200)
            ->assertJsonPath('data.id', $member->id);

        $this->withHeader('Authorization', "Bearer {$token}")
            ->patchJson("/api/members/{$member->id}/return-book/{$book->id}")
            ->assertStatus(200)
            ->assertJson(['message' => 'Buku berhasil dikembalikan']);

        $book->refresh();
        $this->assertTrue((bool) $book->is_available);
        $this->assertNull($book->member_id);

        $this->withHeader('Authorization', "Bearer {$token}")
            ->postJson('/api/auth/logout')
            ->assertStatus(200)
            ->assertJson(['message' => 'Successfully logged out']);
    }

    public function test_book_file_upload_on_store_and_patch(): void
    {
        Storage::fake('public');

        $image1 = UploadedFile::fake()->image('cover1.jpg', 300, 400);
        $storeResponse = $this->post('/api/books', [
            'title' => 'Buku Dengan Cover',
            'author' => 'Penulis Hebat',
            'file_path' => $image1,
        ], ['Accept' => 'application/json']);

        $storeResponse->assertStatus(201)
            ->assertJsonPath('data.title', 'Buku Dengan Cover');

        $bookId = $storeResponse->json('data.id');
        $firstPath = $storeResponse->json('data.file_path');
        $this->assertNotNull($firstPath);
        Storage::disk('public')->assertExists($firstPath);
        $this->assertStringContainsString('/storage/' . $firstPath, $storeResponse->json('data.file_url'));

        $image2 = UploadedFile::fake()->image('cover2.png', 300, 400);
        $updateResponse = $this->post("/api/books/{$bookId}", [
            '_method' => 'PATCH',
            'title' => 'Buku Cover Diperbarui',
            'file_path' => $image2,
        ], ['Accept' => 'application/json']);

        $updateResponse->assertStatus(200)
            ->assertJsonPath('data.title', 'Buku Cover Diperbarui');

        $secondPath = $updateResponse->json('data.file_path');
        Storage::disk('public')->assertMissing($firstPath);
        Storage::disk('public')->assertExists($secondPath);
    }

    public function test_book_validation_errors_return_422(): void
    {
        $this->postJson('/api/books', [
            'title' => '',
            'author' => '',
        ])->assertStatus(422)
            ->assertJsonValidationErrors(['title', 'author']);
    }
}
