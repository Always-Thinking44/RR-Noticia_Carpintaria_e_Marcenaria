import { Head, Link } from '@inertiajs/react';
import MainLayout from '../Layouts/MainLayout';

function getBentoClasses(index) {
    const pattern = index % 7;
    if (pattern === 0) return 'md:col-span-2 md:row-span-2 min-h-[320px] md:min-h-[440px]';
    if (pattern === 3) return 'md:col-span-2 min-h-[240px] md:min-h-[260px]';
    if (pattern === 5) return 'md:col-span-2 min-h-[240px] md:min-h-[260px]';
    return 'min-h-[220px] md:min-h-[210px]';
}

export default function Gallery({ photos = [], seo }) {
    return (
        <MainLayout whatsappContext="Olá R.R. Notícia! Estive a ver a galeria de trabalhos e gostaria de pedir um orçamento.">
            <Head title={seo?.title ?? 'Galeria de Trabalhos — R.R. Notícia'} />

            <section className="bg-paper border-b border-line py-14">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div className="space-y-3 max-w-2xl">
                        <h1 className="text-4xl sm:text-5xl font-semibold text-charcoal">
                            Galeria de oficina e obras
                        </h1>
                        <p className="text-stone leading-relaxed">
                            Fotografias reais de peças, portas, pergolados e mobiliário entregues em Luanda. Clique em qualquer imagem para ver os detalhes da linha ou obra.
                        </p>
                    </div>
                    <Link
                        href="/orcamento"
                        className="px-5 py-3 rounded-md bg-wood hover:bg-wood-dark text-white font-medium text-sm transition-colors self-start md:self-auto"
                    >
                        Pedir orçamento
                    </Link>
                </div>
            </section>

            <section className="bg-paper-alt py-14">
                <div className="max-w-6xl mx-auto px-4 sm:px-6">
                    {photos.length === 0 ? (
                        <div className="rounded-lg bg-white border border-line p-12 text-center text-stone">
                            Ainda não existem fotografias publicadas na galeria.
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 auto-rows-fr gap-4">
                            {photos.map((photo, index) => (
                                <Link
                                    key={photo.id}
                                    href={photo.href}
                                    className={`group relative overflow-hidden rounded-lg bg-paper border border-line ${getBentoClasses(index)}`}
                                >
                                    <img
                                        src={photo.url}
                                        alt={photo.alt}
                                        loading="lazy"
                                        className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-charcoal/80 via-charcoal/35 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        <p className="font-display text-base font-semibold text-white">
                                            {photo.title}
                                        </p>
                                        <p className="text-xs text-stone-200">
                                            {photo.subtitle}
                                        </p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </MainLayout>
    );
}
