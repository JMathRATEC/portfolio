import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { translations, type Content, type Locale } from './translations';

const STORAGE_KEY = 'portfolio-locale';

interface LanguageContextValue {
    locale: Locale;
    setLocale: (locale: Locale) => void;
    toggleLocale: () => void;
    t: Content;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const isLocale = (value: string | null): value is Locale => value === 'pt' || value === 'en';

const detectLocale = (): Locale => {
    if (typeof window === 'undefined') {
        return 'pt';
    }

    try {
        const stored = window.localStorage.getItem(STORAGE_KEY);
        if (isLocale(stored)) {
            return stored;
        }
    } catch {
        // localStorage pode estar indisponível (modo privado, cookies bloqueados).
    }

    return window.navigator.language.toLowerCase().startsWith('pt') ? 'pt' : 'en';
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
    const [locale, setLocaleState] = useState<Locale>('pt');

    useEffect(() => {
        setLocaleState(detectLocale());
    }, []);

    const setLocale = useCallback((next: Locale) => {
        setLocaleState(next);

        try {
            window.localStorage.setItem(STORAGE_KEY, next);
        } catch {
            // Sem persistência: a escolha vale apenas para a sessão atual.
        }
    }, []);

    const toggleLocale = useCallback(() => {
        setLocale(locale === 'pt' ? 'en' : 'pt');
    }, [locale, setLocale]);

    const t = translations[locale];

    useEffect(() => {
        document.documentElement.lang = t.meta.htmlLang;
    }, [t.meta.htmlLang]);

    const value = useMemo(() => ({ locale, setLocale, toggleLocale, t }), [locale, setLocale, toggleLocale, t]);

    return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => {
    const context = useContext(LanguageContext);

    if (!context) {
        throw new Error('useLanguage precisa estar dentro de <LanguageProvider>.');
    }

    return context;
};
