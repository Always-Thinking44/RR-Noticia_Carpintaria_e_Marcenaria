import { Head, Link, usePage } from '@inertiajs/react';
import BeforeAfterSlider from '../Components/BeforeAfterSlider';
import MainLayout from '../Layouts/MainLayout';

export default function About({ projects = [], partners = [], seo }) {
    const { site } = usePage().props;

    return (
        <MainLayout whatsappContext="Olá R.R. Notícia! Gostaria de conhecer melhor o vosso trabalho e pedir um orçamento.">
            <Head title={seo?.title ?? 'Sobre Nós & Obras — R.R. Notícia'} />

            {/* História */}
            <section className="bg-paper border-b border-line py-16">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                    <div className="lg:col-span-6 space-y-5">
                        <h1 className="text-4xl sm:text-5xl font-semibold text-charcoal leading-tight">
                            15 anos de carpintaria e marcenaria em Luanda
                        </h1>
                        <p className="text-stone leading-relaxed">
                            A <strong className="text-charcoal font-semibold">{site.legalName}</strong> (NIF {site.nif}) nasceu da paixão pelo trabalho rigoroso em madeira. Actuamos há mais de 15 anos no mercado angolano — incluindo a parceria institucional com o IPIKK desde 2012 — com reconhecimento legal desde 2017 e oficina na Urbanização Nova Vida, Rua 45.
                        </p>
                        <Link
                            href="/orcamento"
                            className="inline-flex items-center px-6 py-3 rounded-md bg-wood hover:bg-wood-dark text-white font-medium text-sm transition-colors"
                        >
                            Falar com a equipa
                        </Link>
                    </div>
                    <div className="lg:col-span-6 grid grid-cols-2 gap-4">
                        <div className="rounded-lg overflow-hidden border border-line aspect-[3/4]">
                            <img
                                src={site.images.about}
                                alt="Artesão da R.R. Notícia com tupia"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="rounded-lg overflow-hidden border border-line aspect-[3/4] mt-6">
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
                <section className="bg-paper-alt border-b border-line py-16">
                    <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
                        <div className="space-y-1.5">
                            <h2 className="text-3xl font-semibold text-charcoal">
                                Obras Antes e Depois
                            </h2>
                            <p className="text-sm text-stone">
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
                                            <h3 className="text-xl font-semibold text-charcoal">
                                                {project.title}
                                            </h3>
                                            {project.completed_year && (
                                                <span className="text-sm text-wood font-medium">
                                                    {project.completed_year}
                                                </span>
                                            )}
                                        </div>
                                        {project.client_name && (
                                            <p className="text-xs text-stone">
                                                {project.client_name} {project.location ? `· ${project.location}` : ''}
                                            </p>
                                        )}
                                        {project.summary && (
                                            <p className="text-sm text-stone leading-relaxed pt-1">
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
            <section className="bg-paper py-16">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
                    <div className="space-y-2">
                        <h2 className="text-3xl font-semibold text-charcoal">
                            Marcas e instituições que confiam em nós
                        </h2>
                        <p className="text-sm text-stone">
                            Parcerias construídas em obras residenciais, ensino, saúde e restauração em Luanda.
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
        </MainLayout>
    );
}
