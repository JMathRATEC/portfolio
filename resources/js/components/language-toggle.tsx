import { useLanguage } from '../i18n/language-context';
import { locales, type Locale } from '../i18n/translations';

const labels: Record<Locale, string> = { pt: 'PT', en: 'EN' };
const fullNames: Record<Locale, string> = { pt: 'Português', en: 'English' };

const LanguageToggle = ({ className = '' }: { className?: string }) => {
    const { locale, setLocale, t } = useLanguage();

    return (
        <div role="group" aria-label={t.nav.languageLabel} className={`inline-flex items-center border border-[var(--ink)]/20 ${className}`}>
            {locales.map((item) => (
                <button
                    key={item}
                    type="button"
                    onClick={() => setLocale(item)}
                    aria-pressed={locale === item}
                    title={fullNames[item]}
                    className={`portfolio-body px-3 py-1.5 text-xs tracking-[0.12em] transition-colors ${
                        locale === item ? 'bg-[var(--cta)] text-[var(--cta-text)]' : 'text-[var(--ink-soft)] hover:text-[var(--ink)]'
                    }`}
                >
                    {labels[item]}
                </button>
            ))}
        </div>
    );
};

export default LanguageToggle;
