import { Head, Link, usePage } from '@inertiajs/react';
import useEmblaCarousel from 'embla-carousel-react';
import { useCallback, useEffect, useState } from 'react';
import MainLayout from '../Layouts/MainLayout';

function AnimatedCounter({ target, suffix = '' }) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        let frame;
        const duration = 900;
        const start = performance.now();

        const step = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            setCount(Math.round(target * progress));
            if (progress < 1) {
                frame = requestAnimationFrame(step);
            }
        };

        frame = requestAnimationFrame(step);
        return () => cancelAnimationFrame(frame);
    }, [target]);

    return (
        <span>
            {count}
            {suffix}
        </span>
    );
}

const services = [
    {
        title: 'Carpintaria',
        description:
            'Estruturas, coberturas e elementos em madeira concebidos e montados com precisão para durar décadas.',
    },
    {
        title: 'Marcenaria',
        description:
            'Móveis e peças de acabamento fino, desenhados sob medida para cada espaço e cada cliente.',
    },
    {
        title: 'Tecnologias de Móveis',
        description:
            'Processos e acabamentos actuais aplicados ao mobiliário, unindo técnica tradicional e inovação.',
    },
    {
        title: 'Manutenção',
        description:
            'Reparação e conservação de estruturas e mobiliário existentes, devolvendo-lhes vida útil.',
    },
];

export default function Home({ featuredProducts = [], partners = [], seo }) {
    const { site } = usePage().props;
    const [isCarouselPaused, setIsCarouselPaused] = useState(false);
    const [emblaRef, emblaApi] = useEmblaCarousel({
        align: 'start',
        loop: featuredProducts.length > 1,
    });

    const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
    const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

    useEffect(() => {
        if (!emblaApi || featuredProducts.length <= 1 || isCarouselPaused) {
            return undefined;
        }

        const interval = setInterval(() => {
            emblaApi.scrollNext();
        }, 3800);

        return () => clearInterval(interval);
    }, [emblaApi, featuredProducts.length, isCarouselPaused]);

    return (
        <MainLayout whatsappContext="Olá R.R. Notícia! Vi o vosso site e gostaria de pedir um orçamento.">
            <Head title={seo?.title ?? 'R.R. Notícia — Carpintaria & Marcenaria em Luanda'} />

            {/* Hero */}
            <section className="relative overflow-hidden border-b border-walnut-light">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                    <div className="lg:col-span-7 space-y-6">
                        <p className="font-mono text-xs tracking-[0.18em] uppercase text-gold-bright">
                            Desde 2017 &middot; Luanda, Angola
                        </p>
                        <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold leading-[1.12] text-cream-soft">
                            Conservamos a tradição com olhos na{' '}
                            <span className="text-gold-bright italic">inovação</span>.
                        </h1>
                        <p className="text-lg text-tan max-w-xl leading-relaxed">
                            Carpintaria, marcenaria e móveis sob medida, feitos à mão em Luanda para residências, comércios e empresas.
                        </p>
                        <div className="flex flex-wrap gap-3 pt-2">
                            <Link
                                href="/orcamento"
                                className="px-6 py-3.5 rounded-xl bg-gold hover:bg-gold-bright text-ink font-semibold text-sm transition-colors"
                            >
                                Pedir orçamento
                            </Link>
                            <Link
                                href="/produtos"
                                className="px-6 py-3.5 rounded-xl border border-gold/50 hover:border-gold-bright text-cream-soft font-medium text-sm transition-colors"
                            >
                                Explorar catálogo
                            </Link>
                        </div>
                    </div>

                    <div className="lg:col-span-5">
                        <div className="relative rounded-2xl overflow-hidden border border-walnut-light shadow-2xl aspect-[4/5]">
                            <img
                                src={site.images.hero}
                                alt="Artesão da R.R. Notícia na oficina em Luanda"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Contadores */}
            <section className="bg-walnut border-b border-walnut-light">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                    <div>
                        <p className="font-display text-3xl sm:text-4xl font-semibold text-gold-bright">
                            <AnimatedCounter target={15} suffix="+" />
                        </p>
                        <p className="text-xs font-mono uppercase tracking-wider text-tan mt-1">
                            Anos de experiência
                        </p>
                    </div>
                    <div>
                        <p className="font-display text-3xl sm:text-4xl font-semibold text-gold-bright">
                            <AnimatedCounter target={2017} />
                        </p>
                        <p className="text-xs font-mono uppercase tracking-wider text-tan mt-1">
                            Reconhecimento legal
                        </p>
                    </div>
                    <div>
                        <p className="font-display text-3xl sm:text-4xl font-semibold text-gold-bright">
                            <AnimatedCounter target={12} suffix="+" />
                        </p>
                        <p className="text-xs font-mono uppercase tracking-wider text-tan mt-1">
                            Linhas sob medida
                        </p>
                    </div>
                    <div>
                        <p className="font-display text-3xl sm:text-4xl font-semibold text-gold-bright">
                            <AnimatedCounter target={100} suffix="%" />
                        </p>
                        <p className="text-xs font-mono uppercase tracking-wider text-tan mt-1">
                            Produção em Luanda
                        </p>
                    </div>
                </div>
            </section>

            {/* Sobre */}
            <section className="bg-ivory text-ink-soft py-20">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    <div className="lg:col-span-5">
                        <div className="rounded-2xl overflow-hidden border border-ivory-line shadow-md aspect-[4/3]">
                            <img
                                src={site.images.about}
                                alt="Artesão da R.R. Notícia a trabalhar madeira com tupia"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                    <div className="lg:col-span-7 space-y-5">
                        <p className="font-mono text-xs uppercase tracking-[0.16em] text-gold-deep">
                            Quem Somos
                        </p>
                        <h2 className="text-3xl sm:text-4xl font-semibold text-ink-soft leading-tight">
                            Oficina angolana dedicada à madeira bem trabalhada.
                        </h2>
                        <p className="text-tan-dark leading-relaxed">
                            A <strong>{site.legalName}</strong> (NIF {site.nif}) é uma empresa de direito angolano sediada na Urbanização Nova Vida, em Luanda. Actuamos há 15 anos no sector da carpintaria e marcenaria, com reconhecimento legal desde 2017.
                        </p>
                        <Link
                            href="/sobre"
                            className="inline-flex items-center gap-2 text-sm font-semibold text-gold-deep hover:text-ink-soft transition-colors"
                        >
                            Conhecer a nossa história e obras &rarr;
                        </Link>
                    </div>
                </div>
            </section>

            {/* Serviços */}
            <section className="bg-ink py-20 border-y border-walnut-light">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                        <div>
                            <p className="font-mono text-xs uppercase tracking-[0.16em] text-gold-bright">
                                O Que Fazemos
                            </p>
                            <h2 className="text-3xl sm:text-4xl font-semibold text-cream-soft mt-2">
                                Quatro frentes de trabalho, uma mesma exigência.
                            </h2>
                        </div>
                        <Link
                            href="/servicos"
                            className="text-sm font-medium text-gold-bright hover:underline shrink-0"
                        >
                            Ver processo e materiais &rarr;
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {services.map((service, idx) => (
                            <div
                                key={service.title}
                                className="rounded-2xl bg-walnut border border-walnut-light p-6 space-y-3 hover:border-gold/60 transition-colors"
                            >
                                <span className="font-mono text-xs text-gold-bright">
                                    0{idx + 1}
                                </span>
                                <h3 className="text-xl font-semibold text-cream-soft">
                                    {service.title}
                                </h3>
                                <p className="text-sm text-tan leading-relaxed">
                                    {service.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Carrossel de Produtos em Destaque (Embla) */}
            <section className="bg-ivory text-ink-soft py-20">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                        <div>
                            <p className="font-mono text-xs uppercase tracking-[0.16em] text-gold-deep">
                                Catálogo em Destaque
                            </p>
                            <h2 className="text-3xl sm:text-4xl font-semibold text-ink-soft mt-2">
                                Trabalhos reais realizados em Luanda.
                            </h2>
                        </div>

                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                onClick={scrollPrev}
                                aria-label="Produto anterior"
                                className="w-10 h-10 rounded-full border border-ivory-line bg-white hover:border-gold-deep flex items-center justify-center text-ink-soft transition-colors"
                            >
                                &larr;
                            </button>
                            <button
                                type="button"
                                onClick={scrollNext}
                                aria-label="Próximo produto"
                                className="w-10 h-10 rounded-full border border-ivory-line bg-white hover:border-gold-deep flex items-center justify-center text-ink-soft transition-colors"
                            >
                                &rarr;
                            </button>
                        </div>
                    </div>

                    <div
                        className="overflow-hidden"
                        ref={emblaRef}
                        onMouseEnter={() => setIsCarouselPaused(true)}
                        onMouseLeave={() => setIsCarouselPaused(false)}
                        onTouchStart={() => setIsCarouselPaused(true)}
                        onTouchEnd={() => setIsCarouselPaused(false)}
                    >
                        <div className="flex -ml-4">
                            {featuredProducts.map((product) => (
                                <div
                                    key={product.id}
                                    className="pl-4 flex-[0_0_85%] sm:flex-[0_0_48%] lg:flex-[0_0_32%]"
                                >
                                    <Link
                                        href={`/produtos/${product.slug}`}
                                        className="block h-full rounded-2xl bg-white border border-ivory-line overflow-hidden hover:border-gold transition-colors group"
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
                                        <div className="p-5 space-y-2">
                                            {product.category && (
                                                <span className="font-mono text-[11px] uppercase tracking-wider text-gold-deep">
                                                    {product.category}
                                                </span>
                                            )}
                                            <h3 className="text-xl font-semibold text-ink-soft">
                                                {product.name}
                                            </h3>
                                            <p className="text-sm text-tan-dark line-clamp-2">
                                                {product.short_description}
                                            </p>
                                        </div>
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="text-center pt-2">
                        <Link
                            href="/produtos"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-ink text-cream-soft hover:bg-walnut font-semibold text-sm transition-colors"
                        >
                            Ver catálogo completo &rarr;
                        </Link>
                    </div>
                </div>
            </section>

            {/* Parceiros */}
            <section className="bg-walnut py-20 border-t border-walnut-light">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10 text-center">
                    <div className="max-w-2xl mx-auto space-y-3">
                        <p className="font-mono text-xs uppercase tracking-[0.16em] text-gold-bright">
                            Confiança
                        </p>
                        <h2 className="text-3xl font-semibold text-cream-soft">
                            Parceiros e clientes institucionais
                        </h2>
                        <p className="text-sm text-tan leading-relaxed">
                            Ao longo de 15 anos, trabalhámos lado a lado com empresas e marcas de referência em Luanda, incluindo uma parceria institucional com o IPIKK desde 2012.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        {partners.map((partner) => (
                            <div
                                key={partner.id}
                                className="rounded-xl bg-white p-4 flex items-center justify-center h-24 border border-ivory-line"
                            >
                                <img
                                    src={partner.logo}
                                    alt={partner.name}
                                    loading="lazy"
                                    className="max-h-14 w-auto object-contain"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Final */}
            <section className="bg-ink py-16 border-t border-walnut-light">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-5">
                    <h2 className="text-3xl sm:text-4xl font-semibold text-cream-soft">
                        Tem um projecto em madeira para a sua casa ou empresa?
                    </h2>
                    <p className="text-tan">
                        Fazemos levantamento técnico em Luanda, orçamentação transparente e montagem pela nossa equipa.
                    </p>
                    <div className="flex flex-wrap justify-center gap-3 pt-2">
                        <Link
                            href="/orcamento"
                            className="px-6 py-3.5 rounded-xl bg-gold hover:bg-gold-bright text-ink font-semibold text-sm transition-colors"
                        >
                            Preencher pedido de orçamento
                        </Link>
                        <a
                            href={site.whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-6 py-3.5 rounded-xl border border-gold/50 hover:border-gold-bright text-cream-soft font-medium text-sm transition-colors"
                        >
                            Conversar no WhatsApp
                        </a>
                    </div>
                </div>
            </section>
        </MainLayout>
    );
}
