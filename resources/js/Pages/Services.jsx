import { Head, Link, usePage } from '@inertiajs/react';
import MainLayout from '../Layouts/MainLayout';

export default function Services({ materials = [], seo }) {
    const { site } = usePage().props;

    const serviceList = [
        {
            title: 'Carpintaria Estrutural',
            description:
                'Coberturas, pergolados, treliças, escadas, portões e estruturas em madeira maciça tratada para resistir ao clima de Luanda.',
            image: site.images.hero,
            alt: 'Trabalho de carpintaria estrutural',
        },
        {
            title: 'Marcenaria Sob Medida',
            description:
                'Cozinhas, roupeiros, estantes, balcões de recepção, secretárias e mobiliário para restauração com desenho personalizado.',
            image: site.images.about,
            alt: 'Marcenaria sob medida em oficina',
        },
        {
            title: 'Tecnologias de Móveis',
            description:
                'Aplicação de lacados de alto brilho ou acetinados, folheados naturais, ferragens modernas e selagem contra humidade.',
            image: site.images.material1,
            alt: 'Acabamentos e materiais seleccionados',
        },
        {
            title: 'Manutenção e Restauro',
            description:
                'Recuperação, lixagem, envernizamento e reparação de portas, janelas e mobiliário existente em residências e empresas.',
            image: site.images.footer,
            alt: 'Manutenção e restauro de madeira',
        },
    ];

    const processSteps = [
        {
            title: 'Medição no local',
            text: 'A nossa equipa desloca-se ao espaço em Luanda para levantar medidas exactas e avaliar humidade e iluminação.',
        },
        {
            title: 'Projecto e Orçamento',
            text: 'Definimos madeiras, ferragens e acabamentos adequados ao uso, com proposta clara e prazo acordado.',
        },
        {
            title: 'Produção em Oficina',
            text: 'Corte, montagem e acabamento realizados na nossa oficina na Urbanização Nova Vida com controlo de qualidade.',
        },
        {
            title: 'Montagem Final',
            text: 'Transporte e instalação cuidada no local, garantindo alinhamento perfeito e entrega limpa.',
        },
    ];

    return (
        <MainLayout whatsappContext="Olá R.R. Notícia! Gostaria de saber mais sobre os vossos serviços e materiais.">
            <Head title={seo?.title ?? 'Serviços & Materiais — R.R. Notícia'} />

            <section className="bg-paper border-b border-line py-14">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-3">
                    <h1 className="text-4xl sm:text-5xl font-semibold text-charcoal">
                        Serviços e processo de oficina
                    </h1>
                    <p className="text-stone max-w-2xl">
                        Unimos ofício tradicional em madeira maciça a técnicas modernas de acabamento para residências, clínicas, escolas e restauração.
                    </p>
                </div>
            </section>

            {/* Serviços em lista simples com foto */}
            <section className="bg-paper-alt py-16 border-b border-line">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 divide-y divide-line border-y border-line">
                    {serviceList.map((srv) => (
                        <div
                            key={srv.title}
                            className="py-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
                        >
                            <div className="md:col-span-4">
                                <div className="aspect-[16/10] rounded-lg overflow-hidden bg-paper border border-line">
                                    <img
                                        src={srv.image}
                                        alt={srv.alt}
                                        loading="lazy"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </div>
                            <div className="md:col-span-3">
                                <h2 className="text-2xl font-semibold text-charcoal">{srv.title}</h2>
                            </div>
                            <div className="md:col-span-5">
                                <p className="text-stone leading-relaxed">{srv.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Etapas do processo */}
            <section className="bg-paper py-16 border-b border-line">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
                    <div className="space-y-2">
                        <h2 className="text-3xl font-semibold text-charcoal">
                            Da medição em obra à montagem final
                        </h2>
                        <p className="text-sm text-stone">
                            Quatro etapas para garantir durabilidade e cumprimento de prazos.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-2 border-t border-line">
                        {processSteps.map((item) => (
                            <div key={item.title} className="pt-5 space-y-2">
                                <h3 className="text-xl font-semibold text-charcoal">{item.title}</h3>
                                <p className="text-sm text-stone leading-relaxed">{item.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Materiais */}
            <section className="bg-paper-alt py-16">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
                    <div className="space-y-2">
                        <h2 className="text-3xl font-semibold text-charcoal">
                            Selecção de madeiras e acabamentos
                        </h2>
                        <p className="text-sm text-stone">
                            Matérias-primas escolhidas para resistir ao calor e à humidade de Luanda.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {materials.map((mat) => (
                            <div key={mat.title} className="space-y-3">
                                <div className="aspect-[16/10] rounded-lg overflow-hidden bg-paper border border-line">
                                    <img
                                        src={mat.image}
                                        alt={mat.title}
                                        loading="lazy"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <h3 className="text-xl font-semibold text-charcoal">{mat.title}</h3>
                                <p className="text-sm text-stone leading-relaxed">{mat.description}</p>
                            </div>
                        ))}
                    </div>

                    <div className="pt-4">
                        <Link
                            href="/orcamento"
                            className="inline-flex items-center px-6 py-3.5 rounded-md bg-wood hover:bg-wood-dark text-white font-medium text-sm transition-colors"
                        >
                            Agendar medição em Luanda
                        </Link>
                    </div>
                </div>
            </section>
        </MainLayout>
    );
}
