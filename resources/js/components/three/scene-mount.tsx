import { Component, Suspense, useEffect, useRef, useState, type ReactNode } from 'react';

/**
 * Se o WebGL falhar (driver sem suporte, contexto perdido, GPU bloqueada), a
 * cena some em silêncio em vez de derrubar a página inteira.
 */
class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
    state = { failed: false };

    static getDerivedStateFromError() {
        return { failed: true };
    }

    render() {
        return this.state.failed ? null : this.props.children;
    }
}

interface SceneMountProps {
    /** Recebe `active`: false quando a cena sai da tela ou a aba perde o foco. */
    children: (active: boolean) => ReactNode;
    className?: string;
    /** Margem de antecipação para começar a carregar antes de entrar na tela. */
    rootMargin?: string;
    'aria-label'?: string;
}

/**
 * Monta a cena só quando ela se aproxima da viewport — para que o bundle do
 * Three.js nunca entre no caminho do primeiro render — e avisa quando ela sai
 * de vista, para que o laço de render possa parar em vez de gastar bateria.
 */
const SceneMount = ({ children, className, rootMargin = '300px', 'aria-label': ariaLabel }: SceneMountProps) => {
    const ref = useRef<HTMLDivElement>(null);
    const [mounted, setMounted] = useState(false);
    const [onScreen, setOnScreen] = useState(false);
    const [tabVisible, setTabVisible] = useState(true);

    useEffect(() => {
        const element = ref.current;

        if (!element) {
            return;
        }

        if (typeof IntersectionObserver === 'undefined') {
            setMounted(true);
            setOnScreen(true);
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries.some((entry) => entry.isIntersecting);
                setOnScreen(visible);

                if (visible) {
                    setMounted(true);
                }
            },
            { rootMargin },
        );

        observer.observe(element);

        return () => observer.disconnect();
    }, [rootMargin]);

    useEffect(() => {
        const handle = () => setTabVisible(document.visibilityState === 'visible');

        handle();
        document.addEventListener('visibilitychange', handle);

        return () => document.removeEventListener('visibilitychange', handle);
    }, []);

    return (
        <div ref={ref} className={className} aria-label={ariaLabel} role={ariaLabel ? 'img' : undefined}>
            {mounted ? (
                <SceneBoundary>
                    <Suspense fallback={null}>{children(onScreen && tabVisible)}</Suspense>
                </SceneBoundary>
            ) : null}
        </div>
    );
};

export default SceneMount;
