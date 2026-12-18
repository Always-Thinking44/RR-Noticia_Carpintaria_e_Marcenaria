import { Head, Link, usePage } from '@inertiajs/react';
import useEmblaCarousel from 'embla-carousel-react';
import { useCallback, useState } from 'react';
import MainLayout from '../../Layouts/MainLayout';

export default function ProductShow({ product, relatedProducts = [], seo }) {
    const { site } = usePage().props;
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [emblaRef, emblaApi] = useEmblaCarousel({ loop: product.images.length > 1 });

    const selectSlide = useCallback(
        (index) => {
            setSelectedIndex(index);
            emblaApi?.scrollTo(index);
        },
        [emblaApi],
    );

    const whatsappHref = `${site.whatsappUrl}?text=${encodeURIComponent(
        `Olá R.R. Notícia! Gostaria de pedir um orçamento para: ${product.name}.`,
    )}`;

    return (
        <MainLayout whatsappContext={`Olá R.R. Notícia! Gostaria de informações sobre ${product.name}.`}>
            <Head title={seo?.title ?? `${product.name} — R.R. Notícia`} />

            <section className="bg-paper py-12 lg:py-16">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
                    <nav className="text-sm text-stone flex items-center gap-2">
                        <Link href="/" className="hover:text-wood">Início</Link>
                        <span>/</span>
                        <Link href="/produtos" className="hover:text-wood">Produtos</Link>
                        <span>/</span>
                        <span className="text-charcoal font-medium">{product.name}</span>
                    </nav>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                        {/* Galeria Embla */}
                        <div className="lg:col-span-7 space-y-4">
                            <div className="overflow-hidden rounded-lg border border-line bg-paper-alt" ref={emblaRef}>
                                <div className="flex">
                                    {product.images.map((img) => (
                                        <div key={img.id} className="flex-[0_0_100%] aspect-[4/3]">
                                            <img
                                                src={img.url}
                                                alt={img.alt}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {product.images.length > 1 && (
                                <div className="flex gap-3 overflow-x-auto pb-1">
                                    {product.images.map((img, idx) => (
                                        <button
                                            key={img.id}
                                            type="button"
                                            onClick={() => selectSlide(idx)}
                                            className={`w-20 h-16 rounded-md overflow-hidden border-2 shrink-0 transition-colors ${
                                                selectedIndex === idx ? 'border-wood' : 'border-line opacity-70 hover:opacity-100'
                                            }`}
                                        >
                                            <img src={img.url} alt={img.alt} className="w-full h-full object-cover" />
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Informação */}
                        <div className="lg:col-span-5 space-y-6">
                            {product.category && (
                                <span className="inline-block text-sm font-medium text-wood">
                                    {product.category.name}
                                </span>
                            )}
                            <h1 className="text-3xl sm:text-4xl font-semibold text-charcoal">
                                {product.name}
                            </h1>
                            <p className="text-stone leading-relaxed">
                                {product.description || product.short_description}
                            </p>

                            <div className="border-y border-line divide-y divide-line text-sm">
                                {product.wood_types && (
                                    <div className="py-3 flex justify-between gap-4">
                                        <span className="text-stone">Madeiras</span>
                                        <span className="text-charcoal font-medium text-right">{product.wood_types}</span>
                                    </div>
                                )}
                                {product.finishes && (
                                    <div className="py-3 flex justify-between gap-4">
                                        <span className="text-stone">Acabamentos</span>
                                        <span className="text-charcoal font-medium text-right">{product.finishes}</span>
                                    </div>
                                )}
                                {product.dimensions_note && (
                                    <div className="py-3 flex justify-between gap-4">
                                        <span className="text-stone">Dimensões</span>
                                        <span className="text-charcoal font-medium text-right">{product.dimensions_note}</span>
                                    </div>
                                )}
                            </div>

                            <div className="flex flex-col sm:flex-row gap-3 pt-2">
                                <Link
                                    href={`/orcamento?produto=${product.slug}`}
                                    className="flex-1 text-center px-6 py-3.5 rounded-md bg-wood hover:bg-wood-dark text-white font-medium text-sm transition-colors"
                                >
                                    Pedir orçamento desta peça
                                </Link>
                                <a
                                    href={whatsappHref}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-1 text-center px-6 py-3.5 rounded-md border border-wood text-wood hover:bg-paper-alt font-medium text-sm transition-colors"
                                >
                                    WhatsApp directo
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Relacionados */}
                    {relatedProducts.length > 0 && (
                        <div className="pt-12 border-t border-line space-y-6">
                            <h2 className="text-2xl font-semibold text-charcoal">
                                Outras peças da mesma categoria
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                                {relatedProducts.map((item) => (
                                    <Link
                                        key={item.id}
                                        href={`/produtos/${item.slug}`}
                                        className="group space-y-2"
                                    >
                                        <div className="aspect-[4/3] rounded-lg overflow-hidden bg-paper-alt border border-line">
                                            {item.image && (
                                                <img
                                                    src={item.image}
                                                    alt={item.name}
                                                    loading="lazy"
                                                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                                                />
                                            )}
                                        </div>
                                        <h3 className="text-lg font-semibold text-charcoal group-hover:text-wood transition-colors">
                                            {item.name}
                                        </h3>
                                        <p className="text-xs text-stone line-clamp-2">{item.short_description}</p>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </section>
        </MainLayout>
    );
}
