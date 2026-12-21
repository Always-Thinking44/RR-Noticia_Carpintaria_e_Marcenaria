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

            <section className="bg-ink py-16 border-b border-walnut-light">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-4">
                    <p className="font-mono text-xs uppercase tracking-[0.16em] text-gold-bright">
                        Catálogo
                    </p>
                    <h1 className="text-4xl sm:text-5xl font-semibold text-cream-soft">
                        Peças e soluções sob medida
                    </h1>
                    <p className="text-tan max-w-2xl">
                        Explore o nosso trabalho em carpintaria, marcenaria, portas, janelas, exteriores e mobiliário corporativo em Luanda.
                    </p>
                </div>
            </section>

            <section className="bg-ivory text-ink-soft py-14">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
                    {/* Filtros */}
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                        <div className="flex flex-wrap gap-2">
                            <button
                                type="button"
                                onClick={() => applyFilters('', search)}
                                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                                    activeCategory === ''
                                        ? 'bg-ink text-cream-soft'
                                        : 'bg-white border border-ivory-line text-tan-dark hover:border-gold'
                                }`}
                            >
                                Todos
                            </button>
                            {categories.map((cat) => (
                                <button
                                    key={cat.id}
                                    type="button"
                                    onClick={() => applyFilters(cat.slug, search)}
                                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                                        activeCategory === cat.slug
                                            ? 'bg-ink text-cream-soft'
                                            : 'bg-white border border-ivory-line text-tan-dark hover:border-gold'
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
                                className="flex-1 px-4 py-2 rounded-xl bg-white border border-ivory-line text-sm text-ink-soft focus:outline-none focus:border-gold"
                            />
                            <button
                                type="submit"
                                className="px-4 py-2 rounded-xl bg-gold hover:bg-gold-bright text-ink font-semibold text-sm transition-colors"
                            >
                                Filtrar
                            </button>
                        </form>
                    </div>

                    {/* Grelha */}
                    {products.data.length === 0 ? (
                        <div className="rounded-2xl bg-white border border-ivory-line p-12 text-center space-y-3">
                            <p className="text-lg font-medium text-ink-soft">
                                Nenhum produto encontrado para este filtro.
                            </p>
                            <button
                                type="button"
                                onClick={() => {
                                    setSearch('');
                                    applyFilters('', '');
                                }}
                                className="text-sm font-semibold text-gold-deep hover:underline"
                            >
                                Limpar filtros
                            </button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {products.data.map((product) => (
                                <Link
                                    key={product.id}
                                    href={`/produtos/${product.slug}`}
                                    className="rounded-2xl bg-white border border-ivory-line overflow-hidden hover:border-gold transition-colors group flex flex-col"
                                >
                                    <div className="aspect-[4/3] bg-walnut overflow-hidden">
                                        {product.image && (
                                            <img
                                                src={product.image}
                                                alt={product.alt}
                                                loading="lazy"
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                            />
                                        )}
                                    </div>
                                    <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                                        <div className="space-y-2">
                                            {product.category && (
                                                <span className="font-mono text-[11px] uppercase tracking-wider text-gold-deep">
                                                    {product.category.name}
                                                </span>
                                            )}
                                            <h2 className="text-xl font-semibold text-ink-soft">
                                                {product.name}
                                            </h2>
                                            <p className="text-sm text-tan-dark line-clamp-2">
                                                {product.short_description}
                                            </p>
                                        </div>
                                        <span className="text-sm font-semibold text-gold-deep pt-2 inline-block">
                                            Ver detalhes &rarr;
                                        </span>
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
                                    className={`px-3.5 py-2 rounded-lg text-sm border transition-colors ${
                                        link.active
                                            ? 'bg-ink text-cream-soft border-ink'
                                            : link.url
                                                ? 'bg-white border-ivory-line text-ink-soft hover:border-gold'
                                                : 'bg-white/50 border-ivory-line text-tan-dark/50 cursor-not-allowed'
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
