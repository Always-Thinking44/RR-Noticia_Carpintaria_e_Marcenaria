import { Link, usePage } from '@inertiajs/react';
import { useMemo, useState } from 'react';

const navLinks = [
    { label: 'Início', href: '/' },
    { label: 'Produtos', href: '/produtos' },
    { label: 'Galeria', href: '/galeria' },
    { label: 'Serviços', href: '/servicos' },
    { label: 'Sobre & Obras', href: '/sobre' },
    { label: 'Orçamento', href: '/orcamento' },
];

export default function MainLayout({ children, whatsappContext }) {
    const { url, props } = usePage();
    const { site } = props;
    const [menuOpen, setMenuOpen] = useState(false);

    const isActive = (href) => {
        if (href === '/') return url === '/';
        return url.startsWith(href);
    };

    const whatsappHref = useMemo(() => {
        const defaultMsg =
            whatsappContext ||
            'Olá R.R. Notícia! Gostaria de solicitar mais informações ou um orçamento.';
        return `${site.whatsappUrl}?text=${encodeURIComponent(defaultMsg)}`;
    }, [site.whatsappUrl, whatsappContext]);

    return (
        <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body antialiased selection:bg-accent selection:text-on-accent">
            {/* Sticky Walnut Header */}
            <header className="sticky top-0 z-30 bg-surface-dark border-b border-outline-dark">
                <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin h-20 flex items-center justify-between gap-gutter-lg">
                    <Link
                        href="/"
                        className="flex items-center gap-gutter-md shrink-0"
                        onClick={() => setMenuOpen(false)}
                    >
                        <img
                            src={site.images.logo}
                            alt={site.legalName}
                            className="w-11 h-11 rounded-sm object-cover border border-outline-dark"
                        />
                        <div className="flex flex-col">
                            <span className="font-headline text-title-lg text-on-surface-dark leading-tight">
                                {site.name}
                            </span>
                            <span className="font-mono text-mono-sm text-accent uppercase">
                                Carpintaria &amp; Marcenaria
                            </span>
                        </div>
                    </Link>

                    <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-gutter-xl">
                        {navLinks.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`font-label text-label-lg transition-colors duration-150 ${
                                    isActive(item.href)
                                        ? 'text-on-surface-dark border-b-2 border-accent pb-1'
                                        : 'text-on-surface-dark-muted hover:text-on-surface-dark'
                                }`}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>

                    <div className="flex items-center gap-gutter-md shrink-0">
                        <a
                            href={whatsappHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-sm bg-accent text-on-accent font-label text-label-lg hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent transition-opacity duration-150"
                        >
                            WhatsApp
                        </a>

                        <button
                            type="button"
                            onClick={() => setMenuOpen((prev) => !prev)}
                            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-sm border border-outline-dark text-on-surface-dark hover:border-accent transition-colors"
                            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
                            aria-expanded={menuOpen}
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                {menuOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>

                {menuOpen && (
                    <div className="lg:hidden border-t border-outline-dark bg-surface-dark-elevated px-gutter-lg py-4 space-y-1">
                        {navLinks.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setMenuOpen(false)}
                                className={`block px-3 py-2.5 rounded-sm font-label text-label-lg ${
                                    isActive(item.href)
                                        ? 'text-accent bg-surface-dark'
                                        : 'text-on-surface-dark-muted hover:text-on-surface-dark'
                                }`}
                            >
                                {item.label}
                            </Link>
                        ))}
                        <a
                            href={whatsappHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block text-center mt-3 px-4 py-3 rounded-sm bg-accent text-on-accent font-label text-label-lg"
                        >
                            Falar pelo WhatsApp
                        </a>
                    </div>
                )}
            </header>

            <main className="flex-1">{children}</main>

            {/* Walnut Footer */}
            <footer className="bg-surface-dark text-on-surface-dark border-t border-outline-dark pt-section-md pb-24">
                <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl pb-gutter-xl border-b border-outline-dark">
                        <div className="md:col-span-5 flex flex-col gap-gutter-md">
                            <div className="flex items-center gap-gutter-md">
                                <img
                                    src={site.images.logo}
                                    alt={site.name}
                                    className="w-11 h-11 rounded-sm object-cover border border-outline-dark"
                                />
                                <div className="flex flex-col">
                                    <span className="font-headline text-title-lg text-on-surface-dark">
                                        {site.name}
                                    </span>
                                    <span className="font-mono text-mono-sm text-accent uppercase">
                                        Desde 2017 · Luanda
                                    </span>
                                </div>
                            </div>
                            <p className="font-body text-body-md text-on-surface-dark-muted max-w-sm text-pretty">
                                Conservamos a tradição com olhos na inovação. Carpintaria, marcenaria e móveis sob medida para residências, comércios e empresas em Luanda.
                            </p>
                        </div>

                        <div className="md:col-span-3 flex flex-col gap-gutter-md">
                            <h3 className="font-label text-label-sm uppercase text-accent">
                                Navegação
                            </h3>
                            <ul className="flex flex-col gap-gutter-sm">
                                {navLinks.map((item) => (
                                    <li key={item.href}>
                                        <Link
                                            href={item.href}
                                            className="font-body text-body-md text-on-surface-dark-muted hover:text-on-surface-dark transition-colors duration-150"
                                        >
                                            {item.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="md:col-span-4 flex flex-col gap-gutter-md">
                            <h3 className="font-label text-label-sm uppercase text-accent">
                                Oficina &amp; Contactos
                            </h3>
                            <p className="font-body text-body-md text-on-surface-dark-muted text-pretty">
                                {site.address}
                            </p>
                            <p className="font-body text-body-md text-on-surface-dark tabular-nums">
                                WhatsApp / Telefone:{' '}
                                <a
                                    href={whatsappHref}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-accent hover:underline"
                                >
                                    +244 937 569 440
                                </a>
                            </p>
                            <div className="flex items-center gap-gutter-sm pt-gutter-xs">
                                <a
                                    href={site.facebookUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center px-4 py-2 rounded-sm border border-outline-dark font-label text-label-sm text-on-surface-dark-muted hover:border-accent hover:text-on-surface-dark transition-colors duration-150"
                                >
                                    Facebook
                                </a>
                                <a
                                    href={site.instagramUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center px-4 py-2 rounded-sm border border-outline-dark font-label text-label-sm text-on-surface-dark-muted hover:border-accent hover:text-on-surface-dark transition-colors duration-150"
                                >
                                    Instagram
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="pt-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-md text-center sm:text-left">
                        <p className="font-mono text-mono-sm text-on-surface-dark-muted tabular-nums">
                            {site.legalName} · NIF {site.nif} · {site.shortAddress} · © {new Date().getFullYear()} Todos os direitos reservados.
                        </p>
                    </div>
                </div>
            </footer>

            {/* Floating WhatsApp Action (Architectural Square-Cut) */}
            <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Conversar no WhatsApp"
                className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 px-4 py-3 rounded-sm bg-whatsapp text-on-whatsapp font-label text-label-lg shadow-lg hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-whatsapp transition-opacity duration-150"
            >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M20.52 3.48A11.86 11.86 0 0012.06 0C5.47 0 .1 5.37.1 11.96c0 2.11.55 4.17 1.6 5.98L0 24l6.24-1.64a11.9 11.9 0 005.82 1.49h.01c6.59 0 11.96-5.37 11.96-11.96 0-3.19-1.24-6.19-3.51-8.41zm-8.46 18.35h-.01a9.9 9.9 0 01-5.05-1.38l-.36-.21-3.7.97.99-3.61-.24-.37a9.9 9.9 0 01-1.52-5.27c0-5.47 4.45-9.92 9.93-9.92 2.65 0 5.14 1.03 7.01 2.9a9.86 9.86 0 012.91 7.02c0 5.47-4.45 9.92-9.96 9.92zm5.44-7.43c-.3-.15-1.76-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z" />
                </svg>
                <span>WhatsApp</span>
            </a>
        </div>
    );
}
