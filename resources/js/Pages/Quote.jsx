import { Head, useForm, usePage } from '@inertiajs/react';
import MainLayout from '../Layouts/MainLayout';

const serviceOptions = [
    'Carpintaria Estrutural',
    'Marcenaria Sob Medida',
    'Tecnologias de Móveis',
    'Manutenção & Restauro',
];

export default function Quote({ products = [], selectedProductId = null, seo }) {
    const { site, flash } = usePage().props;

    const { data, setData, post, processing, errors, reset } = useForm({
        product_id: selectedProductId ? String(selectedProductId) : '',
        service_type: 'Marcenaria Sob Medida',
        client_name: '',
        phone_whatsapp: '',
        email: '',
        location: '',
        details: '',
        attachment: null,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/orcamento', {
            forceFormData: true,
            onSuccess: () => reset('client_name', 'phone_whatsapp', 'email', 'location', 'details', 'attachment'),
        });
    };

    return (
        <MainLayout whatsappContext="Olá R.R. Notícia! Gostaria de solicitar um orçamento.">
            <Head title={seo?.title ?? 'Pedir Orçamento — R.R. Notícia'} />

            <section className="bg-ink py-14 border-b border-walnut-light">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-3">
                    <p className="font-mono text-xs uppercase tracking-[0.16em] text-gold-bright">
                        Orçamento
                    </p>
                    <h1 className="text-4xl sm:text-5xl font-semibold text-cream-soft">
                        Peça o seu orçamento sob medida
                    </h1>
                    <p className="text-tan max-w-2xl">
                        Indique o tipo de peça ou obra pretendida. Se tiver uma foto de referência ou planta, pode anexá-la ao pedido.
                    </p>
                </div>
            </section>

            <section className="bg-ivory text-ink-soft py-14">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
                    <div className="lg:col-span-7">
                        {flash?.success && (
                            <div className="mb-6 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-900 px-5 py-4 text-sm font-medium">
                                {flash.success}
                            </div>
                        )}

                        <form
                            onSubmit={handleSubmit}
                            className="rounded-2xl bg-white border border-ivory-line p-6 sm:p-8 space-y-5"
                        >
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-sm font-medium text-ink-soft mb-1.5">
                                        Nome completo *
                                    </label>
                                    <input
                                        type="text"
                                        value={data.client_name}
                                        onChange={(e) => setData('client_name', e.target.value)}
                                        required
                                        className="w-full px-4 py-2.5 rounded-xl border border-ivory-line bg-ivory/40 text-sm focus:outline-none focus:border-gold"
                                    />
                                    {errors.client_name && (
                                        <p className="text-xs text-red-600 mt-1">{errors.client_name}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-ink-soft mb-1.5">
                                        Telefone / WhatsApp *
                                    </label>
                                    <input
                                        type="text"
                                        value={data.phone_whatsapp}
                                        onChange={(e) => setData('phone_whatsapp', e.target.value)}
                                        placeholder="+244 9XX XXX XXX"
                                        required
                                        className="w-full px-4 py-2.5 rounded-xl border border-ivory-line bg-ivory/40 text-sm focus:outline-none focus:border-gold"
                                    />
                                    {errors.phone_whatsapp && (
                                        <p className="text-xs text-red-600 mt-1">{errors.phone_whatsapp}</p>
                                    )}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-sm font-medium text-ink-soft mb-1.5">
                                        E-mail (opcional)
                                    </label>
                                    <input
                                        type="email"
                                        value={data.email}
                                        onChange={(e) => setData('email', e.target.value)}
                                        className="w-full px-4 py-2.5 rounded-xl border border-ivory-line bg-ivory/40 text-sm focus:outline-none focus:border-gold"
                                    />
                                    {errors.email && (
                                        <p className="text-xs text-red-600 mt-1">{errors.email}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-ink-soft mb-1.5">
                                        Localização / Bairro em Luanda
                                    </label>
                                    <input
                                        type="text"
                                        value={data.location}
                                        onChange={(e) => setData('location', e.target.value)}
                                        placeholder="Ex.: Nova Vida, Talatona, Maianga..."
                                        className="w-full px-4 py-2.5 rounded-xl border border-ivory-line bg-ivory/40 text-sm focus:outline-none focus:border-gold"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-sm font-medium text-ink-soft mb-1.5">
                                        Tipo de serviço *
                                    </label>
                                    <select
                                        value={data.service_type}
                                        onChange={(e) => setData('service_type', e.target.value)}
                                        className="w-full px-4 py-2.5 rounded-xl border border-ivory-line bg-ivory/40 text-sm focus:outline-none focus:border-gold"
                                    >
                                        {serviceOptions.map((opt) => (
                                            <option key={opt} value={opt}>
                                                {opt}
                                            </option>
                                        ))}
                                    </select>
                                    {errors.service_type && (
                                        <p className="text-xs text-red-600 mt-1">{errors.service_type}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-ink-soft mb-1.5">
                                        Produto de referência (opcional)
                                    </label>
                                    <select
                                        value={data.product_id}
                                        onChange={(e) => setData('product_id', e.target.value)}
                                        className="w-full px-4 py-2.5 rounded-xl border border-ivory-line bg-ivory/40 text-sm focus:outline-none focus:border-gold"
                                    >
                                        <option value="">Projecto geral / Outro</option>
                                        {products.map((p) => (
                                            <option key={p.id} value={p.id}>
                                                {p.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-ink-soft mb-1.5">
                                    Descrição do projecto e medidas *
                                </label>
                                <textarea
                                    rows={4}
                                    required
                                    value={data.details}
                                    onChange={(e) => setData('details', e.target.value)}
                                    placeholder="Indique dimensões aproximadas, madeira ou acabamento pretendido..."
                                    className="w-full px-4 py-2.5 rounded-xl border border-ivory-line bg-ivory/40 text-sm focus:outline-none focus:border-gold"
                                />
                                {errors.details && (
                                    <p className="text-xs text-red-600 mt-1">{errors.details}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-ink-soft mb-1.5">
                                    Foto de referência ou planta (JPG, PNG, WebP ou PDF até 5 MB)
                                </label>
                                <input
                                    type="file"
                                    accept=".jpg,.jpeg,.png,.webp,.pdf"
                                    onChange={(e) => setData('attachment', e.target.files?.[0] ?? null)}
                                    className="block w-full text-sm text-tan-dark file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-ivory file:text-ink-soft hover:file:bg-ivory-line"
                                />
                                {errors.attachment && (
                                    <p className="text-xs text-red-600 mt-1">{errors.attachment}</p>
                                )}
                            </div>

                            <button
                                type="submit"
                                disabled={processing}
                                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-ink hover:bg-walnut text-cream-soft font-semibold text-sm transition-colors disabled:opacity-60"
                            >
                                {processing ? 'A enviar pedido...' : 'Enviar pedido de orçamento'}
                            </button>
                        </form>
                    </div>

                    {/* Localização & Contactos */}
                    <div className="lg:col-span-5 space-y-6">
                        <div className="rounded-2xl bg-white border border-ivory-line p-6 space-y-4">
                            <h2 className="text-xl font-semibold text-ink-soft">
                                Visite a nossa oficina
                            </h2>
                            <p className="text-sm text-tan-dark leading-relaxed">
                                {site.address}
                            </p>
                            <p className="text-sm text-ink-soft">
                                <strong>NIF:</strong> {site.nif}
                            </p>
                            <a
                                href={site.whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center w-full px-5 py-3 rounded-xl bg-gold hover:bg-gold-bright text-ink font-semibold text-sm transition-colors"
                            >
                                Atendimento imediato no WhatsApp
                            </a>
                        </div>

                        <div className="rounded-2xl overflow-hidden border border-ivory-line h-72 bg-walnut">
                            <iframe
                                title="Mapa da Oficina R.R. Notícia"
                                src="https://www.google.com/maps?q=Av.+Pedro+de+Castro+Van-D%C3%BAnem+Loy,+Urbaniza%C3%A7%C3%A3o+Nova+Vida,+Rua+45,+Luanda,+Angola&output=embed"
                                className="w-full h-full border-0"
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            />
                        </div>
                    </div>
                </div>
            </section>
        </MainLayout>
    );
}
