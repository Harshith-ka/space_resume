'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useNavigationStore } from '@/store/navigationStore';

export function Starfield({ count = 3000 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null);
  const { warpActive, warpStage } = useNavigationStore();

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    const palette = [
      new THREE.Color('#ffffff'),
      new THREE.Color('#35E0F2'),
      new THREE.Color('#397BFF'),
      new THREE.Color('#FFB547'),
      new THREE.Color('#E8F4FF'),
    ];

    for (let i = 0; i < count; i++) {
      // Spread stars across deep spherical shell
      const r = 80 + Math.random() * 250;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);

      const color = palette[Math.floor(Math.random() * palette.length)];
      col[i * 3] = color.r;
      col[i * 3 + 1] = color.g;
      col[i * 3 + 2] = color.b;
    }

    return [pos, col];
  }, [count]);

  useFrame((_, delta) => {
    if (!pointsRef.current) return;

    if (warpActive) {
      // Warp speed streak simulation
      const speed = warpStage === 'tunnel' ? 24 : 8;
      pointsRef.current.position.z += speed * delta * 50;
      if (pointsRef.current.position.z > 200) {
        pointsRef.current.position.z = -200;
      }
    } else {
      // Gentle cosmic drift
      pointsRef.current.rotation.y += delta * 0.015;
      pointsRef.current.rotation.x += delta * 0.005;
      pointsRef.current.position.z = 0;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={1.4}
        vertexColors
        transparent
        opacity={0.85}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}
