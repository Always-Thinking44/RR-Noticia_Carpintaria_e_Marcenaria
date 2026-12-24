<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />

        @php
            $seoData = $seo ?? ($page['props']['seo'] ?? []);
            $metaTitle = $seoData['title'] ?? config('app.name', 'R.R. Notícia — Carpintaria & Marcenaria em Luanda');
            $metaDescription = $seoData['description'] ?? 'R.R. Notícia — Prestação de Serviços, Lda. Carpintaria, marcenaria e móveis sob medida em Luanda, Angola.';
            $ogTitle = $seoData['og_title'] ?? $metaTitle;
            $ogDescription = $seoData['og_description'] ?? $metaDescription;
            $ogImage = $seoData['og_image'] ?? \Illuminate\Support\Facades\Storage::disk('public')->url('site/hero-worker.webp');
            $ogUrl = $seoData['og_url'] ?? url()->current();
            $jsonLd = $seoData['json_ld'] ?? [
                '@context' => 'https://schema.org',
                '@type' => 'HomeAndConstructionBusiness',
                'name' => 'R.R. Notícia — Prestação de Serviços, Lda.',
                'description' => 'Carpintaria, marcenaria e móveis sob medida em Luanda, Angola. A conservar a tradição com olhos na inovação desde 2017.',
                'url' => url('/'),
                'image' => $ogImage,
                'telephone' => '+244937569440',
                'address' => [
                    '@type' => 'PostalAddress',
                    'streetAddress' => 'Av. Pedro de Castro Van-Dúnem Loy, Urbanização Nova Vida, Rua 45',
                    'addressLocality' => 'Luanda',
                    'addressCountry' => 'AO',
                ],
                'areaServed' => 'Luanda, Angola',
                'sameAs' => [
                    'https://www.facebook.com/rrnoticia1/',
                    'https://www.instagram.com/rrnoticia_carpintaria/',
                ],
            ];
        @endphp

        <title inertia>{{ $metaTitle }}</title>
        <meta name="description" content="{{ $metaDescription }}" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="{{ $ogTitle }}" />
        <meta property="og:description" content="{{ $ogDescription }}" />
        <meta property="og:image" content="{{ $ogImage }}" />
        <meta property="og:url" content="{{ $ogUrl }}" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="{{ $ogTitle }}" />
        <meta name="twitter:description" content="{{ $ogDescription }}" />
        <meta name="twitter:image" content="{{ $ogImage }}" />

        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Libre+Baskerville:ital,wght@0,700;1,700&family=Lato:wght@400;700&family=Red+Hat+Mono:wght@500&display=swap" rel="stylesheet">

        <script type="application/ld+json">{!! json_encode($jsonLd, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) !!}</script>

        @viteReactRefresh
        @vite(['resources/css/app.css', 'resources/js/app.jsx'])
        @inertiaHead
    </head>
    <body class="bg-surface text-on-surface font-body antialiased selection:bg-accent selection:text-on-accent">
        @inertia
    </body>
</html>
