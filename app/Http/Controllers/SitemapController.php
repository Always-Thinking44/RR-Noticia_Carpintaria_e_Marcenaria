<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Response;

class SitemapController extends Controller
{
    public function __invoke(): Response
    {
        $staticUrls = [
            ['loc' => url('/'), 'priority' => '1.0'],
            ['loc' => route('products.index'), 'priority' => '0.9'],
            ['loc' => route('gallery'), 'priority' => '0.8'],
            ['loc' => route('services'), 'priority' => '0.8'],
            ['loc' => route('about'), 'priority' => '0.8'],
            ['loc' => route('quote.create'), 'priority' => '0.9'],
        ];

        $products = Product::query()
            ->where('is_active', true)
            ->orderBy('sort_order')
            ->get(['slug', 'updated_at']);

        $xml = view('sitemap', [
            'staticUrls' => $staticUrls,
            'products' => $products,
        ])->render();

        return response($xml, 200, ['Content-Type' => 'application/xml; charset=UTF-8']);
    }
}
