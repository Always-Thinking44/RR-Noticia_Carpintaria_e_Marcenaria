<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class ProductController extends Controller
{
    public function index(Request $request): Response
    {
        $categorySlug = $request->string('categoria')->toString();
        $search = trim($request->string('pesquisa')->toString());

        $categories = Category::query()
            ->where('is_active', true)
            ->orderBy('sort_order')
            ->get(['id', 'name', 'slug']);

        $products = Product::query()
            ->with(['category', 'coverImage', 'images'])
            ->where('is_active', true)
            ->when($categorySlug !== '', fn ($q) => $q->whereHas('category', fn ($c) => $c->where('slug', $categorySlug)))
            ->when($search !== '', function ($q) use ($search) {
                $q->where(function ($inner) use ($search) {
                    $inner->where('name', 'like', "%{$search}%")
                        ->orWhere('short_description', 'like', "%{$search}%")
                        ->orWhere('wood_types', 'like', "%{$search}%");
                });
            })
            ->orderBy('sort_order')
            ->paginate(12)
            ->withQueryString()
            ->through(fn (Product $product) => [
                'id' => $product->id,
                'name' => $product->name,
                'slug' => $product->slug,
                'short_description' => $product->short_description,
                'wood_types' => $product->wood_types,
                'category' => $product->category ? [
                    'name' => $product->category->name,
                    'slug' => $product->category->slug,
                ] : null,
                'image' => $this->coverUrl($product),
                'alt' => $product->coverImage?->alt_text ?? $product->name,
            ]);

        $seo = [
            'title' => 'Catálogo de Produtos — R.R. Notícia',
            'description' => 'Explore móveis sob medida, portas, janelas, pergolados, escritórios e soluções de marcenaria produzidos em Luanda pela R.R. Notícia.',
            'og_title' => 'Catálogo de Produtos — R.R. Notícia',
            'og_description' => 'Peças e soluções de carpintaria e marcenaria sob medida em Luanda.',
            'og_image' => Storage::disk('public')->url('site/hero-worker.webp'),
            'og_url' => route('products.index'),
        ];

        return Inertia::render('Products/Index', [
            'products' => $products,
            'categories' => $categories,
            'filters' => [
                'categoria' => $categorySlug,
                'pesquisa' => $search,
            ],
            'seo' => $seo,
        ])->withViewData(['seo' => $seo]);
    }

    public function show(string $slug): Response
    {
        $product = Product::query()
            ->with(['category', 'images', 'coverImage'])
            ->where('slug', $slug)
            ->where('is_active', true)
            ->firstOrFail();

        $images = $product->images->map(fn ($img) => [
            'id' => $img->id,
            'url' => Storage::disk('public')->url($img->path_webp),
            'alt' => $img->alt_text ?? $product->name,
            'is_cover' => $img->is_cover,
        ])->values();

        $coverUrl = $this->coverUrl($product) ?? Storage::disk('public')->url('site/hero-worker.webp');

        $relatedProducts = Product::query()
            ->with(['coverImage', 'images'])
            ->where('is_active', true)
            ->where('category_id', $product->category_id)
            ->where('id', '!=', $product->id)
            ->orderBy('sort_order')
            ->take(3)
            ->get()
            ->map(fn (Product $item) => [
                'id' => $item->id,
                'name' => $item->name,
                'slug' => $item->slug,
                'short_description' => $item->short_description,
                'image' => $this->coverUrl($item),
            ]);

        $seo = [
            'title' => "{$product->name} — R.R. Notícia",
            'description' => $product->short_description ?? $product->description ?? $product->name,
            'og_title' => "{$product->name} | R.R. Notícia Carpintaria & Marcenaria",
            'og_description' => $product->short_description ?? 'Peça produzida sob medida em Luanda pela R.R. Notícia.',
            'og_image' => $coverUrl,
            'og_url' => route('products.show', $product->slug),
            'json_ld' => [
                '@context' => 'https://schema.org',
                '@type' => 'Product',
                'name' => $product->name,
                'description' => $product->description ?? $product->short_description,
                'image' => $coverUrl,
                'category' => $product->category?->name,
                'brand' => [
                    '@type' => 'Brand',
                    'name' => 'R.R. Notícia',
                ],
            ],
        ];

        return Inertia::render('Products/Show', [
            'product' => [
                'id' => $product->id,
                'name' => $product->name,
                'slug' => $product->slug,
                'short_description' => $product->short_description,
                'description' => $product->description,
                'wood_types' => $product->wood_types,
                'finishes' => $product->finishes,
                'dimensions_note' => $product->dimensions_note,
                'category' => $product->category ? [
                    'name' => $product->category->name,
                    'slug' => $product->category->slug,
                ] : null,
                'images' => $images,
            ],
            'relatedProducts' => $relatedProducts,
            'seo' => $seo,
        ])->withViewData(['seo' => $seo]);
    }

    private function coverUrl(Product $product): ?string
    {
        $path = $product->coverImage?->path_webp ?? $product->images->first()?->path_webp;

        return $path ? Storage::disk('public')->url($path) : null;
    }
}
