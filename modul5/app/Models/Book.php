<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Book extends Model
{
    protected $fillable = [
        'title',
        'author',
        'is_available',
        'member_id',
        'file_path',
    ];

    protected $casts = [
        'is_available' => 'boolean',
    ];

    public function member()
    {
        return $this->belongsTo(Member::class);
    }
}
