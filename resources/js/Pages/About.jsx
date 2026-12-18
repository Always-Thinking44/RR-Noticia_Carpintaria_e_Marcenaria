import { Head, Link, usePage } from '@inertiajs/react';
import BeforeAfterSlider from '../Components/BeforeAfterSlider';
import MainLayout from '../Layouts/MainLayout';

export default function About({ projects = [], partners = [], seo }) {
    const { site } = usePage().props;

    return (
        <MainLayout whatsappContext="Olá R.R. Notícia! Gostaria de conhecer melhor o vosso trabalho e pedir um orçamento.">
            <Head title={seo?.title ?? 'Sobre Nós & Obras — R.R. Notícia'} />

            {/* História */}
            <section className="bg-ink py-16 border-b border-walnut-light">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                    <div className="lg:col-span-6 space-y-5">
                        <p className="font-mono text-xs uppercase tracking-[0.16em] text-gold-bright">
                            Nossa História
                        </p>
                        <h1 className="text-4xl sm:text-5xl font-semibold text-cream-soft leading-tight">
                            15 anos de carpintaria e marcenaria em Luanda
                        </h1>
                        <p className="text-tan leading-relaxed">
                            A <strong>{site.legalName}</strong> (NIF {site.nif}) nasceu da paixão pelo trabalho rigoroso em madeira. Actuamos há mais de 15 anos no mercado angolano — incluindo a parceria institucional com o IPIKK desde 2012 — com reconhecimento legal desde 2017 e oficina na Urbanização Nova Vida, Rua 45.
                        </p>
                        <Link
                            href="/orcamento"
                            className="inline-flex items-center px-6 py-3 rounded-xl bg-gold hover:bg-gold-bright text-ink font-semibold text-sm transition-colors"
                        >
                            Falar com a equipa
                        </Link>
                    </div>
                    <div className="lg:col-span-6 grid grid-cols-2 gap-4">
                        <div className="rounded-2xl overflow-hidden border border-walnut-light aspect-[3/4]">
                            <img
                                src={site.images.about}
                                alt="Artesão da R.R. Notícia com tupia"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="rounded-2xl overflow-hidden border border-walnut-light aspect-[3/4] mt-6">
                            <img
                                src={site.images.footer}
                                alt="Oficina R.R. Notícia em Luanda"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Obras Antes & Depois */}
            {projects.length > 0 && (
                <section className="bg-ivory text-ink-soft py-16">
                    <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
                        <div>
                            <p className="font-mono text-xs uppercase tracking-[0.16em] text-gold-deep">
                                Portfólio de Obras
                            </p>
                            <h2 className="text-3xl font-semibold text-ink-soft mt-2">
                                Comparador Antes &amp; Depois
                            </h2>
                            <p className="text-sm text-tan-dark mt-1">
                                Arraste o controlo abaixo das imagens para comparar o estado inicial e o resultado final.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                            {projects.map((project) => (
                                <div key={project.id} className="space-y-4">
                                    <BeforeAfterSlider
                                        beforeImage={project.before_image}
                                        afterImage={project.after_image}
                                        title={project.title}
                                    />
                                    <div className="space-y-1">
                                        <div className="flex items-center justify-between gap-2">
                                            <h3 className="text-xl font-semibold text-ink-soft">
                                                {project.title}
                                            </h3>
                                            {project.completed_year && (
                                                <span className="font-mono text-xs text-gold-deep">
                                                    {project.completed_year}
                                                </span>
                                            )}
                                        </div>
                                        {project.client_name && (
                                            <p className="text-xs font-mono uppercase tracking-wider text-tan-dark">
                                                {project.client_name} {project.location ? `· ${project.location}` : ''}
                                            </p>
                                        )}
                                        {project.summary && (
                                            <p className="text-sm text-tan-dark leading-relaxed pt-1">
                                                {project.summary}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Parceiros */}
            <section className="bg-walnut py-16 border-t border-walnut-light">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
                    <div className="text-center space-y-2">
                        <p className="font-mono text-xs uppercase tracking-[0.16em] text-gold-bright">
                            Parceiros
                        </p>
                        <h2 className="text-3xl font-semibold text-cream-soft">
                            Marcas e instituições que confiam em nós
                        </h2>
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
        </MainLayout>
    );
}
