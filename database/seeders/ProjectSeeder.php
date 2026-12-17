<?php

namespace Database\Seeders;

use App\Models\Project;
use App\Services\WebpImageService;
use Illuminate\Database\Seeder;

class ProjectSeeder extends Seeder
{
    public function run(): void
    {
        $webp = app(WebpImageService::class);

        $beforePath = is_file(base_path('_legacy_assets/reforma.jpg'))
            ? $webp->convertFromPath(base_path('_legacy_assets/reforma.jpg'), 'projects/reforma-espaco-comercial-before.webp', maxWidth: 1600)
            : null;

        $afterPath = is_file(base_path('_legacy_assets/restauracao.jpg'))
            ? $webp->convertFromPath(base_path('_legacy_assets/restauracao.jpg'), 'projects/reforma-espaco-comercial-after.webp', maxWidth: 1600)
            : null;

        Project::updateOrCreate(
            ['slug' => 'reforma-espaco-restauracao-luanda'],
            [
                'title' => 'Reforma e Mobiliário de Espaço de Restauração',
                'client_name' => "Lulu's Grill",
                'location' => 'Luanda, Angola',
                'completed_year' => 2024,
                'summary' => 'Remodelação integral com bancos estofados, mesas em madeira maciça e revestimentos acústicos.',
                'before_image' => $beforePath,
                'after_image' => $afterPath,
                'is_featured' => true,
                'is_active' => true,
            ],
        );
    }
}
