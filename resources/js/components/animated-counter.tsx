import { animate, useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

interface AnimatedCounterProps {
    value: string;
    className?: string;
}

/** Anima a parte numérica de valores como "6+", "9" ou "65%" quando entra na tela. */
export default function AnimatedCounter({ value, className }: AnimatedCounterProps) {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true, margin: '-60px' });
    const match = value.match(/^([^\d]*)(\d+)(.*)$/);
    const prefix = match?.[1] ?? '';
    const target = match ? Number(match[2]) : null;
    const suffix = match?.[3] ?? '';
    const [display, setDisplay] = useState(`${prefix}0${suffix}`);

    useEffect(() => {
        if (target === null || !inView) {
            return;
        }

        const controls = animate(0, target, {
            duration: 1.5,
            ease: [0.22, 1, 0.36, 1],
            onUpdate: (latest) => setDisplay(`${prefix}${Math.round(latest)}${suffix}`),
        });

        return () => controls.stop();
    }, [inView, prefix, suffix, target]);

    if (target === null) {
        return <span className={className}>{value}</span>;
    }

    return (
        <span ref={ref} className={className}>
            {inView ? display : `${prefix}0${suffix}`}
        </span>
    );
}
