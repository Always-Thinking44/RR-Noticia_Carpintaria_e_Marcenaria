<?php

namespace App\Http\Controllers;

use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class ServiceController extends Controller
{
    public function __invoke(): Response
    {
        $seo = [
            'title' => 'Serviços & Materiais — R.R. Notícia',
            'description' => 'Carpintaria, marcenaria, tecnologias de móveis e manutenção em Luanda. Conheça o nosso processo da medição à montagem.',
            'og_title' => 'Serviços & Materiais — R.R. Notícia',
            'og_description' => 'Da medição técnica em obra à montagem final em Luanda.',
            'og_image' => Storage::disk('public')->url('site/material-1.webp'),
            'og_url' => route('services'),
        ];

        return Inertia::render('Services', [
            'materials' => [
                [
                    'title' => 'Madeiras maciças seleccionadas',
                    'description' => 'Trabalhamos com sucupira, moreira, mussivi e tacula tratadas para o clima de Luanda.',
                    'image' => Storage::disk('public')->url('site/material-1.webp'),
                ],
                [
                    'title' => 'Lacados, folheados e ferragens',
                    'description' => 'Acabamentos de alta resistência, vernizes UV, lacados acetinados e ferragens de precisão.',
                    'image' => Storage::disk('public')->url('site/material-2.webp'),
                ],
            ],
            'seo' => $seo,
        ])->withViewData(['seo' => $seo]);
    }
}
