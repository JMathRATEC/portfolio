import { Billboard, OrbitControls, Text } from '@react-three/drei';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useMemo, useRef, useState, type ReactNode } from 'react';
import * as THREE from 'three';

const FONT_URL = '/fonts/source-sans-3-latin-500.woff';
const RADIUS = 5.1;
const BASE_COLOR = '#c8cdd2';
const ACTIVE_COLOR = '#ffffff';
const DIM_COLOR = '#5d666e';

export interface SphereLabel {
    text: string;
    group: number;
}

interface SkillsSphereProps {
    labels: SphereLabel[];
    reduced: boolean;
    /** Com false, o laço de render para: fora da tela não há o que desenhar. */
    active: boolean;
    activeGroup: number | null;
    onHover: (group: number | null) => void;
}

/**
 * Distribuição de Fibonacci: espalha os pontos pela esfera de forma uniforme,
 * sem o acúmulo nos polos que uma amostragem aleatória produziria.
 */
const fibonacciSphere = (count: number) => {
    const golden = Math.PI * (3 - Math.sqrt(5));

    return Array.from({ length: count }, (_, i) => {
        const y = 1 - (i / Math.max(count - 1, 1)) * 2;
        const radius = Math.sqrt(Math.max(1 - y * y, 0));
        const theta = golden * i;

        return new THREE.Vector3(Math.cos(theta) * radius * RADIUS, y * RADIUS, Math.sin(theta) * radius * RADIUS);
    });
};

const SkillLabel = ({
    label,
    position,
    activeGroup,
    onHover,
}: {
    label: SphereLabel;
    position: THREE.Vector3;
    activeGroup: number | null;
    onHover: (group: number | null) => void;
}) => {
    const ref = useRef<THREE.Mesh>(null);
    const [hovered, setHovered] = useState(false);
    const worldPosition = useRef(new THREE.Vector3());

    const sameGroup = activeGroup === null || activeGroup === label.group;
    const color = hovered ? ACTIVE_COLOR : sameGroup ? BASE_COLOR : DIM_COLOR;

    useFrame((state) => {
        const mesh = ref.current;
        if (!mesh) {
            return;
        }

        // Rótulos no lado oposto da esfera ficam translúcidos, dando profundidade.
        mesh.getWorldPosition(worldPosition.current);
        const depth = worldPosition.current.clone().sub(state.camera.position).length();
        const normalized = THREE.MathUtils.clamp((depth - (state.camera.position.length() - RADIUS)) / (RADIUS * 2), 0, 1);

        const target = THREE.MathUtils.lerp(1, 0.07, normalized) * (sameGroup ? 1 : 0.35);
        const material = mesh.material as THREE.Material;
        material.opacity += (target - material.opacity) * 0.15;

        const scale = hovered ? 1.35 : 1;
        mesh.scale.lerp(new THREE.Vector3(scale, scale, scale), 0.15);
    });

    return (
        <Billboard position={position}>
            <Text
                ref={ref}
                font={FONT_URL}
                fontSize={0.27}
                color={color}
                anchorX="center"
                anchorY="middle"
                material-transparent
                material-depthWrite={false}
                onPointerOver={(event) => {
                    event.stopPropagation();
                    setHovered(true);
                    onHover(label.group);
                }}
                onPointerOut={() => {
                    setHovered(false);
                    onHover(null);
                }}
            >
                {label.text}
            </Text>
        </Billboard>
    );
};

/**
 * Encolhe a nuvem quando o canvas é mais estreito que a esfera, para que
 * nenhum rótulo das laterais fique cortado em telas de celular.
 */
const FitToViewport = ({ children }: { children: ReactNode }) => {
    const viewport = useThree((state) => state.viewport);
    // Diâmetro da esfera mais uma folga para os rótulos mais largos.
    const needed = RADIUS * 2 + 3.4;
    const scale = Math.min(1, viewport.width / needed);

    return <group scale={scale}>{children}</group>;
};

const Cloud = ({ labels, activeGroup, onHover }: { labels: SphereLabel[]; activeGroup: number | null; onHover: (group: number | null) => void }) => {
    const positions = useMemo(() => fibonacciSphere(labels.length), [labels.length]);

    return (
        <>
            {labels.map((label, index) => (
                <SkillLabel key={`${label.text}-${index}`} label={label} position={positions[index]} activeGroup={activeGroup} onHover={onHover} />
            ))}
        </>
    );
};

const SkillsSphere = ({ labels, reduced, active, activeGroup, onHover }: SkillsSphereProps) => (
    <Canvas
        frameloop={active ? 'always' : 'never'}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true }}
        camera={{ position: [0, 0, 13.2], fov: 50 }}
    >
        <OrbitControls
            enableZoom={false}
            enablePan={false}
            enableDamping
            dampingFactor={0.08}
            rotateSpeed={0.5}
            autoRotate={!reduced}
            autoRotateSpeed={0.55}
        />
        <FitToViewport>
            <Cloud labels={labels} activeGroup={activeGroup} onHover={onHover} />
        </FitToViewport>
    </Canvas>
);

export default SkillsSphere;
