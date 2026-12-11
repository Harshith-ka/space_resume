'use client';

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useNavigationStore } from '@/store/navigationStore';

export function FlightHUD() {
  const hudRef = useRef<THREE.Group>(null);
  const { velocity, currentDestination } = useNavigationStore();

  useFrame((state) => {
    if (!hudRef.current) return;
    // Follow camera pointer with gentle lag for holographic parallax
    const px = state.pointer.x * 0.08;
    const py = state.pointer.y * 0.05;
    hudRef.current.position.x = px;
    hudRef.current.position.y = 0.4 + py;
    hudRef.current.rotation.z = -px * 0.15;
  });

  const cyanMat = new THREE.LineBasicMaterial({
    color: '#35E0F2',
    transparent: true,
    opacity: 0.75,
    blending: THREE.AdditiveBlending,
  });

  const amberMat = new THREE.LineBasicMaterial({
    color: '#FFB547',
    transparent: true,
    opacity: 0.65,
    blending: THREE.AdditiveBlending,
  });

  return (
    <group ref={hudRef} name="flight-hud-projection" position={[0, 0.4, -2.8]}>
      {/* 1. Central Flight Crosshair Reticle */}
      <group position={[0, 0, 0]}>
        {/* Reticle Ring */}
        <mesh>
          <ringGeometry args={[0.07, 0.085, 32]} />
          <meshBasicMaterial
            color="#35E0F2"
            transparent
            opacity={0.8}
            side={THREE.DoubleSide}
          />
        </mesh>
        {/* Center dot */}
        <mesh>
          <circleGeometry args={[0.015, 16]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
        {/* Horizontal Wing Pointers */}
        <mesh position={[-0.18, 0, 0]}>
          <planeGeometry args={[0.12, 0.008]} />
          <meshBasicMaterial color="#35E0F2" />
        </mesh>
        <mesh position={[0.18, 0, 0]}>
          <planeGeometry args={[0.12, 0.008]} />
          <meshBasicMaterial color="#35E0F2" />
        </mesh>
      </group>

      {/* 2. Artificial Horizon Ladder Lines */}
      {[-0.25, 0.25].map((y, i) => (
        <group key={i} position={[0, y, 0]}>
          <mesh position={[-0.28, 0, 0]}>
            <planeGeometry args={[0.2, 0.006]} />
            <meshBasicMaterial color="#35E0F2" transparent opacity={0.5} />
          </mesh>
          <mesh position={[0.28, 0, 0]}>
            <planeGeometry args={[0.2, 0.006]} />
            <meshBasicMaterial color="#35E0F2" transparent opacity={0.5} />
          </mesh>
        </group>
      ))}

      {/* 3. Target Acquisition Box */}
      <group position={[0.65, 0.35, 0]}>
        <mesh>
          <ringGeometry args={[0.09, 0.1, 4]} />
          <meshBasicMaterial
            color="#35F2B0"
            transparent
            opacity={0.7}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>

      {/* 4. Top Heading Tape Bar */}
      <group position={[0, 0.75, 0]}>
        <mesh>
          <planeGeometry args={[1.2, 0.008]} />
          <meshBasicMaterial color="#35E0F2" transparent opacity={0.6} />
        </mesh>
        {[-0.5, -0.25, 0, 0.25, 0.5].map((x, i) => (
          <mesh key={i} position={[x, -0.02, 0]}>
            <planeGeometry args={[0.006, 0.03]} />
            <meshBasicMaterial color="#35E0F2" transparent opacity={0.6} />
          </mesh>
        ))}
      </group>
    </group>
  );
}
