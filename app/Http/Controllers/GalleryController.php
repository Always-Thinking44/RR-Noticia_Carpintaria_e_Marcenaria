<?php

namespace App\Http\Controllers;

use App\Models\ProductImage;
use App\Models\Project;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class GalleryController extends Controller
{
    public function __invoke(): Response
    {
        $productPhotos = ProductImage::query()
            ->with('product:id,name,slug,category_id', 'product.category:id,name')
            ->whereHas('product', fn ($q) => $q->where('is_active', true))
            ->orderByDesc('is_cover')
            ->orderBy('sort_order')
            ->get()
            ->map(fn (ProductImage $img) => [
                'id' => 'product-'.$img->id,
                'url' => Storage::disk('public')->url($img->path_webp),
                'title' => $img->product->name,
                'subtitle' => $img->product->category?->name ?? 'Marcenaria',
                'alt' => $img->alt_text ?? $img->product->name,
                'href' => route('products.show', $img->product->slug),
            ]);

        $projectPhotos = Project::query()
            ->where('is_active', true)
            ->whereNotNull('after_image')
            ->orderByDesc('completed_year')
            ->get()
            ->map(fn (Project $project) => [
                'id' => 'project-'.$project->id,
                'url' => Storage::disk('public')->url($project->after_image),
                'title' => $project->title,
                'subtitle' => $project->client_name ?? 'Obra concluída',
                'alt' => $project->title,
                'href' => route('about'),
            ]);

        $photos = $projectPhotos->concat($productPhotos)->values();

        $seo = [
            'title' => 'Galeria de Trabalhos — R.R. Notícia',
            'description' => 'Fotografias reais de carpintaria, marcenaria, portas, janelas e mobiliário sob medida produzidos em Luanda pela R.R. Notícia.',
            'og_title' => 'Galeria de Trabalhos — R.R. Notícia',
            'og_description' => 'Veja de perto os acabamentos e obras em madeira realizados pela nossa oficina em Luanda.',
            'og_image' => Storage::disk('public')->url('site/hero-worker.webp'),
            'og_url' => route('gallery'),
        ];

        return Inertia::render('Gallery', [
            'photos' => $photos,
            'seo' => $seo,
        ])->withViewData(['seo' => $seo]);
    }
}
