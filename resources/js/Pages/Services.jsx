import { Head, Link } from '@inertiajs/react';
import MainLayout from '../Layouts/MainLayout';

const serviceList = [
    {
        code: '01',
        title: 'Carpintaria Estrutural',
        description:
            'Coberturas, pergolados, treliças, escadas, portões e estruturas em madeira maciça tratada para resistir ao clima de Luanda.',
    },
    {
        code: '02',
        title: 'Marcenaria Sob Medida',
        description:
            'Cozinhas, roupeiros, estantes, balcões de recepção, secretárias e mobiliário para restauração com desenho personalizado.',
    },
    {
        code: '03',
        title: 'Tecnologias de Móveis',
        description:
            'Aplicação de lacados de alto brilho ou acetinados, folheados naturais, ferragens modernas e selagem contra humidade.',
    },
    {
        code: '04',
        title: 'Manutenção & Restauro',
        description:
            'Recuperação, lixagem, envernizamento e reparação de portas, janelas e mobiliário existente em residências e empresas.',
    },
];

const processSteps = [
    {
        step: '01',
        title: 'Medição no local',
        text: 'A nossa equipa desloca-se ao espaço em Luanda para levantar medidas exactas e avaliar humidade e iluminação.',
    },
    {
        step: '02',
        title: 'Projecto & Orçamento',
        text: 'Definimos madeiras, ferragens e acabamentos adequados ao uso, com proposta clara e prazo acordado.',
    },
    {
        step: '03',
        title: 'Produção em Oficina',
        text: 'Corte, montagem e acabamento realizados na nossa oficina na Urbanização Nova Vida com controlo de qualidade.',
    },
    {
        step: '04',
        title: 'Montagem Final',
        text: 'Transporte e instalação cuidada no local, garantindo alinhamento perfeito e entrega limpa.',
    },
];

export default function Services({ materials = [], seo }) {
    return (
        <MainLayout whatsappContext="Olá R.R. Notícia! Gostaria de saber mais sobre os vossos serviços e materiais.">
            <Head title={seo?.title ?? 'Serviços & Materiais — R.R. Notícia'} />

            <section className="bg-ink py-16 border-b border-walnut-light">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-4">
                    <p className="font-mono text-xs uppercase tracking-[0.16em] text-gold-bright">
                        Serviços &amp; Processo
                    </p>
                    <h1 className="text-4xl sm:text-5xl font-semibold text-cream-soft">
                        Da medição em obra à montagem final
                    </h1>
                    <p className="text-tan max-w-2xl">
                        Unimos ofício tradicional em madeira maciça a técnicas modernas de acabamento para residências, clínicas, escolas e restauração.
                    </p>
                </div>
            </section>

            {/* 4 Serviços */}
            <section className="bg-ivory text-ink-soft py-16">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                    {serviceList.map((srv) => (
                        <div
                            key={srv.code}
                            className="rounded-2xl bg-white border border-ivory-line p-7 space-y-3"
                        >
                            <span className="font-mono text-xs text-gold-deep">{srv.code}</span>
                            <h2 className="text-2xl font-semibold text-ink-soft">{srv.title}</h2>
                            <p className="text-tan-dark leading-relaxed">{srv.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Linha temporal do processo */}
            <section className="bg-walnut py-16 border-y border-walnut-light">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
                    <div>
                        <p className="font-mono text-xs uppercase tracking-[0.16em] text-gold-bright">
                            Como Trabalhamos
                        </p>
                        <h2 className="text-3xl font-semibold text-cream-soft mt-2">
                            Quatro etapas para um resultado duradouro
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {processSteps.map((item) => (
                            <div
                                key={item.step}
                                className="rounded-2xl bg-ink/60 border border-walnut-light p-6 space-y-2"
                            >
                                <span className="font-mono text-xs text-gold-bright">
                                    Etapa {item.step}
                                </span>
                                <h3 className="text-xl font-semibold text-cream-soft">{item.title}</h3>
                                <p className="text-sm text-tan leading-relaxed">{item.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Materiais */}
            <section className="bg-ivory text-ink-soft py-16">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
                    <div>
                        <p className="font-mono text-xs uppercase tracking-[0.16em] text-gold-deep">
                            Materiais &amp; Acabamentos
                        </p>
                        <h2 className="text-3xl font-semibold text-ink-soft mt-2">
                            Selecção de madeiras e acabamentos
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {materials.map((mat) => (
                            <div
                                key={mat.title}
                                className="rounded-2xl bg-white border border-ivory-line overflow-hidden"
                            >
                                <div className="aspect-[16/10] bg-walnut">
                                    <img
                                        src={mat.image}
                                        alt={mat.title}
                                        loading="lazy"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="p-6 space-y-2">
                                    <h3 className="text-xl font-semibold text-ink-soft">{mat.title}</h3>
                                    <p className="text-sm text-tan-dark leading-relaxed">{mat.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="text-center pt-4">
                        <Link
                            href="/orcamento"
                            className="inline-flex items-center px-6 py-3.5 rounded-xl bg-ink hover:bg-walnut text-cream-soft font-semibold text-sm transition-colors"
                        >
                            Agendar medição em Luanda &rarr;
                        </Link>
                    </div>
                </div>
            </section>
        </MainLayout>
    );
}
