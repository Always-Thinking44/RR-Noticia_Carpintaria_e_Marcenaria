<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $this->call([
            AdminUserSeeder::class,
            SiteAssetsSeeder::class,
            CategoryAndProductSeeder::class,
            PartnerSeeder::class,
            ProjectSeeder::class,
        ]);
    }
}
