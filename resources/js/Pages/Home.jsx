import { Head, Link, usePage } from '@inertiajs/react';
import useEmblaCarousel from 'embla-carousel-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import DovetailDivider from '../Components/DovetailDivider';
import Reveal from '../Components/Reveal';
import MainLayout from '../Layouts/MainLayout';

function AnimatedCounter({ target, suffix = '' }) {
    const [count, setCount] = useState(0);
    const [started, setStarted] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return undefined;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setStarted(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.3 },
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!started) return undefined;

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
    }, [started, target]);

    return (
        <span ref={ref}>
            {count}
            {suffix}
        </span>
    );
}

export default function Home({ featuredProducts = [], partners = [], seo }) {
    const { site } = usePage().props;
    const [isCarouselPaused, setIsCarouselPaused] = useState(false);
    const [selectedSnap, setSelectedSnap] = useState(0);
    const [snapCount, setSnapCount] = useState(0);

    const [emblaRef, emblaApi] = useEmblaCarousel({
        align: 'start',
        loop: featuredProducts.length > 1,
        dragFree: false,
    });

    const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
    const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
    const scrollTo = useCallback((index) => emblaApi?.scrollTo(index), [emblaApi]);

    useEffect(() => {
        if (!emblaApi) return undefined;

        const syncSnaps = () => {
            setSnapCount(emblaApi.scrollSnapList().length);
            setSelectedSnap(emblaApi.selectedScrollSnap());
        };

        syncSnaps();
        emblaApi.on('select', syncSnaps);
        emblaApi.on('reInit', syncSnaps);

        return () => {
            emblaApi.off('select', syncSnaps);
            emblaApi.off('reInit', syncSnaps);
        };
    }, [emblaApi, featuredProducts.length]);

    useEffect(() => {
        if (!emblaApi || featuredProducts.length <= 1 || isCarouselPaused) {
            return undefined;
        }

        const interval = setInterval(() => {
            emblaApi.scrollNext();
        }, 4200);

        return () => clearInterval(interval);
    }, [emblaApi, featuredProducts.length, isCarouselPaused]);

    return (
        <MainLayout whatsappContext="Olá R.R. Notícia! Vi o vosso site e gostaria de pedir um orçamento.">
            <Head title={seo?.title ?? 'R.R. Notícia — Carpintaria & Marcenaria em Luanda'} />

            {/* 1. Hero (Walnut #2A1A10 + Subtle Wood Grain + Clean 4:3 Photo) */}
            <section
                id="inicio"
                className="relative overflow-hidden bg-surface-dark text-on-surface-dark pt-gutter-xl pb-section-md lg:pt-section-md lg:pb-section-lg border-b border-outline-dark"
            >
                <svg
                    className="pointer-events-none absolute inset-0 w-full h-full text-accent opacity-[0.04]"
                    aria-hidden="true"
                    preserveAspectRatio="none"
                >
                    <defs>
                        <pattern id="wood-grain-hero" width="240" height="160" patternUnits="userSpaceOnUse">
                            <path
                                d="M0 24 C60 18, 120 32, 240 22 M0 58 C80 68, 160 48, 240 60 M0 96 C70 88, 150 108, 240 94 M0 134 C90 142, 170 124, 240 136"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1"
                            />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#wood-grain-hero)" />
                </svg>

                <div className="relative max-w-7xl mx-auto px-gutter-lg lg:px-page-margin">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-12 items-center">
                        <div className="lg:col-span-5 flex flex-col items-start gap-gutter-lg">
                            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface-dark text-balance">
                                Conservamos a tradição com olhos na{' '}
                                <em className="italic text-accent">inovação</em>.
                            </h1>
                            <p className="font-body text-body-lg text-on-surface-dark-muted max-w-prose text-pretty">
                                Carpintaria, marcenaria e móveis sob medida, feitos à mão em Luanda para residências, comércios e empresas.
                            </p>
                            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
                                <Link
                                    href="/orcamento"
                                    className="inline-flex items-center justify-center px-6 py-3.5 rounded-sm bg-accent text-on-accent font-label text-label-lg hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent transition-opacity duration-150"
                                >
                                    Pedir orçamento
                                </Link>
                                <Link
                                    href="/produtos"
                                    className="inline-flex items-center justify-center px-6 py-3.5 rounded-sm border border-outline-dark text-on-surface-dark bg-transparent font-label text-label-lg hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent transition-colors duration-150"
                                >
                                    Explorar catálogo
                                </Link>
                            </div>
                        </div>

                        <div className="lg:col-span-7">
                            <figure className="flex flex-col gap-gutter-sm">
                                <div className="aspect-[4/3] w-full overflow-hidden rounded-sm border border-teak bg-surface-dark-elevated">
                                    <img
                                        src={site.images.hero}
                                        alt="Artesão da R.R. Notícia na oficina em Luanda"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <figcaption className="flex items-center justify-between font-mono text-mono-sm text-on-surface-dark-muted">
                                    <span>Oficina própria · Urbanização Nova Vida</span>
                                    <span className="tabular-nums text-accent">Luanda, Angola</span>
                                </figcaption>
                            </figure>
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. Quem Somos + Integrated Stats Band (Cream #F4EDE0) */}
            <section
                id="quem-somos"
                className="bg-surface text-on-surface py-section-md lg:py-section-lg border-b border-outline"
            >
                <Reveal className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-12 items-start">
                        <div className="lg:col-span-5">
                            <div className="aspect-[4/3] w-full overflow-hidden rounded-sm border border-outline bg-surface-container">
                                <img
                                    src={site.images.about}
                                    alt="Artesão da R.R. Notícia a trabalhar madeira com tupia"
                                    loading="lazy"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>

                        <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
                            <h2 className="font-display text-display-md-mobile lg:text-display-md text-on-surface text-balance">
                                Oficina angolana dedicada à madeira bem trabalhada.
                            </h2>
                            <p className="font-body text-body-lg text-on-surface-muted max-w-prose text-pretty">
                                A <strong className="font-bold text-on-surface">{site.legalName}</strong> (
                                <span className="font-mono text-mono-sm text-on-surface tabular-nums">
                                    NIF {site.nif}
                                </span>
                                ) é uma empresa de direito angolano sediada na Urbanização Nova Vida, em Luanda. Actuamos há 15 anos no sector da carpintaria e marcenaria, com reconhecimento legal desde 2017.
                            </p>

                            <DovetailDivider className="pt-gutter-sm" />

                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-lg border-b border-outline pb-gutter-lg">
                                <div className="flex flex-col gap-1">
                                    <span className="font-headline text-headline-lg text-on-surface tabular-nums">
                                        <AnimatedCounter target={15} suffix="+" />
                                    </span>
                                    <span className="font-body text-body-md text-on-surface-muted">
                                        Anos de experiência
                                    </span>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <span className="font-headline text-headline-lg text-on-surface tabular-nums">
                                        <AnimatedCounter target={2017} />
                                    </span>
                                    <span className="font-body text-body-md text-on-surface-muted">
                                        Reconhecimento legal
                                    </span>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <span className="font-headline text-headline-lg text-on-surface tabular-nums">
                                        <AnimatedCounter target={12} suffix="+" />
                                    </span>
                                    <span className="font-body text-body-md text-on-surface-muted">
                                        Linhas sob medida
                                    </span>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <span className="font-headline text-headline-lg text-on-surface tabular-nums">
                                        <AnimatedCounter target={100} suffix="%" />
                                    </span>
                                    <span className="font-body text-body-md text-on-surface-muted">
                                        Produção em Luanda
                                    </span>
                                </div>
                            </div>

                            <div className="pt-gutter-xs">
                                <Link
                                    href="/sobre"
                                    className="inline-flex items-center font-label text-label-lg text-on-surface border-b border-teak pb-1 hover:text-accent-text hover:border-accent-text transition-colors duration-150"
                                >
                                    Conhecer a nossa história e obras
                                </Link>
                            </div>
                        </div>
                    </div>
                </Reveal>
            </section>

            {/* 3. Trabalhos Reais — Editorial Gallery Carousel (Cream #F4EDE0) */}
            <section
                id="trabalhos"
                className="bg-surface text-on-surface py-section-md lg:py-section-lg border-b border-outline"
            >
                <Reveal className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin">
                    <div
                        aria-label="Trabalhos reais realizados em Luanda"
                        aria-roledescription="carousel"
                        className="w-full flex flex-col gap-gutter-xl"
                    >
                        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
                            <h2 className="font-display text-display-md-mobile lg:text-display-md text-on-surface text-balance">
                                Trabalhos reais realizados em Luanda.
                            </h2>

                            {snapCount > 1 && (
                                <div className="flex items-center gap-gutter-lg shrink-0">
                                    <div role="group" aria-label="Controlo de slides" className="flex items-center gap-2">
                                        {Array.from({ length: snapCount }).map((_, idx) => {
                                            const active = idx === selectedSnap;
                                            return (
                                                <button
                                                    key={idx}
                                                    type="button"
                                                    onClick={() => scrollTo(idx)}
                                                    aria-label={`Slide ${idx + 1}`}
                                                    aria-current={active ? 'true' : 'false'}
                                                    className={`h-1 rounded-none transition-all duration-150 ${
                                                        active
                                                            ? 'w-8 bg-primary'
                                                            : 'w-4 bg-outline hover:bg-on-surface-muted'
                                                    }`}
                                                />
                                            );
                                        })}
                                    </div>
                                </div>
                            )}
                        </div>

                        <div
                            aria-live="polite"
                            className="w-full relative"
                            onMouseEnter={() => setIsCarouselPaused(true)}
                            onMouseLeave={() => setIsCarouselPaused(false)}
                            onTouchStart={() => setIsCarouselPaused(true)}
                            onTouchEnd={() => setIsCarouselPaused(false)}
                        >
                            {featuredProducts.length > 1 && (
                                <>
                                    <button
                                        type="button"
                                        onClick={scrollPrev}
                                        aria-label="Trabalho anterior"
                                        className="absolute z-10 top-1/3 -translate-y-1/2 left-2 lg:-left-5 w-10 h-10 rounded-sm border border-outline bg-surface/95 text-on-surface shadow-md hover:border-primary hover:bg-surface-low flex items-center justify-center transition-colors duration-150"
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                                        </svg>
                                    </button>
                                    <button
                                        type="button"
                                        onClick={scrollNext}
                                        aria-label="Próximo trabalho"
                                        className="absolute z-10 top-1/3 -translate-y-1/2 right-2 lg:-right-5 w-10 h-10 rounded-sm border border-outline bg-surface/95 text-on-surface shadow-md hover:border-primary hover:bg-surface-low flex items-center justify-center transition-colors duration-150"
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                                        </svg>
                                    </button>
                                </>
                            )}

                            <div className="overflow-hidden" ref={emblaRef}>
                                <div className="flex -ml-6">
                                    {featuredProducts.map((product) => (
                                        <div
                                            key={product.id}
                                            className="pl-6 flex-[0_0_88%] sm:flex-[0_0_50%] lg:flex-[0_0_33.3333%]"
                                        >
                                            <Link
                                                href={`/produtos/${product.slug}`}
                                                className="bg-surface-low border border-outline rounded-sm overflow-hidden flex flex-col h-full hover:border-teak transition-colors duration-150 group"
                                            >
                                                <div className="aspect-[4/3] w-full bg-surface-container overflow-hidden">
                                                    {product.image && (
                                                        <img
                                                            src={product.image}
                                                            alt={product.alt}
                                                            loading="lazy"
                                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                                        />
                                                    )}
                                                </div>
                                                <div className="px-gutter-lg pt-gutter-lg pb-gutter-xs">
                                                    {product.category && (
                                                        <p className="font-mono text-mono-sm text-accent-text mb-1.5">
                                                            {product.category}
                                                        </p>
                                                    )}
                                                    <h3 className="font-headline text-headline-md text-on-surface group-hover:text-teak transition-colors duration-150">
                                                        {product.name}
                                                    </h3>
                                                </div>
                                                <div className="px-gutter-lg pb-gutter-lg">
                                                    <p className="font-body text-body-md text-on-surface-muted text-pretty line-clamp-2">
                                                        {product.short_description}
                                                    </p>
                                                </div>
                                            </Link>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-center pt-gutter-sm">
                            <Link
                                href="/produtos"
                                className="inline-flex items-center justify-center px-6 py-3.5 rounded-sm bg-primary text-on-primary font-label text-label-lg hover:bg-surface-dark-elevated focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-150"
                            >
                                Ver catálogo completo
                            </Link>
                        </div>
                    </div>
                </Reveal>
            </section>

            {/* 4. Parceiros e Clientes Institucionais (Walnut #2A1A10) */}
            <section
                id="parceiros"
                className="bg-surface-dark text-on-surface-dark py-section-md lg:py-section-lg border-b border-outline-dark"
            >
                <Reveal className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin flex flex-col gap-gutter-xl">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-end">
                        <div className="lg:col-span-5">
                            <h2 className="font-display text-display-md-mobile lg:text-display-md text-on-surface-dark text-balance">
                                Parceiros e clientes institucionais
                            </h2>
                        </div>
                        <div className="lg:col-span-7">
                            <p className="font-body text-body-lg text-on-surface-dark-muted max-w-prose text-pretty">
                                Ao longo de 15 anos, trabalhámos lado a lado com empresas e marcas de referência em Luanda, incluindo uma parceria institucional com o IPIKK desde 2012.
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-md">
                        {partners.map((partner) => (
                            <div
                                key={partner.id}
                                className="bg-surface border border-outline-dark rounded-sm p-gutter-md flex items-center justify-center h-28"
                            >
                                <img
                                    src={partner.logo}
                                    alt={partner.name}
                                    loading="lazy"
                                    className="max-h-16 w-auto object-contain"
                                />
                            </div>
                        ))}
                    </div>
                </Reveal>
            </section>

            {/* 5. Closing Call-to-Action (Cream #F4EDE0 — Clearly Distinct from Walnut Footer) */}
            <section id="orcamento" className="bg-surface text-on-surface py-section-md lg:py-section-lg">
                <Reveal className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin">
                    <div className="bg-surface-low border border-teak rounded-sm p-gutter-lg lg:p-16 flex flex-col gap-gutter-xl">
                        <DovetailDivider wide />

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
                            <div className="lg:col-span-7 flex flex-col gap-gutter-md">
                                <h2 className="font-display text-display-md-mobile lg:text-display-md text-on-surface text-balance">
                                    Tem um projecto em madeira para a sua casa ou empresa?
                                </h2>
                                <p className="font-body text-body-lg text-on-surface-muted max-w-prose text-pretty">
                                    Fazemos levantamento técnico em Luanda, orçamentação transparente e montagem pela nossa equipa.
                                </p>
                            </div>

                            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col lg:items-end justify-end gap-gutter-md">
                                <Link
                                    href="/orcamento"
                                    className="inline-flex items-center justify-center px-6 py-3.5 rounded-sm bg-primary text-on-primary font-label text-label-lg hover:bg-surface-dark-elevated focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-150"
                                >
                                    Preencher pedido de orçamento
                                </Link>
                                <a
                                    href={site.whatsappUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center px-6 py-3.5 rounded-sm border border-outline text-on-surface bg-transparent font-label text-label-lg hover:border-teak hover:text-accent-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teak transition-colors duration-150"
                                >
                                    Conversar no WhatsApp
                                </a>
                            </div>
                        </div>
                    </div>
                </Reveal>
            </section>
        </MainLayout>
    );
}
