<?php

namespace App\Http\Controllers;

use App\Models\Partner;
use App\Models\Project;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class AboutController extends Controller
{
    public function __invoke(): Response
    {
        $projects = Project::query()
            ->where('is_active', true)
            ->orderByDesc('is_featured')
            ->orderByDesc('completed_year')
            ->get()
            ->map(fn (Project $project) => [
                'id' => $project->id,
                'title' => $project->title,
                'slug' => $project->slug,
                'client_name' => $project->client_name,
                'location' => $project->location,
                'completed_year' => $project->completed_year,
                'summary' => $project->summary,
                'before_image' => $project->before_image ? Storage::disk('public')->url($project->before_image) : null,
                'after_image' => $project->after_image ? Storage::disk('public')->url($project->after_image) : null,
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
            'title' => 'Sobre Nós & Obras — R.R. Notícia',
            'description' => 'Conheça a história da R.R. Notícia em Luanda, a nossa oficina na Urbanização Nova Vida, parceiros e obras Antes & Depois.',
            'og_title' => 'Sobre Nós & Obras — R.R. Notícia',
            'og_description' => '15 anos de experiência em carpintaria e marcenaria em Luanda, com reconhecimento legal desde 2017.',
            'og_image' => Storage::disk('public')->url('site/about-worker.webp'),
            'og_url' => route('about'),
        ];

        return Inertia::render('About', [
            'projects' => $projects,
            'partners' => $partners,
            'seo' => $seo,
        ])->withViewData(['seo' => $seo]);
    }
}
