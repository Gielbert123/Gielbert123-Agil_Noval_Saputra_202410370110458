<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

// TODO: Lengkapi Model ini agar Member terhubung dengan Book.

class Member extends Model
{
    // TODO 2: Isi fillable dengan kolom yang boleh diisi melalui mass assignment
    protected $fillable = ['name'];

    /*
     * TODO 3: Definisikan relasi hasMany ke Model Book.
     * Ingat: satu Member dapat meminjam banyak Book.
     */
    public function books()
    {
        return $this->hasMany(Book::class);
    }
}
