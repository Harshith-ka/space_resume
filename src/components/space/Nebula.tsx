'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function Nebula() {
  const groupRef = useRef<THREE.Group>(null);

  // Generate multi-cloud celestial nebula dust clusters
  const clouds = useMemo(() => {
    const list = [
      { pos: [-35, 18, -120], color: '#397BFF', size: 45, opacity: 0.18 },
      { pos: [40, -12, -140], color: '#35E0F2', size: 55, opacity: 0.14 },
      { pos: [10, 30, -150], color: '#8b5cf6', size: 60, opacity: 0.12 },
      { pos: [-20, -25, -110], color: '#ec4899', size: 38, opacity: 0.10 },
      { pos: [55, 20, -160], color: '#FFB547', size: 40, opacity: 0.12 },
    ];
    return list;
  }, []);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.003;
  });

  return (
    <group ref={groupRef} name="nebula-clusters">
      {clouds.map((cloud, idx) => (
        <mesh key={idx} position={cloud.pos as [number, number, number]}>
          <sphereGeometry args={[cloud.size, 16, 16]} />
          <meshBasicMaterial
            color={cloud.color}
            transparent
            opacity={cloud.opacity}
            blending={THREE.AdditiveBlending}
            side={THREE.BackSide}
            depthWrite={false}
          />
        </mesh>
      ))}

      {/* Distant Sol Star / Sun Corona */}
      <group position={[-60, 35, -180]}>
        {/* Core star */}
        <mesh>
          <sphereGeometry args={[7, 32, 32]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
        {/* Inner corona */}
        <mesh scale={1.4}>
          <sphereGeometry args={[7, 24, 24]} />
          <meshBasicMaterial
            color="#35E0F2"
            transparent
            opacity={0.65}
            blending={THREE.AdditiveBlending}
            side={THREE.BackSide}
          />
        </mesh>
        {/* Outer corona flare */}
        <mesh scale={2.8}>
          <sphereGeometry args={[7, 16, 16]} />
          <meshBasicMaterial
            color="#397BFF"
            transparent
            opacity={0.25}
            blending={THREE.AdditiveBlending}
            side={THREE.BackSide}
          />
        </mesh>
      </group>
    </group>
  );
}
