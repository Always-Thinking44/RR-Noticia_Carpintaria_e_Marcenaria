<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />

        @php
            $seoData = $seo ?? ($page['props']['seo'] ?? []);
            $metaTitle = $seoData['title'] ?? config('app.name', 'R.R. Notícia');
            $metaDescription = $seoData['description'] ?? 'R.R. Notícia — Carpintaria e marcenaria sob medida em Luanda.';
            $ogTitle = $seoData['og_title'] ?? $metaTitle;
            $ogDescription = $seoData['og_description'] ?? $metaDescription;
            $ogImage = $seoData['og_image'] ?? asset('images/og-default.jpg');
            $ogUrl = $seoData['og_url'] ?? url()->current();
        @endphp

        <title inertia>{{ $metaTitle }}</title>
        <meta name="description" content="{{ $metaDescription }}" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="{{ $ogTitle }}" />
        <meta property="og:description" content="{{ $ogDescription }}" />
        <meta property="og:image" content="{{ $ogImage }}" />
        <meta property="og:url" content="{{ $ogUrl }}" />

        @viteReactRefresh
        @vite(['resources/css/app.css', 'resources/js/app.jsx'])
        @inertiaHead
    </head>
    <body>
        @inertia
    </body>
</html>
