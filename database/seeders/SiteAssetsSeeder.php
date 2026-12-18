<?php

namespace Database\Seeders;

use App\Services\WebpImageService;
use Illuminate\Database\Seeder;

class SiteAssetsSeeder extends Seeder
{
    public function run(): void
    {
        $webp = app(WebpImageService::class);

        $assets = [
            ['source' => 'logo.jpg', 'target' => 'site/logo.webp', 'maxWidth' => 600],
            ['source' => 'hero-worker.jpg', 'target' => 'site/hero-worker.webp', 'maxWidth' => 1600],
            ['source' => 'about-worker.jpg', 'target' => 'site/about-worker.webp', 'maxWidth' => 1400],
            ['source' => 'footer-worker.jpg', 'target' => 'site/footer-worker.webp', 'maxWidth' => 1400],
            ['source' => 'material-1.jpg', 'target' => 'site/material-1.webp', 'maxWidth' => 1200],
            ['source' => 'material-2.jpg', 'target' => 'site/material-2.webp', 'maxWidth' => 1200],
        ];

        foreach ($assets as $asset) {
            $sourcePath = base_path('_legacy_assets/'.$asset['source']);
            if (is_file($sourcePath)) {
                $webp->convertFromPath($sourcePath, $asset['target'], maxWidth: $asset['maxWidth']);
            }
        }
    }
}
