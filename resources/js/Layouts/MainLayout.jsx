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
        <div className="min-h-screen flex flex-col bg-ink text-cream">
            <header className="sticky top-0 z-40 bg-ink/95 backdrop-blur-md border-b border-walnut-light">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
                    <Link
                        href="/"
                        className="flex items-center gap-3 shrink-0 group"
                        onClick={() => setMenuOpen(false)}
                    >
                        <img
                            src={site.images.logo}
                            alt={site.legalName}
                            className="h-11 w-11 rounded-lg object-cover border border-gold/40"
                        />
                        <div className="leading-tight">
                            <span className="block font-display text-lg font-semibold text-cream-soft group-hover:text-gold-bright transition-colors">
                                {site.name}
                            </span>
                            <span className="block font-mono text-[10px] tracking-widest uppercase text-gold-bright">
                                Carpintaria &amp; Marcenaria
                            </span>
                        </div>
                    </Link>

                    <nav className="hidden md:flex items-center gap-1" aria-label="Navegação principal">
                        {navLinks.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                                    isActive(item.href)
                                        ? 'text-gold-bright bg-walnut'
                                        : 'text-tan hover:text-cream-soft hover:bg-walnut/60'
                                }`}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>

                    <div className="flex items-center gap-2">
                        <a
                            href={whatsappHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gold hover:bg-gold-bright text-ink font-semibold text-sm transition-colors"
                        >
                            <span>WhatsApp</span>
                        </a>

                        <button
                            type="button"
                            onClick={() => setMenuOpen((prev) => !prev)}
                            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-walnut-light text-cream hover:border-gold transition-colors"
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
                    <div className="md:hidden border-t border-walnut-light bg-walnut px-4 py-4 space-y-2">
                        {navLinks.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setMenuOpen(false)}
                                className={`block px-4 py-2.5 rounded-lg text-sm font-medium ${
                                    isActive(item.href)
                                        ? 'bg-walnut-light text-gold-bright'
                                        : 'text-cream hover:bg-walnut-light/60'
                                }`}
                            >
                                {item.label}
                            </Link>
                        ))}
                        <a
                            href={whatsappHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block text-center mt-3 px-4 py-3 rounded-lg bg-gold text-ink font-semibold text-sm"
                        >
                            Falar pelo WhatsApp
                        </a>
                    </div>
                )}
            </header>

            <main className="flex-1">{children}</main>

            <footer className="bg-walnut border-t border-walnut-light text-tan">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 md:grid-cols-3 gap-10">
                    <div className="space-y-4">
                        <div className="flex items-center gap-3">
                            <img
                                src={site.images.logo}
                                alt={site.name}
                                className="h-11 w-11 rounded-lg object-cover border border-gold/40"
                            />
                            <div>
                                <p className="font-display text-lg font-semibold text-cream-soft">
                                    {site.name}
                                </p>
                                <p className="font-mono text-[11px] uppercase tracking-wider text-gold-bright">
                                    Desde 2017 &middot; Luanda
                                </p>
                            </div>
                        </div>
                        <p className="text-sm leading-relaxed">
                            Conservamos a tradição com olhos na inovação. Carpintaria, marcenaria e móveis sob medida para residências, comércios e empresas em Luanda.
                        </p>
                    </div>

                    <div className="space-y-3">
                        <h3 className="text-sm font-mono uppercase tracking-widest text-gold-bright">
                            Navegação
                        </h3>
                        <ul className="space-y-2 text-sm">
                            {navLinks.map((item) => (
                                <li key={item.href}>
                                    <Link href={item.href} className="hover:text-gold-bright transition-colors">
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="space-y-3">
                        <h3 className="text-sm font-mono uppercase tracking-widest text-gold-bright">
                            Oficina &amp; Contactos
                        </h3>
                        <p className="text-sm leading-relaxed">{site.address}</p>
                        <p className="text-sm">
                            WhatsApp / Telefone:{' '}
                            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="text-gold-bright hover:underline">
                                +244 937 569 440
                            </a>
                        </p>
                        <div className="flex items-center gap-3 pt-2">
                            <a
                                href={site.facebookUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-3 py-1.5 rounded-md border border-walnut-light text-xs hover:border-gold hover:text-gold-bright transition-colors"
                            >
                                Facebook
                            </a>
                            <a
                                href={site.instagramUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-3 py-1.5 rounded-md border border-walnut-light text-xs hover:border-gold hover:text-gold-bright transition-colors"
                            >
                                Instagram
                            </a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-walnut-light/80 py-5 px-4 text-center text-xs text-tan-dim">
                    {site.legalName} &middot; NIF {site.nif} &middot; {site.shortAddress} &middot; &copy; {new Date().getFullYear()} Todos os direitos reservados.
                </div>
            </footer>

            <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contactar via WhatsApp"
                className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm shadow-lg transition-transform hover:scale-105"
            >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.52 3.48A11.86 11.86 0 0012.06 0C5.47 0 .1 5.37.1 11.96c0 2.11.55 4.17 1.6 5.98L0 24l6.24-1.64a11.9 11.9 0 005.82 1.49h.01c6.59 0 11.96-5.37 11.96-11.96 0-3.19-1.24-6.19-3.51-8.41zm-8.46 18.35h-.01a9.9 9.9 0 01-5.05-1.38l-.36-.21-3.7.97.99-3.61-.24-.37a9.9 9.9 0 01-1.52-5.27c0-5.47 4.45-9.92 9.93-9.92 2.65 0 5.14 1.03 7.01 2.9a9.86 9.86 0 012.91 7.02c0 5.47-4.45 9.92-9.96 9.92zm5.44-7.43c-.3-.15-1.76-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z" />
                </svg>
                <span className="hidden sm:inline">WhatsApp</span>
            </a>
        </div>
    );
}
