import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useScenePointer } from './use-scene-pointer';

const NODE_COLOR = new THREE.Color('#8f9f92');
const DUST_COLOR = new THREE.Color('#6a737c');
const LINK_COLOR = new THREE.Color('#8f9f92');

const LINK_DISTANCE = 2.9;
const REPEL_RADIUS = 2.4;
const REPEL_FORCE = 0.055;

interface SceneProps {
    nodeCount: number;
    dustCount: number;
    reduced: boolean;
    /** Com false, o laço de render para: fora da tela não há o que desenhar. */
    active: boolean;
}

/**
 * Rede de nós que se afastam do cursor e voltam às posições de origem,
 * ligados por linhas que aparecem conforme a proximidade.
 */
const Network = ({ nodeCount, reduced }: { nodeCount: number; reduced: boolean }) => {
    const pointsRef = useRef<THREE.Points>(null);
    const linesRef = useRef<THREE.LineSegments>(null);
    const { pointer, strength } = useScenePointer();
    const viewport = useThree((state) => state.viewport);

    const data = useMemo(() => {
        const base = new Float32Array(nodeCount * 3);
        const current = new Float32Array(nodeCount * 3);
        const velocity = new Float32Array(nodeCount * 3);
        const drift = new Float32Array(nodeCount * 2);

        for (let i = 0; i < nodeCount; i += 1) {
            const x = (Math.random() - 0.5) * 22;
            const y = (Math.random() - 0.5) * 13;
            const z = (Math.random() - 0.5) * 5;

            base[i * 3] = x;
            base[i * 3 + 1] = y;
            base[i * 3 + 2] = z;
            current[i * 3] = x;
            current[i * 3 + 1] = y;
            current[i * 3 + 2] = z;

            drift[i * 2] = Math.random() * Math.PI * 2;
            drift[i * 2 + 1] = 0.25 + Math.random() * 0.5;
        }

        const maxLinks = (nodeCount * (nodeCount - 1)) / 2;

        return {
            base,
            current,
            velocity,
            drift,
            linkPositions: new Float32Array(maxLinks * 6),
            linkColors: new Float32Array(maxLinks * 6),
        };
    }, [nodeCount]);

    const nodeGeometry = useMemo(() => {
        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute('position', new THREE.BufferAttribute(data.current, 3));
        return geometry;
    }, [data]);

    const linkGeometry = useMemo(() => {
        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute('position', new THREE.BufferAttribute(data.linkPositions, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(data.linkColors, 3));
        return geometry;
    }, [data]);

    useFrame((state, delta) => {
        const step = Math.min(delta, 0.05);
        const time = state.clock.elapsedTime;
        const { base, current, velocity, drift, linkPositions, linkColors } = data;

        const pointerX = (pointer.current.x * viewport.width) / 2;
        const pointerY = (pointer.current.y * viewport.height) / 2;
        const pointerStrength = strength.current;

        for (let i = 0; i < nodeCount; i += 1) {
            const ix = i * 3;

            // Deriva lenta em torno da posição de origem.
            const phase = drift[i * 2];
            const speed = drift[i * 2 + 1];
            const wanderX = reduced ? 0 : Math.sin(time * speed * 0.25 + phase) * 0.45;
            const wanderY = reduced ? 0 : Math.cos(time * speed * 0.2 + phase) * 0.35;

            const restX = base[ix] + wanderX;
            const restY = base[ix + 1] + wanderY;

            // Repulsão do cursor, com queda suave até o raio de influência.
            let pushX = 0;
            let pushY = 0;

            if (pointerStrength > 0) {
                const dx = current[ix] - pointerX;
                const dy = current[ix + 1] - pointerY;
                const distanceSq = dx * dx + dy * dy;

                if (distanceSq < REPEL_RADIUS * REPEL_RADIUS && distanceSq > 0.0001) {
                    const distance = Math.sqrt(distanceSq);
                    const falloff = (1 - distance / REPEL_RADIUS) ** 2;
                    const force = (REPEL_FORCE * falloff * pointerStrength) / distance;
                    pushX = dx * force * 60;
                    pushY = dy * force * 60;
                }
            }

            // Mola de retorno + amortecimento.
            velocity[ix] += (restX - current[ix]) * 2.2 * step + pushX * step;
            velocity[ix + 1] += (restY - current[ix + 1]) * 2.2 * step + pushY * step;
            velocity[ix] *= 0.88;
            velocity[ix + 1] *= 0.88;

            current[ix] += velocity[ix];
            current[ix + 1] += velocity[ix + 1];
            current[ix + 2] = base[ix + 2];
        }

        nodeGeometry.attributes.position.needsUpdate = true;

        // Liga pares de nós próximos; a cor escurece conforme a distância cresce.
        let cursor = 0;

        for (let i = 0; i < nodeCount; i += 1) {
            const ix = i * 3;

            for (let j = i + 1; j < nodeCount; j += 1) {
                const jx = j * 3;
                const dx = current[ix] - current[jx];
                const dy = current[ix + 1] - current[jx + 1];
                const distanceSq = dx * dx + dy * dy;

                if (distanceSq > LINK_DISTANCE * LINK_DISTANCE) {
                    continue;
                }

                const intensity = (1 - Math.sqrt(distanceSq) / LINK_DISTANCE) * 0.5;
                const p = cursor * 6;

                linkPositions[p] = current[ix];
                linkPositions[p + 1] = current[ix + 1];
                linkPositions[p + 2] = current[ix + 2];
                linkPositions[p + 3] = current[jx];
                linkPositions[p + 4] = current[jx + 1];
                linkPositions[p + 5] = current[jx + 2];

                for (let k = 0; k < 2; k += 1) {
                    linkColors[p + k * 3] = LINK_COLOR.r * intensity;
                    linkColors[p + k * 3 + 1] = LINK_COLOR.g * intensity;
                    linkColors[p + k * 3 + 2] = LINK_COLOR.b * intensity;
                }

                cursor += 1;
            }
        }

        linkGeometry.setDrawRange(0, cursor * 2);
        linkGeometry.attributes.position.needsUpdate = true;
        linkGeometry.attributes.color.needsUpdate = true;
    });

    return (
        <>
            <lineSegments ref={linesRef} geometry={linkGeometry} frustumCulled={false}>
                <lineBasicMaterial vertexColors transparent opacity={0.85} />
            </lineSegments>
            <points ref={pointsRef} geometry={nodeGeometry} frustumCulled={false}>
                <pointsMaterial size={0.075} color={NODE_COLOR} transparent opacity={0.9} sizeAttenuation />
            </points>
        </>
    );
};

/** Camada de poeira ao fundo: só profundidade e um leve paralaxe. */
const Dust = ({ count, reduced }: { count: number; reduced: boolean }) => {
    const ref = useRef<THREE.Points>(null);
    const { pointer } = useScenePointer();

    const positions = useMemo(() => {
        const array = new Float32Array(count * 3);

        for (let i = 0; i < count; i += 1) {
            array[i * 3] = (Math.random() - 0.5) * 30;
            array[i * 3 + 1] = (Math.random() - 0.5) * 18;
            array[i * 3 + 2] = -2 - Math.random() * 10;
        }

        return array;
    }, [count]);

    useFrame((state, delta) => {
        if (!ref.current) {
            return;
        }

        const step = Math.min(delta, 0.05);
        const targetX = pointer.current.x * 0.35;
        const targetY = pointer.current.y * 0.25;

        ref.current.position.x += (targetX - ref.current.position.x) * step * 2;
        ref.current.position.y += (targetY - ref.current.position.y) * step * 2;

        if (!reduced) {
            ref.current.rotation.z = state.clock.elapsedTime * 0.012;
        }
    });

    return (
        <points ref={ref} frustumCulled={false}>
            <bufferGeometry>
                <bufferAttribute attach="attributes-position" args={[positions, 3]} />
            </bufferGeometry>
            <pointsMaterial size={0.04} color={DUST_COLOR} transparent opacity={0.5} sizeAttenuation />
        </points>
    );
};

const HeroField = ({ nodeCount, dustCount, reduced, active }: SceneProps) => (
    <Canvas
        frameloop={active ? 'always' : 'never'}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        camera={{ position: [0, 0, 10], fov: 55 }}
        style={{ pointerEvents: 'none' }}
    >
        <Dust count={dustCount} reduced={reduced} />
        <Network nodeCount={nodeCount} reduced={reduced} />
    </Canvas>
);

export default HeroField;
