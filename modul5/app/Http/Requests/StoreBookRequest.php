<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreBookRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $isPatch = $this->isMethod('PATCH');

        return [
            'title' => $isPatch ? 'sometimes|string|max:255' : 'required|string|max:255',
            'author' => $isPatch ? 'sometimes|string|max:255' : 'required|string|max:255',
            'file_path' => $isPatch
                ? 'sometimes|nullable|image|mimes:jpg,jpeg,png,webp|max:2048'
                : 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
        ];
    }

    public function messages(): array
    {
        return [
            'title.required' => 'Judul buku wajib diisi',
            'author.required' => 'Nama penulis wajib diisi',
            'file_path.image' => 'File cover harus berupa gambar',
            'file_path.mimes' => 'Format gambar harus jpg, jpeg, png, atau webp',
            'file_path.max' => 'Ukuran gambar maksimal 2MB',
        ];
    }
}
