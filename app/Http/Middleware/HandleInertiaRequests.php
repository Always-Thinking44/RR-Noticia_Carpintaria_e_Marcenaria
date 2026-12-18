<?php

namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @var string
     */
    protected $rootView = 'app';

    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            'site' => [
                'name' => 'R.R. Notícia',
                'legalName' => 'R.R. Notícia — Prestação de Serviços, Lda.',
                'nif' => '5427617245',
                'address' => 'Av. Pedro de Castro Van-Dúnem Loy, Urbanização Nova Vida, por trás do Xyami Shopping, Rua 45, Luanda, Angola',
                'shortAddress' => 'Urbanização Nova Vida, Rua 45, Luanda',
                'whatsappNumber' => '244937569440',
                'whatsappUrl' => 'https://wa.me/244937569440',
                'facebookUrl' => 'https://www.facebook.com/rrnoticia1/',
                'instagramUrl' => 'https://www.instagram.com/rrnoticia_carpintaria/',
                'images' => [
                    'logo' => Storage::disk('public')->url('site/logo.webp'),
                    'hero' => Storage::disk('public')->url('site/hero-worker.webp'),
                    'about' => Storage::disk('public')->url('site/about-worker.webp'),
                    'footer' => Storage::disk('public')->url('site/footer-worker.webp'),
                    'material1' => Storage::disk('public')->url('site/material-1.webp'),
                    'material2' => Storage::disk('public')->url('site/material-2.webp'),
                ],
            ],
            'flash' => [
                'success' => fn () => $request->session()->get('success'),
            ],
        ];
    }
}
