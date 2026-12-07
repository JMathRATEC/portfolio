import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../i18n/language-context';
import LanguageToggle from './language-toggle';

const PortfolioNav = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [hidden, setHidden] = useState(false);
    const lastY = useRef(0);
    const { t } = useLanguage();

    useEffect(() => {
        const handleScroll = () => {
            const y = window.scrollY;
            setScrolled(y > 40);
            // Esconde ao rolar para baixo, revela ao rolar para cima.
            setHidden(y > lastY.current && y > 180 && !isOpen);
            lastY.current = y;
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [isOpen]);

    const navItems = [
        { href: '#about', label: t.nav.about },
        { href: '#skills', label: t.nav.skills },
        { href: '#experience', label: t.nav.experience },
        { href: '#projects', label: t.nav.projects },
        { href: '#contact', label: t.nav.contact },
    ];

    const scrollToSection = (href: string) => {
        const element = document.querySelector(href);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
        setIsOpen(false);
    };

    return (
        <motion.nav
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: hidden ? -96 : 0, opacity: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className={`fixed top-0 right-0 left-0 z-50 transition-colors duration-300 ${
                scrolled ? 'border-b border-[var(--ink)]/10 bg-[var(--paper)]/90 backdrop-blur-md' : 'bg-transparent'
            }`}
        >
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6 lg:px-8">
                <button
                    type="button"
                    onClick={() => scrollToSection('#home')}
                    className="portfolio-display text-xl tracking-[-0.02em] text-[var(--ink)]"
                >
                    João Matheus
                </button>

                <div className="hidden items-center gap-8 md:flex lg:gap-10">
                    {navItems.map((item) => (
                        <button
                            key={item.href}
                            type="button"
                            onClick={() => scrollToSection(item.href)}
                            className="portfolio-body relative text-sm text-[var(--ink-soft)] transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[var(--accent)] after:transition-transform after:duration-300 hover:text-[var(--ink)] hover:after:scale-x-100"
                        >
                            {item.label}
                        </button>
                    ))}
                </div>

                <div className="flex items-center gap-3">
                    <LanguageToggle />

                    <button
                        type="button"
                        onClick={() => setIsOpen(!isOpen)}
                        className="text-[var(--ink)] md:hidden"
                        aria-label={isOpen ? t.nav.closeMenu : t.nav.openMenu}
                        aria-expanded={isOpen}
                    >
                        {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                    </button>
                </div>
            </div>

            <div
                className={`overflow-hidden border-b border-[var(--ink)]/10 bg-[var(--paper)] transition-all duration-300 md:hidden ${
                    isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
            >
                <div className="space-y-1 px-6 py-4">
                    {navItems.map((item) => (
                        <button
                            key={item.href}
                            type="button"
                            onClick={() => scrollToSection(item.href)}
                            className="portfolio-body block w-full py-3 text-left text-[var(--ink)]"
                        >
                            {item.label}
                        </button>
                    ))}
                </div>
            </div>
        </motion.nav>
    );
};

export default PortfolioNav;
