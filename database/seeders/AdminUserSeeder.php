<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class AdminUserSeeder extends Seeder
{
    public function run(): void
    {
        User::firstOrCreate(
            ['email' => 'admin@rrnoticia.ao'],
            [
                'name' => 'Administrador R.R. Notícia',
                'password' => 'password',
                'email_verified_at' => now(),
            ],
        );
    }
}
