<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Project extends Model
{
    protected $fillable = [
        'title',
        'slug',
        'client_name',
        'location',
        'completed_year',
        'summary',
        'before_image',
        'after_image',
        'is_featured',
        'is_active',
    ];

    protected function casts(): array
    {
        return [
            'completed_year' => 'integer',
            'is_featured' => 'boolean',
            'is_active' => 'boolean',
        ];
    }
}
