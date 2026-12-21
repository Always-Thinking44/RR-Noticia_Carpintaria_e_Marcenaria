<?php

namespace Tests\Feature;

use App\Mail\QuoteSubmittedMail;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class QuoteRequestTest extends TestCase
{
    use RefreshDatabase;

    public function test_quote_page_preselects_product_from_query_string(): void
    {
        $category = Category::create(['name' => 'Portas', 'slug' => 'portas', 'is_active' => true]);
        $product = Product::create([
            'category_id' => $category->id,
            'name' => 'Portas',
            'slug' => 'portas',
            'is_active' => true,
        ]);

        $this->get('/orcamento?produto=portas')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Quote')
                ->where('selectedProductId', $product->id)
            );
    }

    public function test_quote_form_validates_and_stores_request_with_attachment(): void
    {
        Mail::fake();
        Storage::fake('public');

        $this->post('/orcamento', [])->assertSessionHasErrors([
            'service_type',
            'client_name',
            'phone_whatsapp',
            'details',
        ]);

        $file = UploadedFile::fake()->image('planta.jpg', 800, 600);

        $response = $this->post('/orcamento', [
            'service_type' => 'Marcenaria Sob Medida',
            'client_name' => 'João Silva',
            'phone_whatsapp' => '+244923000000',
            'email' => 'joao@example.com',
            'location' => 'Urbanização Nova Vida',
            'details' => 'Roupeiro de 3 metros em sucupira.',
            'attachment' => $file,
        ]);

        $response->assertRedirect('/orcamento');
        $response->assertSessionHas('success');

        $this->assertDatabaseHas('quote_requests', [
            'client_name' => 'João Silva',
            'phone_whatsapp' => '+244923000000',
            'status' => 'novo',
        ]);

        Mail::assertSent(QuoteSubmittedMail::class);
    }
}
