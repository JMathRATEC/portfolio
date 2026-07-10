import { motion } from 'framer-motion';
import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import PortfolioNav from '../components/portfolio-nav';
import SmoothScroll from '../components/smooth-scroll';
import ScrollToTop from '../components/scroll-to-top';

interface Project {
    id: number;
    title: string;
    description: string;
    technologies: string[];
    company?: string;
}

const projects: Project[] = [
    {
        id: 1,
        title: 'Sistema de Agendamento Online',
        description:
            'Plataforma para clínicas com agendamento, gestão de pacientes, histórico médico e notificações automáticas.',
        technologies: ['React', 'Laravel', 'MySQL', 'WebSocket'],
    },
    {
        id: 2,
        title: 'Plataforma de Eventos',
        description:
            'Eventos online e presenciais com gateway Asaas, gestão de ingressos e streaming ao vivo.',
        technologies: ['React', 'Node.js', 'Socket.io', 'WebRTC'],
    },
    {
        id: 3,
        title: 'Streaming de Cursos',
        description:
            'Plataforma educacional com assinaturas, progresso do aluno, certificados e vídeo sob demanda.',
        technologies: ['React', 'Laravel', 'MySQL', 'AWS S3'],
    },
    {
        id: 4,
        title: 'Sistema Imobiliário',
        description:
            'Compra e venda de imóveis com cadastro, busca avançada e gestão de clientes.',
        technologies: ['React', 'Laravel', 'MySQL', 'Geolocalização'],
    },
    {
        id: 5,
        title: 'Fator3',
        description:
            'Sistemas fullstack com React, Vue 3, Node.js, PostgreSQL e TypeScript.',
        technologies: ['React', 'Vue 3', 'Node.js', 'PostgreSQL'],
        company: 'Fator3',
    },
    {
        id: 6,
        title: 'Stridek',
        description:
            'Aplicações web dinâmicas com React, Nuxt.js, Firebase e Vuetify.',
        technologies: ['React', 'Nuxt.js', 'Firebase'],
        company: 'Stridek',
    },
    {
        id: 7,
        title: 'Zaya Software',
        description:
            'Otimização Laravel/Vue: consultas de 5 minutos reduzidas para cerca de 1m40s.',
        technologies: ['Laravel', 'Vue.js', 'MySQL'],
        company: 'Zaya',
    },
    {
        id: 8,
        title: 'Kolabs & 2UP',
        description:
            'Sistemas web com Next.js e Laravel, APIs externas e colaboração em equipe.',
        technologies: ['Next.js', 'Laravel', 'React', 'TypeScript'],
    },
];

const stack = [
    'React',
    'Laravel',
    'Node.js',
    'Vue.js',
    'TypeScript',
    'Next.js',
    'MySQL',
    'PostgreSQL',
    'APIs REST',
    'WordPress',
    'Docker',
    'AWS',
];

const fadeUp = {
    initial: { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-80px' },
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
};

const Portfolio = () => {
    return (
        <div className="portfolio-root min-h-screen overflow-x-hidden text-[var(--ink)]">
            <SmoothScroll />
            <PortfolioNav />
            <ScrollToTop />

            {/* Hero */}
            <section
                id="home"
                className="relative flex min-h-screen flex-col justify-end overflow-hidden pb-16 pt-28 md:justify-center md:pb-0 md:pt-20"
            >
                <div
                    className="pointer-events-none absolute inset-0"
                    aria-hidden
                >
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_18%_0%,#1a222c_0%,transparent_55%),radial-gradient(ellipse_at_88%_78%,#17221e_0%,transparent_48%),linear-gradient(165deg,#101317_0%,#12161b_50%,#0e1114_100%)]" />
                    <div className="portfolio-grain absolute inset-0 opacity-[0.22]" />
                </div>

                <div className="relative z-10 mx-auto grid w-full max-w-6xl items-end gap-10 px-6 md:grid-cols-[1.15fr_0.85fr] md:items-center md:gap-16 lg:px-8">
                    <div>
                        <motion.p
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            className="mb-4 portfolio-body text-sm tracking-[0.18em] text-[var(--ink-muted)] uppercase"
                        >
                            Desenvolvedor fullstack
                        </motion.p>

                        <motion.h1
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.75, delay: 0.15 }}
                            className="portfolio-display text-[clamp(3.25rem,9vw,6.5rem)] leading-[0.92] tracking-[-0.03em] text-[var(--ink)]"
                        >
                            João
                            <br />
                            Matheus
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.35 }}
                            className="mt-6 max-w-md portfolio-body text-lg leading-relaxed text-[var(--ink-soft)] md:text-xl"
                        >
                            Sistemas web robustos para negócios reais — do
                            agendamento à performance em produção.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.65, delay: 0.5 }}
                            className="mt-10 flex flex-wrap items-center gap-4"
                        >
                            <a
                                href="#projects"
                                className="inline-flex items-center gap-2 bg-[var(--cta)] px-6 py-3.5 portfolio-body text-sm font-medium tracking-wide text-[var(--cta-text)] transition-colors hover:bg-[var(--accent)] hover:text-[var(--paper)]"
                            >
                                Ver projetos
                                <ArrowUpRight className="h-4 w-4" />
                            </a>
                            <a
                                href="#contact"
                                className="inline-flex items-center gap-2 border border-[var(--ink)]/20 px-6 py-3.5 portfolio-body text-sm font-medium tracking-wide text-[var(--ink)] transition-colors hover:border-[var(--ink)]/45 hover:bg-white/5"
                            >
                                Contato
                            </a>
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
                            <span className="portfolio-display text-5xl text-[var(--ink)]/90">
                                JM
                            </span>
                        </div>
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--paper)]/70 via-transparent to-transparent" />
                    </motion.div>
                </div>
            </section>

            {/* Sobre */}
            <section id="about" className="relative bg-[var(--paper)] px-6 py-24 md:py-32 lg:px-8">
                <div className="mx-auto max-w-6xl">
                    <motion.div {...fadeUp} className="max-w-3xl">
                        <p className="mb-3 portfolio-body text-sm tracking-[0.18em] text-[var(--accent)] uppercase">
                            Sobre
                        </p>
                        <h2 className="portfolio-display text-4xl tracking-[-0.02em] text-[var(--ink)] md:text-5xl">
                            Experiência em produto e sistemas empresariais
                        </h2>
                        <p className="mt-6 portfolio-body text-lg leading-relaxed text-[var(--ink-soft)]">
                            Atuei em empresas como Fator3, Stridek, Zaya Software,
                            Kolabs, 2UP Systems e Hotsales. Trabalho com React,
                            Laravel, Vue.js, Node.js e TypeScript — com foco em
                            performance, APIs e entregas que sustentam operação
                            real.
                        </p>
                    </motion.div>

                    <motion.div
                        {...fadeUp}
                        transition={{ ...fadeUp.transition, delay: 0.12 }}
                        className="mt-16 border-t border-[var(--ink)]/10 pt-10"
                    >
                        <p className="mb-6 portfolio-body text-sm tracking-[0.18em] text-[var(--ink-muted)] uppercase">
                            Stack
                        </p>
                        <ul className="flex flex-wrap gap-x-8 gap-y-3">
                            {stack.map((item) => (
                                <li
                                    key={item}
                                    className="portfolio-body text-base text-[var(--ink)] md:text-lg"
                                >
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                </div>
            </section>

            {/* Projetos */}
            <section
                id="projects"
                className="relative bg-[var(--surface)] px-6 py-24 md:py-32 lg:px-8"
            >
                <div className="mx-auto max-w-6xl">
                    <motion.div {...fadeUp} className="mb-16 max-w-2xl">
                        <p className="mb-3 portfolio-body text-sm tracking-[0.18em] text-[var(--accent)] uppercase">
                            Projetos
                        </p>
                        <h2 className="portfolio-display text-4xl tracking-[-0.02em] text-[var(--ink)] md:text-5xl">
                            Trabalho selecionado
                        </h2>
                        <p className="mt-5 portfolio-body text-lg text-[var(--ink-soft)]">
                            Experiências profissionais em produtos e sistemas
                            corporativos.
                        </p>
                    </motion.div>

                    <ul className="divide-y divide-[var(--ink)]/10 border-y border-[var(--ink)]/10">
                        {projects.map((project, index) => (
                            <motion.li
                                key={project.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: '-40px' }}
                                transition={{
                                    duration: 0.55,
                                    delay: Math.min(index * 0.05, 0.3),
                                    ease: [0.22, 1, 0.36, 1],
                                }}
                                className="group grid gap-4 py-8 md:grid-cols-[4rem_1fr_auto] md:items-start md:gap-8 md:py-10"
                            >
                                <span className="portfolio-body text-sm tabular-nums text-[var(--ink-muted)]">
                                    {String(index + 1).padStart(2, '0')}
                                </span>
                                <div>
                                    <h3 className="portfolio-display text-2xl tracking-[-0.01em] text-[var(--ink)] transition-colors group-hover:text-[var(--accent)] md:text-[1.65rem]">
                                        {project.title}
                                    </h3>
                                    <p className="mt-2 max-w-2xl portfolio-body leading-relaxed text-[var(--ink-soft)]">
                                        {project.description}
                                    </p>
                                    <p className="mt-4 portfolio-body text-sm text-[var(--ink-muted)]">
                                        {project.technologies.join(' · ')}
                                    </p>
                                </div>
                                {project.company ? (
                                    <span className="portfolio-body text-sm text-[var(--ink-muted)] md:pt-1 md:text-right">
                                        {project.company}
                                    </span>
                                ) : (
                                    <span className="hidden md:block" />
                                )}
                            </motion.li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* Contato */}
            <section
                id="contact"
                className="relative overflow-hidden border-t border-[var(--ink)]/10 bg-[var(--deep)] px-6 py-24 md:py-32 lg:px-8"
            >
                <div
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_10%,rgba(143,159,146,0.08)_0%,transparent_50%)]"
                    aria-hidden
                />
                <div className="relative z-10 mx-auto max-w-6xl">
                    <motion.div {...fadeUp} className="max-w-2xl">
                        <p className="mb-3 portfolio-body text-sm tracking-[0.18em] text-[var(--accent)] uppercase">
                            Contato
                        </p>
                        <h2 className="portfolio-display text-4xl tracking-[-0.02em] text-[var(--ink)] md:text-5xl">
                            Vamos conversar sobre o próximo projeto
                        </h2>
                        <p className="mt-5 portfolio-body text-lg text-[var(--ink-soft)]">
                            Aberto a freelas, contratos e oportunidades
                            full-time.
                        </p>
                    </motion.div>

                    <motion.div
                        {...fadeUp}
                        transition={{ ...fadeUp.transition, delay: 0.1 }}
                        className="mt-12 flex flex-col gap-4 sm:flex-row sm:flex-wrap"
                    >
                        <a
                            href="mailto:j.matheusalbuquerque1@gmail.com"
                            className="inline-flex items-center gap-3 bg-[var(--cta)] px-6 py-4 portfolio-body text-sm font-medium text-[var(--cta-text)] transition-colors hover:bg-[var(--accent)] hover:text-[var(--paper)]"
                        >
                            <Mail className="h-4 w-4" />
                            j.matheusalbuquerque1@gmail.com
                        </a>
                        <a
                            href="https://www.linkedin.com/in/joao-matheus-engsoftware/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-3 border border-[var(--ink)]/20 px-6 py-4 portfolio-body text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--ink)]/45"
                        >
                            <Linkedin className="h-4 w-4" />
                            LinkedIn
                        </a>
                        <a
                            href="https://github.com/JMathRATEC"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-3 border border-[var(--ink)]/20 px-6 py-4 portfolio-body text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--ink)]/45"
                        >
                            <Github className="h-4 w-4" />
                            GitHub
                        </a>
                    </motion.div>
                </div>
            </section>

            <footer className="border-t border-[var(--ink)]/10 bg-[var(--deep)] px-6 py-8 lg:px-8">
                <div className="mx-auto flex max-w-6xl flex-col gap-2 portfolio-body text-sm text-[var(--ink-muted)] sm:flex-row sm:items-center sm:justify-between">
                    <p>© {new Date().getFullYear()} João Matheus</p>
                    <p>Desenvolvedor fullstack</p>
                </div>
            </footer>
        </div>
    );
};

export default Portfolio;
