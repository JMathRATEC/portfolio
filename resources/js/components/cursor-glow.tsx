import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';

/** Brilho suave que segue o cursor. Desativado em toque e com motion reduzido. */
export default function CursorGlow() {
    const reduced = useReducedMotion() ?? false;
    const [enabled, setEnabled] = useState(false);
    const x = useMotionValue(-600);
    const y = useMotionValue(-600);
    const springX = useSpring(x, { stiffness: 55, damping: 18, mass: 0.6 });
    const springY = useSpring(y, { stiffness: 55, damping: 18, mass: 0.6 });

    useEffect(() => {
        if (reduced || typeof window === 'undefined') {
            return;
        }

        if (window.matchMedia('(pointer: coarse)').matches) {
            return;
        }

        setEnabled(true);

        const move = (event: MouseEvent) => {
            x.set(event.clientX);
            y.set(event.clientY);
        };

        window.addEventListener('mousemove', move);
        return () => window.removeEventListener('mousemove', move);
    }, [reduced, x, y]);

    if (!enabled) {
        return null;
    }

    return (
        <motion.div
            aria-hidden
            className="pointer-events-none fixed top-0 left-0 z-[5] hidden h-[560px] w-[560px] rounded-full md:block"
            style={{
                x: springX,
                y: springY,
                translateX: '-50%',
                translateY: '-50%',
                background: 'radial-gradient(circle, color-mix(in srgb, var(--accent) 8%, transparent) 0%, transparent 62%)',
            }}
        />
    );
}
