interface SkillsMarqueeProps {
    items: string[];
}

/** Faixa infinita de tecnologias entre o hero e o conteúdo. Pausa no hover. */
export default function SkillsMarquee({ items }: SkillsMarqueeProps) {
    if (items.length === 0) {
        return null;
    }

    const doubled = [...items, ...items];

    return (
        <div className="marquee relative overflow-hidden border-y border-[var(--ink)]/10 bg-[var(--deep)] py-5" aria-hidden>
            <div className="marquee-track flex w-max items-center gap-10 whitespace-nowrap">
                {doubled.map((item, index) => (
                    <span
                        key={`${item}-${index}`}
                        className="portfolio-display flex items-center gap-10 text-sm tracking-[0.22em] text-[var(--ink-muted)] uppercase"
                    >
                        {item}
                        <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]/50" />
                    </span>
                ))}
            </div>
            <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[var(--paper)] to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[var(--paper)] to-transparent" />
        </div>
    );
}
