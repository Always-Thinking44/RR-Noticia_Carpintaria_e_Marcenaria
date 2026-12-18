<?php

namespace App\Http\Controllers;

use App\Models\Partner;
use App\Models\Product;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    public function __invoke(): Response
    {
        $featuredProducts = Product::query()
            ->with(['category', 'coverImage', 'images'])
            ->where('is_active', true)
            ->orderByDesc('is_featured')
            ->orderBy('sort_order')
            ->take(8)
            ->get()
            ->map(fn (Product $product) => [
                'id' => $product->id,
                'name' => $product->name,
                'slug' => $product->slug,
                'short_description' => $product->short_description,
                'category' => $product->category?->name,
                'image' => $this->productImageUrl($product),
                'alt' => $product->coverImage?->alt_text ?? $product->name,
            ]);

        $partners = Partner::query()
            ->where('is_active', true)
            ->orderBy('sort_order')
            ->get()
            ->map(fn (Partner $partner) => [
                'id' => $partner->id,
                'name' => $partner->name,
                'logo' => Storage::disk('public')->url($partner->logo_path),
                'website_url' => $partner->website_url,
            ]);

        $seo = [
            'title' => 'R.R. Notícia — Carpintaria & Marcenaria em Luanda',
            'description' => 'R.R. Notícia — Prestação de Serviços, Lda. Carpintaria, marcenaria e móveis sob medida em Luanda, Angola. Conservamos a tradição com olhos na inovação.',
            'og_title' => 'R.R. Notícia — Carpintaria & Marcenaria em Luanda',
            'og_description' => 'Carpintaria, marcenaria e móveis sob medida em Luanda, Angola. Há 15 anos a conservar a tradição com olhos na inovação.',
            'og_image' => Storage::disk('public')->url('site/hero-worker.webp'),
            'og_url' => url('/'),
        ];

        return Inertia::render('Home', [
            'featuredProducts' => $featuredProducts,
            'partners' => $partners,
            'seo' => $seo,
        ])->withViewData(['seo' => $seo]);
    }

    private function productImageUrl(Product $product): ?string
    {
        $path = $product->coverImage?->path_webp ?? $product->images->first()?->path_webp;

        return $path ? Storage::disk('public')->url($path) : null;
    }
}
