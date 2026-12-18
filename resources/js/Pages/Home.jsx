import { Head, Link, usePage } from '@inertiajs/react';
import useEmblaCarousel from 'embla-carousel-react';
import { useCallback, useEffect, useRef, useState } from 'react';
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

    const services = [
        {
            title: 'Carpintaria',
            description:
                'Estruturas, coberturas, pergolados e elementos em madeira maciça concebidos e montados com precisão para durar décadas.',
            image: site.images.hero,
            alt: 'Trabalho de carpintaria em oficina',
        },
        {
            title: 'Marcenaria',
            description:
                'Móveis e peças de acabamento fino, desenhados sob medida para residências, escritórios e espaços comerciais.',
            image: site.images.about,
            alt: 'Trabalho de marcenaria com tupia',
        },
        {
            title: 'Tecnologias de Móveis',
            description:
                'Lacados, folheados e tratamentos protectores adaptados ao clima de Luanda, unindo técnica tradicional e inovação.',
            image: site.images.material1,
            alt: 'Amostras de madeira e acabamentos',
        },
        {
            title: 'Manutenção',
            description:
                'Reparação, lixagem e conservação de portas, janelas e mobiliário existente, devolvendo-lhes vida útil.',
            image: site.images.footer,
            alt: 'Equipa de manutenção em oficina',
        },
    ];

    return (
        <MainLayout whatsappContext="Olá R.R. Notícia! Vi o vosso site e gostaria de pedir um orçamento.">
            <Head title={seo?.title ?? 'R.R. Notícia — Carpintaria & Marcenaria em Luanda'} />

            {/* Hero Editorial Fotográfico */}
            <section className="bg-paper border-b border-line">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                    <div className="lg:col-span-6 space-y-6">
                        <p className="text-sm text-stone">
                            Oficina na Urbanização Nova Vida, Luanda · Desde 2017
                        </p>
                        <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-semibold leading-[1.12] text-charcoal">
                            Conservamos a tradição com olhos na inovação.
                        </h1>
                        <p className="text-lg text-stone leading-relaxed max-w-xl">
                            Carpintaria, marcenaria e móveis sob medida, feitos em madeira maciça e acabamentos seleccionados para residências e empresas em Luanda.
                        </p>
                        <div className="flex flex-wrap items-center gap-6 pt-2">
                            <Link
                                href="/orcamento"
                                className="px-6 py-3.5 rounded-md bg-wood hover:bg-wood-dark text-white font-medium text-sm transition-colors"
                            >
                                Pedir orçamento
                            </Link>
                            <Link
                                href="/produtos"
                                className="text-sm font-medium text-wood hover:text-wood-dark underline underline-offset-4 transition-colors"
                            >
                                Ver catálogo completo
                            </Link>
                        </div>
                    </div>

                    <div className="lg:col-span-6">
                        <div className="rounded-lg overflow-hidden aspect-[4/3] bg-paper-alt">
                            <img
                                src={site.images.hero}
                                alt="Artesão da R.R. Notícia na oficina em Luanda"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Carrossel Automático de Trabalhos em Destaque */}
            <section className="bg-paper-alt py-18 border-b border-line">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                        <div className="space-y-1.5">
                            <h2 className="text-3xl font-semibold text-charcoal">
                                Trabalhos realizados em Luanda
                            </h2>
                            <p className="text-sm text-stone">
                                Uma amostra real de peças produzidas e montadas pela nossa oficina.
                            </p>
                        </div>

                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                onClick={scrollPrev}
                                aria-label="Produto anterior"
                                className="w-9 h-9 rounded-md border border-line bg-paper hover:border-wood text-charcoal flex items-center justify-center transition-colors"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                                </svg>
                            </button>
                            <button
                                type="button"
                                onClick={scrollNext}
                                aria-label="Próximo produto"
                                className="w-9 h-9 rounded-md border border-line bg-paper hover:border-wood text-charcoal flex items-center justify-center transition-colors"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                                </svg>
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
                        <div className="flex -ml-5">
                            {featuredProducts.map((product) => (
                                <div
                                    key={product.id}
                                    className="pl-5 flex-[0_0_85%] sm:flex-[0_0_48%] lg:flex-[0_0_32%]"
                                >
                                    <Link
                                        href={`/produtos/${product.slug}`}
                                        className="block group space-y-3"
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
                                                    {product.category}
                                                </span>
                                            )}
                                            <h3 className="text-lg font-semibold text-charcoal group-hover:text-wood transition-colors">
                                                {product.name}
                                            </h3>
                                            <p className="text-sm text-stone line-clamp-2">
                                                {product.short_description}
                                            </p>
                                        </div>
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-6 pt-2">
                        <Link
                            href="/produtos"
                            className="text-sm font-medium text-wood hover:text-wood-dark underline underline-offset-4"
                        >
                            Explorar todos os produtos
                        </Link>
                        <Link
                            href="/galeria"
                            className="text-sm font-medium text-wood hover:text-wood-dark underline underline-offset-4"
                        >
                            Abrir galeria de fotografias
                        </Link>
                    </div>
                </div>
            </section>

            {/* Serviços em Lista Simples com Foto (sem cartões) */}
            <section className="bg-paper py-20 border-b border-line">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                        <div className="space-y-1.5">
                            <h2 className="text-3xl font-semibold text-charcoal">
                                O que fazemos na oficina
                            </h2>
                            <p className="text-sm text-stone">
                                Quatro frentes de trabalho ligadas pela mesma exigência de acabamento.
                            </p>
                        </div>
                        <Link
                            href="/servicos"
                            className="text-sm font-medium text-wood hover:text-wood-dark underline underline-offset-4 shrink-0"
                        >
                            Ver processo e madeiras
                        </Link>
                    </div>

                    <div className="divide-y divide-line border-y border-line">
                        {services.map((service) => (
                            <div
                                key={service.title}
                                className="py-7 grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
                            >
                                <div className="md:col-span-3">
                                    <div className="aspect-[16/10] rounded-md overflow-hidden bg-paper-alt">
                                        <img
                                            src={service.image}
                                            alt={service.alt}
                                            loading="lazy"
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                </div>
                                <div className="md:col-span-3">
                                    <h3 className="text-2xl font-semibold text-charcoal">
                                        {service.title}
                                    </h3>
                                </div>
                                <div className="md:col-span-6">
                                    <p className="text-stone leading-relaxed">
                                        {service.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Sobre a Oficina + CounterUp Integrado */}
            <section className="bg-paper-alt py-20 border-b border-line">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    <div className="lg:col-span-5">
                        <div className="rounded-lg overflow-hidden aspect-[4/3] bg-paper">
                            <img
                                src={site.images.about}
                                alt="Artesão da R.R. Notícia a trabalhar madeira com tupia"
                                loading="lazy"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>

                    <div className="lg:col-span-7 space-y-6">
                        <h2 className="text-3xl sm:text-4xl font-semibold text-charcoal leading-tight">
                            Oficina angolana dedicada à madeira bem trabalhada.
                        </h2>
                        <p className="text-stone leading-relaxed">
                            A <strong className="text-charcoal font-semibold">{site.legalName}</strong> (NIF {site.nif}) é uma empresa de direito angolano sediada na Urbanização Nova Vida, em Luanda. Actuamos há 15 anos no sector da carpintaria e marcenaria, com reconhecimento legal desde 2017.
                        </p>

                        {/* CounterUp integrado no bloco Sobre */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-4 border-t border-line">
                            <div>
                                <p className="font-display text-3xl font-semibold text-charcoal">
                                    <AnimatedCounter target={15} suffix="+" />
                                </p>
                                <p className="text-xs text-stone mt-1">Anos de experiência</p>
                            </div>
                            <div>
                                <p className="font-display text-3xl font-semibold text-charcoal">
                                    <AnimatedCounter target={2017} />
                                </p>
                                <p className="text-xs text-stone mt-1">Constituição legal</p>
                            </div>
                            <div>
                                <p className="font-display text-3xl font-semibold text-charcoal">
                                    <AnimatedCounter target={12} suffix="+" />
                                </p>
                                <p className="text-xs text-stone mt-1">Linhas sob medida</p>
                            </div>
                            <div>
                                <p className="font-display text-3xl font-semibold text-charcoal">
                                    <AnimatedCounter target={100} suffix="%" />
                                </p>
                                <p className="text-xs text-stone mt-1">Produção em Luanda</p>
                            </div>
                        </div>

                        <div className="pt-1">
                            <Link
                                href="/sobre"
                                className="text-sm font-medium text-wood hover:text-wood-dark underline underline-offset-4"
                            >
                                Conhecer a nossa história e obras Antes e Depois
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Parceiros */}
            <section className="bg-paper py-18 border-b border-line">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
                    <div className="max-w-2xl space-y-2">
                        <h2 className="text-3xl font-semibold text-charcoal">
                            Parceiros e clientes institucionais
                        </h2>
                        <p className="text-sm text-stone leading-relaxed">
                            Ao longo de 15 anos, trabalhámos lado a lado com empresas e marcas de referência em Luanda, incluindo uma parceria institucional com o IPIKK desde 2012.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        {partners.map((partner) => (
                            <div
                                key={partner.id}
                                className="rounded-md bg-white p-4 flex items-center justify-center h-24 border border-line"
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

            {/* CTA Final (fundo claro) */}
            <section className="bg-paper-alt py-16">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-5">
                    <h2 className="text-3xl sm:text-4xl font-semibold text-charcoal">
                        Tem um projecto em madeira para a sua casa ou empresa?
                    </h2>
                    <p className="text-stone">
                        Fazemos levantamento técnico em Luanda, orçamentação transparente e montagem pela nossa equipa.
                    </p>
                    <div className="flex flex-wrap justify-center items-center gap-6 pt-2">
                        <Link
                            href="/orcamento"
                            className="px-6 py-3.5 rounded-md bg-wood hover:bg-wood-dark text-white font-medium text-sm transition-colors"
                        >
                            Preencher pedido de orçamento
                        </Link>
                        <a
                            href={site.whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm font-medium text-wood hover:text-wood-dark underline underline-offset-4"
                        >
                            Conversar no WhatsApp
                        </a>
                    </div>
                </div>
            </section>
        </MainLayout>
    );
}
