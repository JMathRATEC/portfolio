import { Head } from '@inertiajs/react';
import { MotionConfig, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Download, ExternalLink, Github, Linkedin, Mail } from 'lucide-react';
import { lazy, useEffect, useMemo, useState, type MouseEvent as ReactMouseEvent } from 'react';
import AnimatedCounter from '../components/animated-counter';
import CursorGlow from '../components/cursor-glow';
import PortfolioNav from '../components/portfolio-nav';
import ScrollProgress from '../components/scroll-progress';
import ScrollToTop from '../components/scroll-to-top';
import SmoothScroll from '../components/smooth-scroll';
import SkillsMarquee from '../components/skills-marquee';
import SceneMount from '../components/three/scene-mount';
import type { SphereLabel } from '../components/three/skills-sphere';
import { LanguageProvider, useLanguage } from '../i18n/language-context';
import { cvFiles } from '../i18n/translations';

// Carregadas sob demanda: o bundle do Three.js fica fora do caminho crítico.
const HeroField = lazy(() => import('../components/three/hero-field'));
const SkillsSphere = lazy(() => import('../components/three/skills-sphere'));
const TypeAnimation = lazy(() => import('react-type-animation').then((mod) => ({ default: mod.TypeAnimation })));

/** Quantas competências de cada grupo entram na esfera, para não lotá-la. */
const SKILLS_PER_GROUP = 4;

const EMAIL = 'j.matheusalbuquerque1@gmail.com';
const LINKEDIN = 'https://www.linkedin.com/in/joao-matheus-engsoftware/';
const GITHUB = 'https://github.com/JMathRATEC';

const fadeUp = {
    initial: { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-80px' },
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
};

const heroWords = ['João', 'Matheus'];

const SectionHeader = ({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) => (
    <motion.div {...fadeUp} className="max-w-3xl">
        <p className="portfolio-body mb-3 text-sm tracking-[0.18em] text-[var(--accent)] uppercase">{eyebrow}</p>
        <h2 className="portfolio-display text-4xl tracking-[-0.02em] text-[var(--ink)] md:text-5xl">{title}</h2>
        <motion.span
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 block h-px w-24 origin-left bg-[var(--accent)]"
        />
        {subtitle ? <p className="portfolio-body mt-5 text-lg leading-relaxed text-[var(--ink-soft)]">{subtitle}</p> : null}
    </motion.div>
);

const PortfolioContent = () => {
    const { locale, t } = useLanguage();
    const prefersReducedMotion = useReducedMotion() ?? false;
    const [compact, setCompact] = useState(false);
    const [touch, setTouch] = useState(false);
    const [activeSkillGroup, setActiveSkillGroup] = useState<number | null>(null);

    useEffect(() => {
        const small = window.matchMedia('(max-width: 768px)');
        const coarse = window.matchMedia('(pointer: coarse)');

        const update = () => {
            setCompact(small.matches);
            setTouch(coarse.matches);
        };

        update();
        small.addEventListener('change', update);
        coarse.addEventListener('change', update);

        return () => {
            small.removeEventListener('change', update);
            coarse.removeEventListener('change', update);
        };
    }, []);

    // Rótulos da esfera: alguns de cada grupo, já no idioma ativo.
    const sphereLabels = useMemo<SphereLabel[]>(
        () => t.skills.groups.flatMap((group, groupIndex) => group.items.slice(0, SKILLS_PER_GROUP).map((text) => ({ text, group: groupIndex }))),
        [t.skills.groups],
    );

    const activeGroupLabel = activeSkillGroup === null ? t.skills.sphereIdle : t.skills.groups[activeSkillGroup].label;

    const handleSpotlightMove = (event: ReactMouseEvent<HTMLElement>) => {
        const target = event.currentTarget;
        const rect = target.getBoundingClientRect();
        target.style.setProperty('--mx', `${event.clientX - rect.left}px`);
        target.style.setProperty('--my', `${event.clientY - rect.top}px`);
    };

    return (
        <div key={locale} className="portfolio-root min-h-screen overflow-x-hidden text-[var(--ink)]">
            <Head title={t.meta.title}>
                <meta name="description" content={t.meta.description} />
            </Head>

            <SmoothScroll />
            <ScrollProgress />
            <CursorGlow />
            <PortfolioNav />
            <ScrollToTop />

            {/* Hero */}
            <section
                id="home"
                className="relative flex min-h-screen flex-col justify-end overflow-hidden pt-28 pb-16 md:justify-center md:pt-20 md:pb-0"
            >
                <div className="pointer-events-none absolute inset-0" aria-hidden>
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_18%_0%,#1a222c_0%,transparent_55%),radial-gradient(ellipse_at_88%_78%,#17221e_0%,transparent_48%),linear-gradient(165deg,#101317_0%,#12161b_50%,#0e1114_100%)]" />
                    <SceneMount className="absolute inset-0" rootMargin="0px">
                        {(active) => (
                            <HeroField
                                nodeCount={compact ? 34 : 72}
                                dustCount={compact ? 500 : 1700}
                                reduced={prefersReducedMotion}
                                active={active}
                            />
                        )}
                    </SceneMount>
                    <div className="absolute inset-0 bg-[linear-gradient(100deg,var(--paper)_0%,rgba(16,19,23,0.55)_38%,transparent_70%)]" />
                    <div className="portfolio-grain absolute inset-0 opacity-[0.22]" />
                </div>

                <div className="relative z-10 mx-auto grid w-full max-w-6xl items-end gap-10 px-6 md:grid-cols-[1.15fr_0.85fr] md:items-center md:gap-16 lg:px-8">
                    <div>
                        <motion.div
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            className="mb-5 flex flex-wrap items-center gap-x-5 gap-y-3"
                        >
                            <p className="portfolio-body text-sm tracking-[0.18em] text-[var(--ink-muted)] uppercase">{t.hero.role}</p>
                            <span className="portfolio-body inline-flex items-center gap-2 text-sm text-[var(--accent)]">
                                <span className="relative flex h-2 w-2">
                                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-60" />
                                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
                                </span>
                                {t.hero.available}
                            </span>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.4, delay: 0.1 }}
                            className="portfolio-display text-[clamp(3.25rem,9vw,6.5rem)] leading-[0.92] tracking-[-0.03em] text-[var(--ink)]"
                        >
                            {heroWords.map((word, index) => (
                                <span key={word} className="block overflow-hidden pb-[0.08em]">
                                    <motion.span
                                        className="block"
                                        initial={{ y: '112%' }}
                                        animate={{ y: 0 }}
                                        transition={{ duration: 0.95, delay: 0.18 + index * 0.14, ease: [0.22, 1, 0.36, 1] }}
                                    >
                                        {word}
                                    </motion.span>
                                </span>
                            ))}
                        </motion.h1>

                        <div className="mt-5 h-10 md:h-12" aria-hidden>
                            {prefersReducedMotion ? (
                                <p className="portfolio-display text-2xl leading-none text-[var(--accent)] md:text-3xl">{t.hero.typed[0]}</p>
                            ) : (
                                <TypeAnimation
                                    sequence={t.hero.typed.flatMap((item) => [item, 1700])}
                                    wrapper="p"
                                    speed={45}
                                    className="portfolio-display text-2xl leading-none text-[var(--accent)] md:text-3xl"
                                    repeat={Infinity}
                                />
                            )}
                        </div>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.45 }}
                            className="portfolio-body mt-6 max-w-lg text-lg leading-relaxed text-[var(--ink-soft)] md:text-xl"
                        >
                            {t.hero.headline}
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.65, delay: 0.6 }}
                            className="mt-10 flex flex-wrap items-center gap-4"
                        >
                            <motion.a
                                href="#projects"
                                whileHover={{ y: -2 }}
                                whileTap={{ scale: 0.97 }}
                                className="portfolio-body inline-flex items-center gap-2 bg-[var(--cta)] px-6 py-3.5 text-sm font-medium tracking-wide text-[var(--cta-text)] transition-colors hover:bg-[var(--accent)] hover:text-[var(--paper)]"
                            >
                                {t.hero.ctaProjects}
                                <ArrowUpRight className="h-4 w-4" />
                            </motion.a>
                            <motion.a
                                href="#contact"
                                whileHover={{ y: -2 }}
                                whileTap={{ scale: 0.97 }}
                                className="portfolio-body inline-flex items-center gap-2 border border-[var(--ink)]/20 px-6 py-3.5 text-sm font-medium tracking-wide text-[var(--ink)] transition-colors hover:border-[var(--ink)]/45 hover:bg-white/5"
                            >
                                {t.hero.ctaContact}
                            </motion.a>
                            <motion.a
                                href={cvFiles[locale]}
                                download
                                whileHover={{ y: -2 }}
                                className="portfolio-body inline-flex items-center gap-2 text-sm font-medium tracking-wide text-[var(--ink-soft)] underline-offset-4 transition-colors hover:text-[var(--ink)] hover:underline"
                            >
                                <Download className="h-4 w-4" />
                                {t.hero.downloadCv}
                            </motion.a>
                        </motion.div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, scale: 1.04 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                        className="relative aspect-[4/5] w-full max-w-md justify-self-end overflow-hidden md:max-w-none"
                    >
                        <img
                            src="/images/profile.jpg"
                            alt="João Matheus"
                            className="h-full w-full object-cover"
                            onError={(e) => {
                                e.currentTarget.style.display = 'none';
                                const fallback = e.currentTarget.nextElementSibling;
                                if (fallback instanceof HTMLElement) {
                                    fallback.style.display = 'flex';
                                }
                            }}
                        />
                        <div
                            className="absolute inset-0 hidden items-end bg-[linear-gradient(145deg,#1a2228_0%,#24302c_55%,#3a4840_100%)] p-8"
                            aria-hidden
                        >
                            <span className="portfolio-display text-5xl text-[var(--ink)]/90">JM</span>
                        </div>
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--paper)]/70 via-transparent to-transparent" />
                    </motion.div>
                </div>
            </section>

            <SkillsMarquee items={t.skills.marquee} />

            {/* Sobre */}
            <section id="about" className="relative bg-[var(--paper)] px-6 py-24 md:py-32 lg:px-8">
                <div className="mx-auto max-w-6xl">
                    <SectionHeader eyebrow={t.about.eyebrow} title={t.about.title} />

                    <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.1 }} className="mt-8 max-w-3xl space-y-5">
                        {t.about.paragraphs.map((paragraph) => (
                            <p key={paragraph} className="portfolio-body text-lg leading-relaxed text-[var(--ink-soft)]">
                                {paragraph}
                            </p>
                        ))}
                    </motion.div>

                    <motion.dl
                        {...fadeUp}
                        transition={{ ...fadeUp.transition, delay: 0.18 }}
                        className="mt-16 grid grid-cols-2 gap-x-8 gap-y-10 border-t border-[var(--ink)]/10 pt-12 md:grid-cols-4"
                    >
                        {t.about.stats.map((stat) => (
                            <div key={stat.label}>
                                <dt className="portfolio-display text-4xl tracking-[-0.02em] text-[var(--ink)] md:text-5xl">
                                    <AnimatedCounter value={stat.value} />
                                </dt>
                                <dd className="portfolio-body mt-2 text-sm leading-snug text-[var(--ink-muted)]">{stat.label}</dd>
                            </div>
                        ))}
                    </motion.dl>
                </div>
            </section>

            {/* Competências */}
            <section id="skills" className="relative bg-[var(--surface)] px-6 py-24 md:py-32 lg:px-8">
                <div className="mx-auto max-w-6xl">
                    <SectionHeader eyebrow={t.skills.eyebrow} title={t.skills.title} subtitle={t.skills.subtitle} />

                    <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.1 }} className="mt-14">
                        <SceneMount
                            className="mx-auto h-[360px] w-full max-w-[620px] cursor-grab active:cursor-grabbing md:h-[520px]"
                            aria-label={t.skills.sphereAria}
                        >
                            {(active) => (
                                <SkillsSphere
                                    labels={sphereLabels}
                                    reduced={prefersReducedMotion}
                                    active={active}
                                    activeGroup={activeSkillGroup}
                                    onHover={setActiveSkillGroup}
                                />
                            )}
                        </SceneMount>

                        <div className="mt-2 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-t border-[var(--ink)]/10 pt-4">
                            <p aria-live="polite" className="portfolio-body text-sm tracking-[0.18em] text-[var(--accent)] uppercase">
                                {activeGroupLabel}
                            </p>
                            <p className="portfolio-body text-sm text-[var(--ink-muted)]">{touch ? t.skills.sphereHintTouch : t.skills.sphereHint}</p>
                        </div>
                    </motion.div>

                    <div className="mt-16 grid gap-x-12 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
                        {t.skills.groups.map((group, index) => (
                            <motion.div
                                key={group.label}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: '-40px' }}
                                transition={{
                                    duration: 0.55,
                                    delay: Math.min(index * 0.06, 0.3),
                                    ease: [0.22, 1, 0.36, 1],
                                }}
                                onMouseEnter={() => setActiveSkillGroup(index)}
                                onMouseLeave={() => setActiveSkillGroup(null)}
                            >
                                <div
                                    className={`transition-opacity duration-300 ${
                                        activeSkillGroup === null || activeSkillGroup === index ? 'opacity-100' : 'opacity-35'
                                    }`}
                                >
                                    <h3
                                        className={`portfolio-body text-sm tracking-[0.18em] uppercase transition-colors duration-300 ${
                                            activeSkillGroup === index ? 'text-[var(--accent)]' : 'text-[var(--ink-muted)]'
                                        }`}
                                    >
                                        {group.label}
                                    </h3>
                                    <ul className="mt-4 flex flex-wrap gap-2">
                                        {group.items.map((item) => (
                                            <li
                                                key={item}
                                                className={`portfolio-body border px-3 py-1.5 text-sm transition-colors duration-300 ${
                                                    activeSkillGroup === index
                                                        ? 'border-[var(--accent)]/45 text-[var(--ink)]'
                                                        : 'border-[var(--ink)]/12 text-[var(--ink)]/90'
                                                }`}
                                            >
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Experiência */}
            <section id="experience" className="relative bg-[var(--paper)] px-6 py-24 md:py-32 lg:px-8">
                <div className="mx-auto max-w-6xl">
                    <SectionHeader eyebrow={t.experience.eyebrow} title={t.experience.title} subtitle={t.experience.subtitle} />

                    <ol className="mt-16 divide-y divide-[var(--ink)]/10 border-y border-[var(--ink)]/10">
                        {t.experience.items.map((item, index) => (
                            <motion.li
                                key={item.company}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: '-40px' }}
                                whileHover={{ x: 6 }}
                                transition={{
                                    duration: 0.55,
                                    delay: Math.min(index * 0.05, 0.3),
                                    ease: [0.22, 1, 0.36, 1],
                                }}
                                className="group grid gap-4 py-9 md:grid-cols-[4rem_1fr] md:gap-8 md:py-11"
                            >
                                <span className="portfolio-body text-sm text-[var(--ink-muted)] tabular-nums transition-colors duration-300 group-hover:text-[var(--accent)]">
                                    {String(index + 1).padStart(2, '0')}
                                </span>

                                <div>
                                    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                                        <h3 className="portfolio-display text-2xl tracking-[-0.01em] text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
                                            {item.company}
                                        </h3>
                                        <p className="portfolio-body text-sm text-[var(--accent)]">{item.role}</p>
                                    </div>

                                    <ul className="mt-4 max-w-2xl space-y-2">
                                        {item.highlights.map((highlight) => (
                                            <li
                                                key={highlight}
                                                className="portfolio-body relative pl-5 leading-relaxed text-[var(--ink-soft)] before:absolute before:top-[0.7em] before:left-0 before:h-px before:w-3 before:bg-[var(--ink)]/30"
                                            >
                                                {highlight}
                                            </li>
                                        ))}
                                    </ul>

                                    <p className="portfolio-body mt-4 text-sm text-[var(--ink-muted)]">{item.technologies.join(' · ')}</p>

                                    {item.links?.length ? (
                                        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
                                            <span className="portfolio-body text-sm text-[var(--ink-muted)]">{t.experience.visitSite}:</span>
                                            {item.links.map((link) => (
                                                <a
                                                    key={link.url}
                                                    href={link.url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="portfolio-body inline-flex items-center gap-1.5 text-sm text-[var(--accent)] underline-offset-4 transition-colors hover:underline"
                                                >
                                                    <ExternalLink className="h-3.5 w-3.5" />
                                                    {link.label}
                                                </a>
                                            ))}
                                        </div>
                                    ) : null}
                                </div>
                            </motion.li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* Projetos */}
            <section id="projects" className="relative bg-[var(--surface)] px-6 py-24 md:py-32 lg:px-8">
                <div className="mx-auto max-w-6xl">
                    <SectionHeader eyebrow={t.projects.eyebrow} title={t.projects.title} subtitle={t.projects.subtitle} />

                    <ul className="mt-16 grid gap-px border border-[var(--ink)]/10 bg-[var(--ink)]/10 md:grid-cols-2">
                        {t.projects.items.map((project, index) => (
                            <motion.li
                                key={project.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: '-40px' }}
                                whileHover={{ y: -4 }}
                                transition={{
                                    duration: 0.55,
                                    delay: Math.min(index * 0.05, 0.3),
                                    ease: [0.22, 1, 0.36, 1],
                                }}
                                onMouseMove={handleSpotlightMove}
                                className="spotlight-card group flex flex-col bg-[var(--surface)] p-8 transition-colors hover:bg-[var(--paper)] md:p-10"
                            >
                                <span className="portfolio-body text-sm text-[var(--ink-muted)] tabular-nums transition-colors duration-300 group-hover:text-[var(--accent)]">
                                    {String(index + 1).padStart(2, '0')}
                                </span>

                                <h3 className="portfolio-display mt-4 text-2xl tracking-[-0.01em] text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
                                    {project.title}
                                </h3>

                                <p className="portfolio-body mt-3 flex-1 leading-relaxed text-[var(--ink-soft)]">{project.description}</p>

                                <p className="portfolio-body mt-6 text-sm text-[var(--ink-muted)]">{project.technologies.join(' · ')}</p>

                                {project.url ? (
                                    <a
                                        href={project.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="portfolio-body mt-5 inline-flex items-center gap-2 self-start text-sm text-[var(--ink)] underline-offset-4 transition-colors hover:text-[var(--accent)] hover:underline"
                                    >
                                        {t.projects.visit}
                                        <ArrowUpRight className="h-4 w-4" />
                                    </a>
                                ) : null}
                            </motion.li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* Formação e forma de trabalho */}
            <section className="relative bg-[var(--paper)] px-6 py-24 md:py-32 lg:px-8">
                <div className="mx-auto max-w-6xl">
                    <SectionHeader eyebrow={t.background.eyebrow} title={t.background.title} />

                    <motion.div
                        {...fadeUp}
                        transition={{ ...fadeUp.transition, delay: 0.1 }}
                        className="mt-14 grid gap-12 border-t border-[var(--ink)]/10 pt-12 md:grid-cols-3"
                    >
                        <div>
                            <h3 className="portfolio-body text-sm tracking-[0.18em] text-[var(--ink-muted)] uppercase">
                                {t.background.educationLabel}
                            </h3>
                            <p className="portfolio-body mt-4 text-lg leading-snug text-[var(--ink)]">{t.background.degree}</p>
                            <p className="portfolio-body mt-2 text-[var(--ink-soft)]">{t.background.school}</p>
                        </div>

                        <div>
                            <h3 className="portfolio-body text-sm tracking-[0.18em] text-[var(--ink-muted)] uppercase">
                                {t.background.languagesLabel}
                            </h3>
                            <ul className="mt-4 space-y-2">
                                {t.background.languages.map((language) => (
                                    <li key={language} className="portfolio-body text-[var(--ink-soft)]">
                                        {language}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h3 className="portfolio-body text-sm tracking-[0.18em] text-[var(--ink-muted)] uppercase">{t.background.waysLabel}</h3>
                            <p className="portfolio-body mt-4 leading-relaxed text-[var(--ink-soft)]">{t.background.ways}</p>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Contato */}
            <section id="contact" className="relative overflow-hidden border-t border-[var(--ink)]/10 bg-[var(--deep)] px-6 py-24 md:py-32 lg:px-8">
                <div
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_10%,rgba(143,159,146,0.08)_0%,transparent_50%)]"
                    aria-hidden
                />
                <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
                    <div className="aurora aurora-a" />
                    <div className="aurora aurora-b" />
                </div>
                <div className="relative z-10 mx-auto max-w-6xl">
                    <SectionHeader eyebrow={t.contact.eyebrow} title={t.contact.title} subtitle={t.contact.subtitle} />

                    <motion.div
                        {...fadeUp}
                        transition={{ ...fadeUp.transition, delay: 0.1 }}
                        className="mt-12 flex flex-col gap-4 sm:flex-row sm:flex-wrap"
                    >
                        <motion.a
                            href={`mailto:${EMAIL}`}
                            whileHover={{ y: -2 }}
                            whileTap={{ scale: 0.97 }}
                            className="portfolio-body inline-flex items-center gap-3 bg-[var(--cta)] px-6 py-4 text-sm font-medium text-[var(--cta-text)] transition-colors hover:bg-[var(--accent)] hover:text-[var(--paper)]"
                        >
                            <Mail className="h-4 w-4" />
                            {EMAIL}
                        </motion.a>
                        <motion.a
                            href={LINKEDIN}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ y: -2 }}
                            className="portfolio-body inline-flex items-center gap-3 border border-[var(--ink)]/20 px-6 py-4 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--ink)]/45"
                        >
                            <Linkedin className="h-4 w-4" />
                            {t.contact.linkedin}
                        </motion.a>
                        <motion.a
                            href={GITHUB}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ y: -2 }}
                            className="portfolio-body inline-flex items-center gap-3 border border-[var(--ink)]/20 px-6 py-4 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--ink)]/45"
                        >
                            <Github className="h-4 w-4" />
                            {t.contact.github}
                        </motion.a>
                        <motion.a
                            href={cvFiles[locale]}
                            download
                            whileHover={{ y: -2 }}
                            className="portfolio-body inline-flex items-center gap-3 border border-[var(--ink)]/20 px-6 py-4 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--ink)]/45"
                        >
                            <Download className="h-4 w-4" />
                            {t.hero.downloadCv}
                        </motion.a>
                    </motion.div>
                </div>
            </section>

            <footer className="border-t border-[var(--ink)]/10 bg-[var(--deep)] px-6 py-8 lg:px-8">
                <div className="portfolio-body mx-auto flex max-w-6xl flex-col gap-2 text-sm text-[var(--ink-muted)] sm:flex-row sm:items-center sm:justify-between">
                    <p>
                        © {new Date().getFullYear()} João Matheus · {t.footer.role}
                    </p>
                    <p>{t.footer.builtWith}</p>
                </div>
            </footer>
        </div>
    );
};

const Portfolio = () => (
    <MotionConfig reducedMotion="user">
        <LanguageProvider>
            <PortfolioContent />
        </LanguageProvider>
    </MotionConfig>
);

export default Portfolio;
