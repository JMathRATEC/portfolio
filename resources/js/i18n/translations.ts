export type Locale = 'pt' | 'en';

export const locales: Locale[] = ['pt', 'en'];

export interface ExperienceItem {
    company: string;
    role: string;
    technologies: string[];
    highlights: string[];
}

export interface ProjectItem {
    title: string;
    description: string;
    technologies: string[];
    url?: string;
}

export interface SkillGroup {
    label: string;
    items: string[];
}

export interface Stat {
    value: string;
    label: string;
}

export interface Content {
    meta: {
        title: string;
        description: string;
        htmlLang: string;
    };
    nav: {
        about: string;
        skills: string;
        experience: string;
        projects: string;
        contact: string;
        openMenu: string;
        closeMenu: string;
        languageLabel: string;
        backToTop: string;
    };
    hero: {
        role: string;
        headline: string;
        ctaProjects: string;
        ctaContact: string;
        downloadCv: string;
        available: string;
    };
    about: {
        eyebrow: string;
        title: string;
        paragraphs: string[];
        stats: Stat[];
    };
    skills: {
        eyebrow: string;
        title: string;
        subtitle: string;
        groups: SkillGroup[];
        sphereHint: string;
        sphereHintTouch: string;
        sphereAria: string;
        sphereIdle: string;
    };
    experience: {
        eyebrow: string;
        title: string;
        subtitle: string;
        items: ExperienceItem[];
    };
    projects: {
        eyebrow: string;
        title: string;
        subtitle: string;
        items: ProjectItem[];
        visit: string;
    };
    background: {
        eyebrow: string;
        title: string;
        educationLabel: string;
        degree: string;
        school: string;
        languagesLabel: string;
        languages: string[];
        waysLabel: string;
        ways: string;
    };
    contact: {
        eyebrow: string;
        title: string;
        subtitle: string;
        linkedin: string;
        github: string;
    };
    footer: {
        role: string;
        builtWith: string;
    };
}

const pt: Content = {
    meta: {
        title: 'João Matheus — Engenheiro de Software Fullstack',
        description:
            'Engenheiro de Software Fullstack com mais de 6 anos de experiência em React, Next.js, TypeScript, Python/Django, Node.js, Laravel e PostgreSQL.',
        htmlLang: 'pt-BR',
    },
    nav: {
        about: 'Sobre',
        skills: 'Competências',
        experience: 'Experiência',
        projects: 'Projetos',
        contact: 'Contato',
        openMenu: 'Abrir menu',
        closeMenu: 'Fechar menu',
        languageLabel: 'Idioma',
        backToTop: 'Voltar ao topo',
    },
    hero: {
        role: 'Engenheiro de Software · Fullstack',
        headline: 'Mais de 6 anos construindo e evoluindo aplicações web, plataformas SaaS, sistemas corporativos e e-commerce.',
        ctaProjects: 'Ver projetos',
        ctaContact: 'Falar comigo',
        downloadCv: 'Baixar CV',
        available: 'Disponível para novos projetos',
    },
    about: {
        eyebrow: 'Sobre',
        title: 'Produto, sistemas corporativos e código que sustenta operação real',
        paragraphs: [
            'Atuo com React, Next.js, TypeScript, Python/Django, Node.js e PostgreSQL, além de APIs REST, autenticação, integrações com serviços de terceiros, pagamentos, performance e manutenção de código legado.',
            'Acostumado a trabalhar em bases existentes, seguindo os padrões do projeto, investigando bugs e entregando funcionalidades de ponta a ponta — com Scrum, trabalho por sprint, integração frontend/backend, modelagem de dados, migrations, deploy e evolução contínua de produto.',
        ],
        stats: [
            { value: '6+', label: 'anos de experiência' },
            { value: '8', label: 'empresas e produtos' },
            { value: '65%', label: 'ganho de performance em relatórios' },
            { value: '3', label: 'idiomas' },
        ],
    },
    skills: {
        eyebrow: 'Competências técnicas',
        title: 'Stack de ponta a ponta',
        subtitle: 'Do frontend ao banco de dados, com atenção a arquitetura, segurança e performance.',
        sphereHint: 'Arraste para girar · passe o cursor sobre uma competência',
        sphereHintTouch: 'Arraste para girar · toque em uma competência',
        sphereAria: 'Nuvem 3D interativa de competências técnicas',
        sphereIdle: 'Todas as competências',
        groups: [
            {
                label: 'Frontend',
                items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Vue.js', 'Nuxt.js', 'Vuetify', 'HTML', 'CSS/SCSS'],
            },
            {
                label: 'Backend e APIs',
                items: ['Python', 'Django', 'Flask', 'Node.js', 'NestJS', 'Express.js', 'Laravel', 'PHP', 'APIs REST', 'JWT'],
            },
            {
                label: 'Dados',
                items: ['PostgreSQL', 'Supabase', 'MySQL', 'MongoDB', 'Firebase/Firestore', 'Prisma ORM', 'Modelagem relacional', 'Migrations'],
            },
            {
                label: 'Arquitetura e produto',
                items: [
                    'SaaS',
                    'Arquitetura modular',
                    'RBAC',
                    'Autenticação',
                    '2FA/OTP',
                    'Integrações com terceiros',
                    'Multiusuário',
                    'Multi-tenancy',
                ],
            },
            {
                label: 'Pagamentos',
                items: ['Asaas em produção', 'PIX', 'Cartão de crédito', 'Links de pagamento', 'Criação de clientes', 'Fluxos de cobrança'],
            },
            {
                label: 'Infra e qualidade',
                items: ['Docker', 'AWS', 'Git', 'GitHub', 'GitLab', 'Debugging', 'Testes automatizados', 'Revisão de código', 'Scrum'],
            },
            {
                label: 'Em aprofundamento',
                items: ['Next.js App Router', 'Django REST Framework', 'Zod', 'shadcn/ui', 'Celery', 'Redis/SQS', 'LGPD/GDPR', 'Locust/k6'],
            },
        ],
    },
    experience: {
        eyebrow: 'Experiência profissional',
        title: 'Onde trabalhei',
        subtitle: 'Produtos corporativos, plataformas SaaS e sistemas de vendas em operação.',
        items: [
            {
                company: 'Fator3',
                role: 'Fullstack Software Developer',
                technologies: ['React', 'Vue 3', 'Node.js', 'PostgreSQL', 'TypeScript', 'JavaScript'],
                highlights: [
                    'Desenvolvimento de aplicações web fullstack para clientes corporativos.',
                    'Implementação de novas funcionalidades em frontend e backend e integração entre sistemas via APIs.',
                    'Participação em decisões técnicas, manutenção da arquitetura, correção de bugs e melhorias de performance.',
                ],
            },
            {
                company: 'Stridek',
                role: 'Fullstack Developer',
                technologies: ['Nuxt.js', 'React', 'Firebase', 'Vuetify'],
                highlights: [
                    'Desenvolvimento de aplicações web modernas, interfaces responsivas e integração com APIs REST.',
                    'Implementação de autenticação e armazenamento de dados com Firebase.',
                    'Participação em todas as etapas do ciclo de desenvolvimento e evolução da plataforma.',
                ],
            },
            {
                company: 'Hub Versão Holística',
                role: 'Fullstack Developer',
                technologies: ['PHP', 'WordPress', 'SQL'],
                highlights: [
                    'Desenvolvimento e manutenção de aplicações, funcionalidades personalizadas e integrações.',
                    'Consultas SQL para relatórios e gerenciamento de dados, além de correção de bugs e manutenção evolutiva.',
                ],
            },
            {
                company: 'IBRAPSI',
                role: 'Web Developer',
                technologies: ['WordPress', 'PHP', 'MySQL'],
                highlights: [
                    'Desenvolvimento de funcionalidades para plataforma EAD, páginas institucionais e sistemas administrativos.',
                    'Implementação de melhorias de usabilidade e manutenção evolutiva.',
                ],
            },
            {
                company: 'Zaya Software',
                role: 'Fullstack Developer',
                technologies: ['Laravel', 'Vue.js', 'MySQL'],
                highlights: [
                    'Otimização de um sistema corporativo de geração de relatórios, redesenhando consultas SQL e fluxos de processamento.',
                    'Redução do tempo médio de geração de relatórios de cerca de 5 minutos para 1 minuto e 40 segundos — melhoria superior a 65%.',
                    'Desenvolvimento de melhorias no frontend, correção de bugs e evolução contínua do sistema.',
                ],
            },
            {
                company: 'Kolabs',
                role: 'Fullstack Developer',
                technologies: ['React', 'Next.js'],
                highlights: [
                    'Desenvolvimento de aplicações web em React/Next.js, componentes reutilizáveis e integração com APIs REST.',
                    'Manutenção e evolução contínua da plataforma.',
                ],
            },
            {
                company: '2UP Systems',
                role: 'Fullstack Developer',
                technologies: ['Laravel', 'React', 'MySQL', 'Git/GitHub'],
                highlights: [
                    'Desenvolvimento e manutenção de um sistema de gerenciamento de projetos.',
                    'Implementação de funcionalidades fullstack e desenvolvimento de APIs.',
                ],
            },
            {
                company: 'Hotsales',
                role: 'Fullstack Developer',
                technologies: ['Laravel', 'Docker', 'AWS', 'MySQL'],
                highlights: [
                    'Desenvolvimento e manutenção do sistema de vendas da empresa.',
                    'Implementação de novas funcionalidades, correção de bugs e integração com APIs REST.',
                    'Deploy e manutenção utilizando Docker e AWS.',
                ],
            },
        ],
    },
    projects: {
        eyebrow: 'Projetos',
        title: 'Implementações selecionadas',
        subtitle: 'Recortes de trabalho onde arquitetura, pagamentos e performance foram o centro do problema.',
        visit: 'Visitar',
        items: [
            {
                title: 'Spend Ninja',
                description:
                    'Aplicação de controle financeiro com autenticação por e-mail e Google, OTP/2FA, carteiras e dashboards. Backend originalmente em Firebase e migrado para Supabase.',
                technologies: ['Vue 3', 'Vuetify', 'Firebase', 'Supabase', 'OTP/2FA'],
                url: 'https://spendninja.com',
            },
            {
                title: 'Checkout em Next.js',
                description:
                    'Fluxo completo de checkout com integração a APIs externas, carrinho persistido, identificação por token/orderId e pagamento via PIX, cartão e dinheiro.',
                technologies: ['Next.js', 'React', 'TypeScript', 'APIs REST'],
            },
            {
                title: 'Integração Asaas',
                description:
                    'Implementação de PIX, cartão, links de pagamento, criação e reutilização de clientes e cobrança parcelada, rodando em produção.',
                technologies: ['Asaas', 'PIX', 'Node.js', 'Webhooks'],
            },
            {
                title: 'APIs em Node.js/TypeScript',
                description: 'APIs com autenticação JWT, regras por usuário, filtros, dashboards e persistência com Prisma sobre PostgreSQL.',
                technologies: ['Node.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'JWT'],
            },
            {
                title: 'Sistema de agendamento online',
                description: 'Plataforma para clínicas com agendamento, gestão de pacientes, histórico médico e notificações automáticas.',
                technologies: ['React', 'Laravel', 'MySQL', 'WebSocket'],
            },
            {
                title: 'Plataforma de eventos',
                description: 'Eventos online e presenciais com gateway de pagamento, gestão de ingressos e transmissão ao vivo.',
                technologies: ['React', 'Node.js', 'Socket.io', 'WebRTC'],
            },
            {
                title: 'Streaming de cursos',
                description: 'Plataforma educacional com assinaturas, acompanhamento de progresso, certificados e vídeo sob demanda.',
                technologies: ['React', 'Laravel', 'MySQL', 'AWS S3'],
            },
            {
                title: 'Sistema imobiliário',
                description: 'Compra e venda de imóveis com cadastro, busca avançada, geolocalização e gestão de clientes.',
                technologies: ['React', 'Laravel', 'MySQL', 'Geolocalização'],
            },
        ],
    },
    background: {
        eyebrow: 'Formação e forma de trabalho',
        title: 'Base e rotina',
        educationLabel: 'Formação',
        degree: 'Bacharelado em Engenharia da Computação',
        school: 'Universidade Federal do Ceará (UFC) — Campus Sobral',
        languagesLabel: 'Idiomas',
        languages: ['Português (nativo)', 'Inglês (fluente)', 'Espanhol (conversação)'],
        waysLabel: 'Forma de trabalho',
        ways: 'Experiência com Scrum e rotinas por sprint, incluindo Daily, Sprint Planning e Review, acompanhamento de entregas, Git e colaboração com equipes multidisciplinares. Confortável com trabalho assíncrono e atualizações escritas claras.',
    },
    contact: {
        eyebrow: 'Contato',
        title: 'Vamos conversar sobre o próximo projeto',
        subtitle: 'Aberto a freelas, contratos e oportunidades full-time.',
        linkedin: 'LinkedIn',
        github: 'GitHub',
    },
    footer: {
        role: 'Engenheiro de Software Fullstack',
        builtWith: 'Feito com Laravel, Inertia e React',
    },
};

const en: Content = {
    meta: {
        title: 'João Matheus — Fullstack Software Engineer',
        description:
            'Fullstack Software Engineer with 6+ years of experience in React, Next.js, TypeScript, Python/Django, Node.js, Laravel and PostgreSQL.',
        htmlLang: 'en',
    },
    nav: {
        about: 'About',
        skills: 'Skills',
        experience: 'Experience',
        projects: 'Projects',
        contact: 'Contact',
        openMenu: 'Open menu',
        closeMenu: 'Close menu',
        languageLabel: 'Language',
        backToTop: 'Back to top',
    },
    hero: {
        role: 'Software Engineer · Fullstack',
        headline: '6+ years building and evolving web applications, SaaS platforms, corporate systems and e-commerce.',
        ctaProjects: 'View projects',
        ctaContact: 'Get in touch',
        downloadCv: 'Download CV',
        available: 'Available for new projects',
    },
    about: {
        eyebrow: 'About',
        title: 'Product work, corporate systems and code that holds up in production',
        paragraphs: [
            'I work with React, Next.js, TypeScript, Python/Django, Node.js and PostgreSQL, plus REST APIs, authentication, third-party integrations, payments, performance and legacy code maintenance.',
            'Used to working in existing codebases, following project standards, investigating bugs and delivering features end to end — with Scrum, sprint-based work, frontend/backend integration, data modeling, migrations, deployment and continuous product evolution.',
        ],
        stats: [
            { value: '6+', label: 'years of experience' },
            { value: '8', label: 'companies and products' },
            { value: '65%', label: 'faster report generation' },
            { value: '3', label: 'languages' },
        ],
    },
    skills: {
        eyebrow: 'Technical skills',
        title: 'End-to-end stack',
        subtitle: 'From the frontend to the database, with attention to architecture, security and performance.',
        sphereHint: 'Drag to rotate · hover a skill',
        sphereHintTouch: 'Drag to rotate · tap a skill',
        sphereAria: 'Interactive 3D cloud of technical skills',
        sphereIdle: 'All skills',
        groups: [
            {
                label: 'Frontend',
                items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Vue.js', 'Nuxt.js', 'Vuetify', 'HTML', 'CSS/SCSS'],
            },
            {
                label: 'Backend & APIs',
                items: ['Python', 'Django', 'Flask', 'Node.js', 'NestJS', 'Express.js', 'Laravel', 'PHP', 'REST APIs', 'JWT'],
            },
            {
                label: 'Data',
                items: ['PostgreSQL', 'Supabase', 'MySQL', 'MongoDB', 'Firebase/Firestore', 'Prisma ORM', 'Relational modeling', 'Migrations'],
            },
            {
                label: 'Architecture & product',
                items: [
                    'SaaS',
                    'Modular architecture',
                    'RBAC',
                    'Authentication',
                    '2FA/OTP',
                    'Third-party integrations',
                    'Multi-user apps',
                    'Multi-tenancy',
                ],
            },
            {
                label: 'Payments',
                items: ['Asaas in production', 'PIX', 'Credit card', 'Payment links', 'Customer creation', 'Billing flows'],
            },
            {
                label: 'Infra & quality',
                items: ['Docker', 'AWS', 'Git', 'GitHub', 'GitLab', 'Debugging', 'Automated testing', 'Code review', 'Scrum'],
            },
            {
                label: 'Currently deepening',
                items: ['Next.js App Router', 'Django REST Framework', 'Zod', 'shadcn/ui', 'Celery', 'Redis/SQS', 'LGPD/GDPR', 'Locust/k6'],
            },
        ],
    },
    experience: {
        eyebrow: 'Professional experience',
        title: 'Where I have worked',
        subtitle: 'Corporate products, SaaS platforms and sales systems running in production.',
        items: [
            {
                company: 'Fator3',
                role: 'Fullstack Software Developer',
                technologies: ['React', 'Vue 3', 'Node.js', 'PostgreSQL', 'TypeScript', 'JavaScript'],
                highlights: [
                    'Built fullstack web applications for corporate clients.',
                    'Implemented new frontend and backend features and integrated systems through APIs.',
                    'Took part in technical decisions, architecture maintenance, bug fixing and performance improvements.',
                ],
            },
            {
                company: 'Stridek',
                role: 'Fullstack Developer',
                technologies: ['Nuxt.js', 'React', 'Firebase', 'Vuetify'],
                highlights: [
                    'Developed modern web applications, responsive interfaces and REST API integrations.',
                    'Implemented authentication and data storage with Firebase.',
                    'Participated in every stage of the development cycle and platform evolution.',
                ],
            },
            {
                company: 'Hub Versão Holística',
                role: 'Fullstack Developer',
                technologies: ['PHP', 'WordPress', 'SQL'],
                highlights: [
                    'Developed and maintained applications, custom features and integrations.',
                    'Wrote SQL queries for reports and data management, plus bug fixing and ongoing maintenance.',
                ],
            },
            {
                company: 'IBRAPSI',
                role: 'Web Developer',
                technologies: ['WordPress', 'PHP', 'MySQL'],
                highlights: [
                    'Built features for an e-learning platform, institutional pages and administrative systems.',
                    'Delivered usability improvements and ongoing maintenance.',
                ],
            },
            {
                company: 'Zaya Software',
                role: 'Fullstack Developer',
                technologies: ['Laravel', 'Vue.js', 'MySQL'],
                highlights: [
                    'Optimized a corporate reporting system by redesigning SQL queries and processing flows.',
                    'Cut average report generation time from about 5 minutes to 1 minute 40 seconds — an improvement of more than 65%.',
                    'Delivered frontend improvements, bug fixes and continuous system evolution.',
                ],
            },
            {
                company: 'Kolabs',
                role: 'Fullstack Developer',
                technologies: ['React', 'Next.js'],
                highlights: [
                    'Built React/Next.js web applications, reusable components and REST API integrations.',
                    'Maintained and continuously evolved the platform.',
                ],
            },
            {
                company: '2UP Systems',
                role: 'Fullstack Developer',
                technologies: ['Laravel', 'React', 'MySQL', 'Git/GitHub'],
                highlights: ['Developed and maintained a project management system.', 'Implemented fullstack features and built APIs.'],
            },
            {
                company: 'Hotsales',
                role: 'Fullstack Developer',
                technologies: ['Laravel', 'Docker', 'AWS', 'MySQL'],
                highlights: [
                    "Developed and maintained the company's sales system.",
                    'Implemented new features, fixed bugs and integrated REST APIs.',
                    'Deployed and maintained the system using Docker and AWS.',
                ],
            },
        ],
    },
    projects: {
        eyebrow: 'Projects',
        title: 'Selected work',
        subtitle: 'Slices of work where architecture, payments and performance were the core of the problem.',
        visit: 'Visit',
        items: [
            {
                title: 'Spend Ninja',
                description:
                    'Personal finance application with email and Google authentication, OTP/2FA, wallets and dashboards. Backend originally on Firebase and migrated to Supabase.',
                technologies: ['Vue 3', 'Vuetify', 'Firebase', 'Supabase', 'OTP/2FA'],
                url: 'https://spendninja.com',
            },
            {
                title: 'Next.js checkout',
                description:
                    'Full checkout flow with external API integration, persisted cart, token/orderId identification and payment via PIX, card and cash.',
                technologies: ['Next.js', 'React', 'TypeScript', 'REST APIs'],
            },
            {
                title: 'Asaas integration',
                description: 'PIX, card, payment links, customer creation and reuse, and installment billing, running in production.',
                technologies: ['Asaas', 'PIX', 'Node.js', 'Webhooks'],
            },
            {
                title: 'Node.js/TypeScript APIs',
                description: 'APIs with JWT authentication, per-user rules, filters, dashboards and persistence with Prisma over PostgreSQL.',
                technologies: ['Node.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'JWT'],
            },
            {
                title: 'Online scheduling system',
                description: 'Platform for clinics with appointment scheduling, patient management, medical history and automated notifications.',
                technologies: ['React', 'Laravel', 'MySQL', 'WebSocket'],
            },
            {
                title: 'Events platform',
                description: 'Online and in-person events with a payment gateway, ticket management and live streaming.',
                technologies: ['React', 'Node.js', 'Socket.io', 'WebRTC'],
            },
            {
                title: 'Course streaming',
                description: 'Education platform with subscriptions, student progress tracking, certificates and video on demand.',
                technologies: ['React', 'Laravel', 'MySQL', 'AWS S3'],
            },
            {
                title: 'Real estate system',
                description: 'Property buying and selling with listings, advanced search, geolocation and client management.',
                technologies: ['React', 'Laravel', 'MySQL', 'Geolocation'],
            },
        ],
    },
    background: {
        eyebrow: 'Education & way of working',
        title: 'Background and routine',
        educationLabel: 'Education',
        degree: "Bachelor's degree in Computer Engineering",
        school: 'Federal University of Ceará (UFC) — Sobral Campus',
        languagesLabel: 'Languages',
        languages: ['Portuguese (native)', 'English (fluent)', 'Spanish (conversational)'],
        waysLabel: 'Way of working',
        ways: 'Experienced with Scrum and sprint-based routines, including Daily, Sprint Planning and Review, delivery tracking, Git workflows and collaboration with multidisciplinary teams. Comfortable working async with clear written updates.',
    },
    contact: {
        eyebrow: 'Contact',
        title: "Let's talk about the next project",
        subtitle: 'Open to freelance work, contracts and full-time opportunities.',
        linkedin: 'LinkedIn',
        github: 'GitHub',
    },
    footer: {
        role: 'Fullstack Software Engineer',
        builtWith: 'Built with Laravel, Inertia and React',
    },
};

export const translations: Record<Locale, Content> = { pt, en };

export const cvFiles: Record<Locale, string> = {
    pt: '/cv/cv-joao-matheus-pt.pdf',
    en: '/cv/cv-joao-matheus-en.pdf',
};
