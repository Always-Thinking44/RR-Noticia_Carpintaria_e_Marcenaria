<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Product;
use App\Models\ProductImage;
use App\Services\WebpImageService;
use Illuminate\Database\Seeder;

class CategoryAndProductSeeder extends Seeder
{
    public function run(): void
    {
        $webp = app(WebpImageService::class);

        $categories = [
            [
                'name' => 'Interior & Mobiliário',
                'slug' => 'interior-mobiliario',
                'description' => 'Móveis planeados, lambris, estantes e recepções em madeira maciça e lacados.',
                'sort_order' => 1,
            ],
            [
                'name' => 'Portas & Janelas',
                'slug' => 'portas-janelas',
                'description' => 'Portas interiores e exteriores, caixilharias e portões produzidos à medida.',
                'sort_order' => 2,
            ],
            [
                'name' => 'Exteriores & Jardins',
                'slug' => 'exteriores-jardins',
                'description' => 'Pergolados, treliças, jardineiras e mobiliário tratado para o clima de Luanda.',
                'sort_order' => 3,
            ],
            [
                'name' => 'Escritórios & Restauração',
                'slug' => 'escritorios-restauracao',
                'description' => 'Mobiliário corporativo, secretárias lacadas e peças para restaurantes e comércio.',
                'sort_order' => 4,
            ],
        ];

        $categoryMap = [];
        foreach ($categories as $catData) {
            $category = Category::updateOrCreate(
                ['slug' => $catData['slug']],
                [...$catData, 'is_active' => true],
            );
            $categoryMap[$catData['slug']] = $category->id;
        }

        $products = [
            [
                'category' => 'interior-mobiliario',
                'name' => 'Lambris & Escadas',
                'slug' => 'lambris-escadas',
                'short_description' => 'Divisórias e revestimentos em lambris de madeira maciça, com desenho geométrico personalizado.',
                'wood_types' => 'Sucupira, Moreira, Mussivi',
                'finishes' => 'Verniz acetinado ou mate natural',
                'is_featured' => true,
                'sort_order' => 1,
                'source' => 'products/lambris-escadas.jpg',
                'alt' => 'Lambris de madeira aplicados em escadaria interior',
            ],
            [
                'category' => 'portas-janelas',
                'name' => 'Janelas em Madeira',
                'slug' => 'janelas-em-madeira',
                'short_description' => 'Caixilharia em madeira maciça com vedação em vidro, ideal para varandas e espaços exteriores.',
                'wood_types' => 'Moreira, Tacula',
                'finishes' => 'Tratamento anti-humidade e verniz UV',
                'is_featured' => true,
                'sort_order' => 2,
                'source' => 'products/janelas.jpg',
                'alt' => 'Estrutura envidraçada em madeira, tipo jardim de inverno',
            ],
            [
                'category' => 'escritorios-restauracao',
                'name' => 'Escritórios',
                'slug' => 'escritorios',
                'short_description' => 'Secretárias e mobiliário de gabinete com acabamento lacado de alto brilho.',
                'wood_types' => 'MDF hidrófugo, Folheado natural',
                'finishes' => 'Lacado alto brilho ou acetinado',
                'is_featured' => true,
                'sort_order' => 3,
                'source' => 'products/escritorios.jpg',
                'alt' => 'Secretária de escritório em madeira lacada',
            ],
            [
                'category' => 'interior-mobiliario',
                'name' => 'Hall de Entrada',
                'slug' => 'hall-de-entrada',
                'short_description' => 'Balcões e composições de recepção que definem o carácter de um espaço.',
                'wood_types' => 'Mussivi, Carvalho, Lacado',
                'finishes' => 'Lacado combinado com madeira natural',
                'is_featured' => true,
                'sort_order' => 4,
                'source' => 'products/hall-entrada.jpg',
                'alt' => 'Balcão de recepção em madeira',
            ],
            [
                'category' => 'interior-mobiliario',
                'name' => 'Móveis Sob Medida',
                'slug' => 'moveis-sob-medida',
                'short_description' => 'Estantes e bancadas desenhadas para o espaço exacto e a função exacta que precisa.',
                'wood_types' => 'Moreira, MDF folheado',
                'finishes' => 'Verniz natural, óleo ou lacado',
                'is_featured' => true,
                'sort_order' => 5,
                'source' => 'products/estantes.jpg',
                'alt' => 'Estante e bancada em madeira feita sob medida',
            ],
            [
                'category' => 'exteriores-jardins',
                'name' => 'Jardineiras & Revestimentos',
                'slug' => 'jardineiras-e-revestimentos',
                'short_description' => 'Painéis e jardineiras em madeira que trazem verde e textura a varandas e exteriores.',
                'wood_types' => 'Madeira maciça tratada para exterior',
                'finishes' => 'Impregnação protectora contra sol e chuva',
                'is_featured' => false,
                'sort_order' => 6,
                'source' => 'products/jardineiras.jpg',
                'alt' => 'Painel de madeira com jardineiras suspensas',
            ],
            [
                'category' => 'portas-janelas',
                'name' => 'Portões',
                'slug' => 'portoes',
                'short_description' => 'Portões e vedações robustas, tratadas para resistir ao clima de Luanda.',
                'wood_types' => 'Sucupira, Mussivi maciço',
                'finishes' => 'Tratamento fungicida e verniz marítimo',
                'is_featured' => false,
                'sort_order' => 7,
                'source' => 'products/portoes.jpg',
                'alt' => 'Portão de madeira robusto para residência',
            ],
            [
                'category' => 'exteriores-jardins',
                'name' => 'Pergolados',
                'slug' => 'pergolados',
                'short_description' => 'Estruturas exteriores para sombra e lazer, resistentes à intempérie.',
                'wood_types' => 'Madeira maciça estrutural tratada',
                'finishes' => 'Lasur protector UV de exterior',
                'is_featured' => true,
                'sort_order' => 8,
                'source' => 'products/pergolados.jpg',
                'alt' => 'Pergolado de madeira junto a piscina',
            ],
            [
                'category' => 'escritorios-restauracao',
                'name' => 'Mobiliário de Restauração',
                'slug' => 'mobiliario-de-restauracao',
                'short_description' => 'Bancos, mesas e revestimentos pensados para espaços de restauração e comércio.',
                'wood_types' => 'Moreira, Eucalipto tratado, Estofo',
                'finishes' => 'Verniz de alta resistência ao desgaste',
                'is_featured' => false,
                'sort_order' => 9,
                'source' => 'products/mobiliario-restauracao.jpg',
                'alt' => 'Mesas e bancos estofados em restaurante',
            ],
            [
                'category' => 'exteriores-jardins',
                'name' => 'Treliças & Coberturas',
                'slug' => 'trelicas-e-coberturas',
                'short_description' => 'Treliças em madeira que filtram a luz e criam privacidade em qualquer exterior.',
                'wood_types' => 'Moreira tratada',
                'finishes' => 'Lasur protector mate',
                'is_featured' => false,
                'sort_order' => 10,
                'source' => 'products/trelicas.jpg',
                'alt' => 'Treliça de madeira decorativa em jardim',
            ],
            [
                'category' => 'portas-janelas',
                'name' => 'Portas',
                'slug' => 'portas',
                'short_description' => 'Portas interiores e exteriores, produzidas e instaladas à medida do vão.',
                'wood_types' => 'Mussivi, Moreira, Sucupira',
                'finishes' => 'Verniz natural, acetinado ou lacado',
                'is_featured' => false,
                'sort_order' => 11,
                'source' => 'products/portas.jpg',
                'alt' => 'Instalação de porta de madeira interior',
            ],
            [
                'category' => 'exteriores-jardins',
                'name' => 'Mesas & Bancos Exteriores',
                'slug' => 'mesas-e-bancos-exteriores',
                'short_description' => 'Conjuntos de mesa e banco em madeira tratada, prontos para uso ao ar livre.',
                'wood_types' => 'Madeira maciça tratada para exterior',
                'finishes' => 'Óleo protector e verniz exterior',
                'is_featured' => false,
                'sort_order' => 12,
                'source' => 'products/mesas-exterior.jpg',
                'alt' => 'Mesa e bancos de madeira para exterior',
            ],
        ];

        foreach ($products as $item) {
            $product = Product::updateOrCreate(
                ['slug' => $item['slug']],
                [
                    'category_id' => $categoryMap[$item['category']],
                    'name' => $item['name'],
                    'short_description' => $item['short_description'],
                    'description' => $item['short_description'].' Produzido pela R.R. Notícia na Urbanização Nova Vida, Luanda, com medição no local e montagem incluída.',
                    'wood_types' => $item['wood_types'],
                    'finishes' => $item['finishes'],
                    'dimensions_note' => 'Fabricado sob medida após levantamento técnico no local.',
                    'is_featured' => $item['is_featured'],
                    'is_active' => true,
                    'sort_order' => $item['sort_order'],
                ],
            );

            $sourcePath = base_path('_legacy_assets/'.$item['source']);
            if (is_file($sourcePath)) {
                $webpPath = $webp->convertFromPath(
                    sourceAbsolutePath: $sourcePath,
                    targetRelativePath: 'products/'.$item['slug'].'.webp',
                    maxWidth: 1600,
                );

                ProductImage::updateOrCreate(
                    ['product_id' => $product->id, 'is_cover' => true],
                    [
                        'path_webp' => $webpPath,
                        'alt_text' => $item['alt'],
                        'sort_order' => 0,
                    ],
                );
            }
        }
    }
}
