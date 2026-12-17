<?php

namespace Database\Seeders;

use App\Models\Partner;
use App\Services\WebpImageService;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class PartnerSeeder extends Seeder
{
    public function run(): void
    {
        $webp = app(WebpImageService::class);

        $partners = [
            ['name' => 'IPIKK-NV', 'file' => 'partners/ipikk.jpg', 'sort_order' => 1],
            ['name' => 'Hospital Américo Boa Vida', 'file' => 'partners/hospital.jpg', 'sort_order' => 2],
            ['name' => "Lulu's Grill", 'file' => 'partners/lulus.jpg', 'sort_order' => 3],
            ['name' => 'PWSIX', 'file' => 'partners/pwsix.jpg', 'sort_order' => 4],
            ['name' => 'Parceiro na Área da Saúde', 'file' => 'partners/saude.jpg', 'sort_order' => 5],
            ['name' => 'Patricil', 'file' => 'partners/patricil.jpg', 'sort_order' => 6],
            ['name' => 'No Clima', 'file' => 'partners/noclima.jpg', 'sort_order' => 7],
            ['name' => 'Centro de Hemodiálise Pluribus Africa', 'file' => 'partners/hemodialise.jpg', 'sort_order' => 8],
        ];

        foreach ($partners as $item) {
            $sourcePath = base_path('_legacy_assets/'.$item['file']);
            $slug = Str::slug($item['name']);
            $logoPath = is_file($sourcePath)
                ? $webp->convertFromPath($sourcePath, 'partners/'.$slug.'.webp', maxWidth: 800)
                : 'partners/'.$slug.'.webp';

            Partner::updateOrCreate(
                ['name' => $item['name']],
                [
                    'logo_path' => $logoPath,
                    'sort_order' => $item['sort_order'],
                    'is_active' => true,
                ],
            );
        }
    }
}
