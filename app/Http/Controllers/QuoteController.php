<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreQuoteRequest;
use App\Mail\QuoteSubmittedMail;
use App\Models\Product;
use App\Models\QuoteRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class QuoteController extends Controller
{
    public function create(Request $request): Response
    {
        $products = Product::query()
            ->where('is_active', true)
            ->orderBy('sort_order')
            ->get(['id', 'name', 'slug']);

        $selectedSlug = $request->string('produto')->toString();
        $selectedProduct = $selectedSlug !== ''
            ? $products->firstWhere('slug', $selectedSlug)
            : null;

        $seo = [
            'title' => 'Pedir Orçamento — R.R. Notícia',
            'description' => 'Solicite um orçamento de carpintaria ou marcenaria sob medida em Luanda. Envie medidas ou foto de referência.',
            'og_title' => 'Pedir Orçamento — R.R. Notícia',
            'og_description' => 'Atendimento em Luanda e Urbanização Nova Vida. Resposta rápida por WhatsApp ou e-mail.',
            'og_image' => Storage::disk('public')->url('site/hero-worker.webp'),
            'og_url' => route('quote.create'),
        ];

        return Inertia::render('Quote', [
            'products' => $products,
            'selectedProductId' => $selectedProduct?->id,
            'seo' => $seo,
        ])->withViewData(['seo' => $seo]);
    }

    public function store(StoreQuoteRequest $request): RedirectResponse
    {
        $data = $request->validated();

        if ($request->hasFile('attachment')) {
            $data['attachment_path'] = $request->file('attachment')->store('quotes', 'public');
        }

        unset($data['attachment']);
        $data['status'] = 'novo';

        $quote = QuoteRequest::create($data);

        $recipient = config('mail.from.address');
        if (is_string($recipient) && $recipient !== '') {
            Mail::to($recipient)->send(new QuoteSubmittedMail($quote));
        }

        return redirect()
            ->route('quote.create')
            ->with('success', 'Pedido de orçamento enviado com sucesso! A nossa equipa entrará em contacto em breve.');
    }
}
