import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';
import MainLayout from '../../Layouts/MainLayout';

export default function ProductsIndex({ products, categories = [], filters = {}, seo }) {
    const [search, setSearch] = useState(filters.pesquisa ?? '');
    const activeCategory = filters.categoria ?? '';

    const applyFilters = (nextCategory, nextSearch) => {
        const params = {};
        if (nextCategory) params.categoria = nextCategory;
        if (nextSearch.trim()) params.pesquisa = nextSearch.trim();

        router.get('/produtos', params, {
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    };

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        applyFilters(activeCategory, search);
    };

    return (
        <MainLayout whatsappContext="Olá R.R. Notícia! Estou a ver o vosso catálogo de produtos e gostaria de um orçamento.">
            <Head title={seo?.title ?? 'Catálogo — R.R. Notícia'} />

            <section className="bg-paper border-b border-line py-14">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-3">
                    <h1 className="text-4xl sm:text-5xl font-semibold text-charcoal">
                        Catálogo de peças sob medida
                    </h1>
                    <p className="text-stone max-w-2xl">
                        Explore o nosso trabalho em carpintaria, marcenaria, portas, janelas, exteriores e mobiliário corporativo em Luanda.
                    </p>
                </div>
            </section>

            <section className="bg-paper-alt py-14">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
                    {/* Filtros */}
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                        <div className="flex flex-wrap gap-2">
                            <button
                                type="button"
                                onClick={() => applyFilters('', search)}
                                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                                    activeCategory === ''
                                        ? 'bg-wood text-white'
                                        : 'bg-paper border border-line text-stone hover:text-charcoal'
                                }`}
                            >
                                Todos
                            </button>
                            {categories.map((cat) => (
                                <button
                                    key={cat.id}
                                    type="button"
                                    onClick={() => applyFilters(cat.slug, search)}
                                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                                        activeCategory === cat.slug
                                            ? 'bg-wood text-white'
                                            : 'bg-paper border border-line text-stone hover:text-charcoal'
                                    }`}
                                >
                                    {cat.name}
                                </button>
                            ))}
                        </div>

                        <form onSubmit={handleSearchSubmit} className="flex gap-2 w-full lg:w-80">
                            <input
                                type="search"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Pesquisar peça ou madeira..."
                                className="flex-1 px-3.5 py-2 rounded-md bg-white border border-line text-sm text-charcoal focus:outline-none focus:border-wood"
                            />
                            <button
                                type="submit"
                                className="px-4 py-2 rounded-md bg-wood hover:bg-wood-dark text-white font-medium text-sm transition-colors"
                            >
                                Filtrar
                            </button>
                        </form>
                    </div>

                    {/* Grelha */}
                    {products.data.length === 0 ? (
                        <div className="rounded-lg bg-white border border-line p-12 text-center space-y-3">
                            <p className="text-lg font-medium text-charcoal">
                                Nenhum produto encontrado para este filtro.
                            </p>
                            <button
                                type="button"
                                onClick={() => {
                                    setSearch('');
                                    applyFilters('', '');
                                }}
                                className="text-sm font-medium text-wood underline underline-offset-4"
                            >
                                Limpar filtros
                            </button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                            {products.data.map((product) => (
                                <Link
                                    key={product.id}
                                    href={`/produtos/${product.slug}`}
                                    className="group flex flex-col space-y-3"
                                >
                                    <div className="aspect-[4/3] rounded-lg overflow-hidden bg-paper border border-line">
                                        {product.image && (
                                            <img
                                                src={product.image}
                                                alt={product.alt}
                                                loading="lazy"
                                                className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                                            />
                                        )}
                                    </div>
                                    <div className="space-y-1">
                                        {product.category && (
                                            <span className="text-xs text-stone">
                                                {product.category.name}
                                            </span>
                                        )}
                                        <h2 className="text-xl font-semibold text-charcoal group-hover:text-wood transition-colors">
                                            {product.name}
                                        </h2>
                                        <p className="text-sm text-stone line-clamp-2">
                                            {product.short_description}
                                        </p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}

                    {/* Paginação */}
                    {products.links && products.links.length > 3 && (
                        <nav className="flex justify-center flex-wrap gap-2 pt-4" aria-label="Paginação">
                            {products.links.map((link, idx) => (
                                <button
                                    key={idx}
                                    type="button"
                                    disabled={!link.url}
                                    onClick={() => link.url && router.visit(link.url, { preserveState: true })}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                    className={`px-3.5 py-2 rounded-md text-sm border transition-colors ${
                                        link.active
                                            ? 'bg-wood text-white border-wood'
                                            : link.url
                                                ? 'bg-white border-line text-charcoal hover:border-wood'
                                                : 'bg-paper border-line text-stone-light/60 cursor-not-allowed'
                                    }`}
                                />
                            ))}
                        </nav>
                    )}
                </div>
            </section>
        </MainLayout>
    );
}
