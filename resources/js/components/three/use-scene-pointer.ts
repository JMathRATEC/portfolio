import { useThree } from '@react-three/fiber';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Acompanha o cursor pela janela inteira e converte para coordenadas
 * normalizadas (-1..1) relativas ao canvas. Fazer isso no window — e não nos
 * eventos do próprio canvas — permite deixar a tela 3D com `pointer-events:
 * none`, de modo que os textos e botões por cima continuem clicáveis.
 */
export const useScenePointer = () => {
    const gl = useThree((state) => state.gl);
    const pointer = useRef(new THREE.Vector2(0, 0));
    const strength = useRef(0);

    useEffect(() => {
        const element = gl.domElement;

        const handleMove = (event: PointerEvent) => {
            const rect = element.getBoundingClientRect();
            if (rect.width === 0 || rect.height === 0) {
                return;
            }

            pointer.current.set(((event.clientX - rect.left) / rect.width) * 2 - 1, -(((event.clientY - rect.top) / rect.height) * 2 - 1));

            const inside = event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom;

            strength.current = inside ? 1 : 0;
        };

        const handleLeave = () => {
            strength.current = 0;
        };

        window.addEventListener('pointermove', handleMove, { passive: true });
        window.addEventListener('pointerleave', handleLeave);
        window.addEventListener('blur', handleLeave);

        return () => {
            window.removeEventListener('pointermove', handleMove);
            window.removeEventListener('pointerleave', handleLeave);
            window.removeEventListener('blur', handleLeave);
        };
    }, [gl]);

    return { pointer, strength };
};
