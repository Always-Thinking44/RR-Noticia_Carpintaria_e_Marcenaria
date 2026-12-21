<?php

namespace Tests\Feature;

use App\Models\Category;
use App\Models\Partner;
use App\Models\Product;
use App\Models\ProductImage;
use App\Models\Project;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class PublicPagesTest extends TestCase
{
    use RefreshDatabase;

    public function test_home_page_renders_featured_products_partners_and_og_tags(): void
    {
        $category = Category::create([
            'name' => 'Interior',
            'slug' => 'interior',
            'sort_order' => 1,
            'is_active' => true,
        ]);

        $product = Product::create([
            'category_id' => $category->id,
            'name' => 'Lambris & Escadas',
            'slug' => 'lambris-escadas',
            'short_description' => 'Revestimento em madeira maciça.',
            'is_featured' => true,
            'is_active' => true,
            'sort_order' => 1,
        ]);

        ProductImage::create([
            'product_id' => $product->id,
            'path_webp' => 'products/lambris-escadas.webp',
            'alt_text' => 'Lambris de madeira',
            'is_cover' => true,
            'sort_order' => 0,
        ]);

        Partner::create([
            'name' => 'IPIKK-NV',
            'logo_path' => 'partners/ipikk-nv.webp',
            'sort_order' => 1,
            'is_active' => true,
        ]);

        $response = $this->get('/');

        $response->assertOk()
            ->assertSee('property="og:title"', false)
            ->assertSee('R.R. Notícia', false)
            ->assertInertia(fn (Assert $page) => $page
                ->component('Home')
                ->has('featuredProducts', 1)
                ->has('partners', 1)
            );
    }

    public function test_products_index_filters_by_category_and_search(): void
    {
        $cat1 = Category::create(['name' => 'Portas', 'slug' => 'portas', 'is_active' => true]);
        $cat2 = Category::create(['name' => 'Exteriores', 'slug' => 'exteriores', 'is_active' => true]);

        Product::create([
            'category_id' => $cat1->id,
            'name' => 'Porta Maciça',
            'slug' => 'porta-macica',
            'is_active' => true,
        ]);

        Product::create([
            'category_id' => $cat2->id,
            'name' => 'Pergolado Jardim',
            'slug' => 'pergolado-jardim',
            'is_active' => true,
        ]);

        $this->get('/produtos?categoria=portas')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Products/Index')
                ->has('products.data', 1)
                ->where('products.data.0.slug', 'porta-macica')
            );

        $this->get('/produtos?pesquisa=Pergolado')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Products/Index')
                ->has('products.data', 1)
                ->where('products.data.0.slug', 'pergolado-jardim')
            );
    }

    public function test_product_show_renders_seo_and_returns_404_for_inactive(): void
    {
        $category = Category::create(['name' => 'Portas', 'slug' => 'portas', 'is_active' => true]);

        $active = Product::create([
            'category_id' => $category->id,
            'name' => 'Porta Pivotante',
            'slug' => 'porta-pivotante',
            'short_description' => 'Porta sob medida em Sucupira.',
            'is_active' => true,
        ]);

        Product::create([
            'category_id' => $category->id,
            'name' => 'Produto Oculto',
            'slug' => 'produto-oculto',
            'is_active' => false,
        ]);

        $this->get('/produtos/'.$active->slug)
            ->assertOk()
            ->assertSee('Porta Pivotante | R.R. Notícia', false)
            ->assertSee('"@type":"Product"', false)
            ->assertInertia(fn (Assert $page) => $page
                ->component('Products/Show')
                ->where('product.slug', 'porta-pivotante')
            );

        $this->get('/produtos/produto-oculto')->assertNotFound();
    }

    public function test_gallery_services_about_and_sitemap_routes(): void
    {
        $category = Category::create(['name' => 'Interior', 'slug' => 'interior', 'is_active' => true]);
        $product = Product::create([
            'category_id' => $category->id,
            'name' => 'Estante',
            'slug' => 'estante',
            'is_active' => true,
        ]);
        ProductImage::create([
            'product_id' => $product->id,
            'path_webp' => 'products/estante.webp',
            'is_cover' => true,
        ]);
        Project::create([
            'title' => 'Obra Teste',
            'slug' => 'obra-teste',
            'after_image' => 'projects/obra-after.webp',
            'is_active' => true,
        ]);

        $this->get('/galeria')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Gallery')
                ->has('photos', 2)
            );

        $this->get('/servicos')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page->component('Services'));

        $this->get('/sobre')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('About')
                ->has('projects', 1)
            );

        $this->get('/sitemap.xml')
            ->assertOk()
            ->assertHeader('Content-Type', 'application/xml; charset=UTF-8')
            ->assertSee('/produtos/estante', false)
            ->assertSee('/galeria', false);
    }
}
