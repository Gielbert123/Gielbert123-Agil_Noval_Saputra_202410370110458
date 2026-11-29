<?php

namespace Database\Seeders;

use App\Models\Book;
use Illuminate\Database\Seeder;

class BookSeeder extends Seeder
{
    public function run(): void
    {
        Book::firstOrCreate(
            ['title' => 'Laskar Pelangi'],
            ['author' => 'Andrea Hirata', 'is_available' => true]
        );

        Book::firstOrCreate(
            ['title' => 'Bumi Manusia'],
            ['author' => 'Pramoedya Ananta Toer', 'is_available' => true]
        );
    }
}
