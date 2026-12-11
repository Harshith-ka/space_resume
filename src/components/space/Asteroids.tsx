'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useNavigationStore } from '@/store/navigationStore';

interface AsteroidData {
  pos: [number, number, number];
  rotSpeed: [number, number, number];
  scale: [number, number, number];
}

export function Asteroids({ count = 22 }: { count?: number }) {
  const groupRef = useRef<THREE.Group>(null);
  const { warpActive, warpStage } = useNavigationStore();

  const asteroids = useMemo<AsteroidData[]>(() => {
    const list: AsteroidData[] = [];
    for (let i = 0; i < count; i++) {
      // Scatter in forward viewing cone
      const x = (Math.random() - 0.5) * 60;
      const y = -10 + (Math.random() - 0.3) * 35;
      const z = -25 - Math.random() * 70;

      const s = 0.5 + Math.random() * 2.2;
      list.push({
        pos: [x, y, z],
        rotSpeed: [
          (Math.random() - 0.5) * 0.4,
          (Math.random() - 0.5) * 0.4,
          (Math.random() - 0.5) * 0.4,
        ],
        scale: [s * (0.8 + Math.random() * 0.4), s, s * (0.8 + Math.random() * 0.4)],
      });
    }
    return list;
  }, [count]);

  const rockMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#475569',
        roughness: 0.85,
        metalness: 0.25,
        flatShading: true,
      }),
    []
  );

  useFrame((_, delta) => {
    if (!groupRef.current) return;

    if (warpActive) {
      const speed = warpStage === 'tunnel' ? 80 : 30;
      groupRef.current.position.z += speed * delta;
      if (groupRef.current.position.z > 80) {
        groupRef.current.position.z = -40;
      }
    } else {
      groupRef.current.position.z = 0;
      groupRef.current.children.forEach((child, idx) => {
        const item = asteroids[idx];
        if (item) {
          child.rotation.x += item.rotSpeed[0] * delta;
          child.rotation.y += item.rotSpeed[1] * delta;
          child.rotation.z += item.rotSpeed[2] * delta;
        }
      });
    }
  });

  return (
    <group ref={groupRef} name="asteroid-field">
      {asteroids.map((ast, i) => (
        <mesh
          key={i}
          position={ast.pos}
          scale={ast.scale}
          material={rockMaterial}
        >
          <dodecahedronGeometry args={[1, 1]} />
        </mesh>
      ))}
    </group>
  );
}
