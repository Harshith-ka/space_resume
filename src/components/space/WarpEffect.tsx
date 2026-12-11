'use client';

import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useNavigationStore } from '@/store/navigationStore';

export function WarpEffect() {
  const lineRef = useRef<THREE.LineSegments>(null);
  const { warpActive, warpStage } = useNavigationStore();

  const lineCount = 180;

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(lineCount * 6);
    const col = new Float32Array(lineCount * 6);

    const cyan = new THREE.Color('#35E0F2');
    const blue = new THREE.Color('#397BFF');
    const white = new THREE.Color('#ffffff');

    for (let i = 0; i < lineCount; i++) {
      const radius = 2 + Math.random() * 14;
      const angle = Math.random() * Math.PI * 2;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      const zStart = -Math.random() * 80;
      const zEnd = zStart - (10 + Math.random() * 25);

      // Start vertex
      pos[i * 6] = x;
      pos[i * 6 + 1] = y;
      pos[i * 6 + 2] = zStart;

      // End vertex
      pos[i * 6 + 3] = x;
      pos[i * 6 + 4] = y;
      pos[i * 6 + 5] = zEnd;

      const c = Math.random() > 0.5 ? cyan : Math.random() > 0.5 ? blue : white;
      col[i * 6] = c.r;
      col[i * 6 + 1] = c.g;
      col[i * 6 + 2] = c.b;
      col[i * 6 + 3] = c.r * 0.2;
      col[i * 6 + 4] = c.g * 0.2;
      col[i * 6 + 5] = c.b * 0.2;
    }

    return [pos, col];
  }, [lineCount]);

  useFrame((_, delta) => {
    if (!lineRef.current) return;

    if (warpActive) {
      const speed = warpStage === 'tunnel' ? 220 : 60;
      lineRef.current.position.z += speed * delta;
      if (lineRef.current.position.z > 80) {
        lineRef.current.position.z = 0;
      }
      lineRef.current.rotation.z += delta * 1.5;
    } else {
      lineRef.current.position.z = 0;
    }
  });

  if (!warpActive) return null;

  return (
    <lineSegments ref={lineRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <lineBasicMaterial
        vertexColors
        transparent
        opacity={warpStage === 'tunnel' ? 0.9 : 0.4}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </lineSegments>
  );
}
