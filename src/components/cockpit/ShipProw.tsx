'use client';

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useNavigationStore } from '@/store/navigationStore';

export function ShipProw() {
  const prowRef = useRef<THREE.Group>(null);
  const beaconRef = useRef<THREE.PointLight>(null);
  const { warpActive } = useNavigationStore();

  useFrame((_, delta) => {
    // Nav beacon pulse
    if (beaconRef.current) {
      beaconRef.current.intensity = 1.0 + Math.sin(Date.now() * 0.005) * 0.8;
    }
  });

  const hullMat = new THREE.MeshStandardMaterial({
    color: '#0e172a',
    metalness: 0.85,
    roughness: 0.28,
  });

  const armorPlateMat = new THREE.MeshStandardMaterial({
    color: '#1e293b',
    metalness: 0.9,
    roughness: 0.35,
  });

  const thrusterGlowMat = new THREE.MeshBasicMaterial({
    color: '#35E0F2',
  });

  return (
    <group ref={prowRef} name="exterior-ship-prow" position={[0, -1.4, -6.5]}>
      {/* 1. Main Forward Nose Fuselage */}
      <mesh position={[0, 0, -3.5]} rotation={[0.08, 0, 0]}>
        <boxGeometry args={[2.2, 0.7, 7.5]} />
        <primitive object={hullMat} attach="material" />
      </mesh>

      {/* 2. Tapered Nose Tip Wedge */}
      <mesh position={[0, -0.05, -7.5]} rotation={[0.08, 0, 0]}>
        <coneGeometry args={[1.1, 2.4, 4]} />
        <primitive object={armorPlateMat} attach="material" />
      </mesh>

      {/* 3. Left Wing / Armor Strake */}
      <mesh position={[-1.7, -0.1, -2.5]} rotation={[0.05, -0.15, -0.1]}>
        <boxGeometry args={[1.4, 0.25, 5.0]} />
        <primitive object={armorPlateMat} attach="material" />
      </mesh>

      {/* 4. Right Wing / Armor Strake */}
      <mesh position={[1.7, -0.1, -2.5]} rotation={[0.05, 0.15, 0.1]}>
        <boxGeometry args={[1.4, 0.25, 5.0]} />
        <primitive object={armorPlateMat} attach="material" />
      </mesh>

      {/* 5. Center Spine / Sensor Ridge */}
      <mesh position={[0, 0.42, -3.0]} rotation={[0.08, 0, 0]}>
        <boxGeometry args={[0.35, 0.3, 6.0]} />
        <primitive object={armorPlateMat} attach="material" />
      </mesh>

      {/* 6. Forward Sensor Mast Antenna */}
      <mesh position={[0, 0.75, -6.8]}>
        <cylinderGeometry args={[0.03, 0.05, 1.2, 8]} />
        <primitive object={armorPlateMat} attach="material" />
      </mesh>

      {/* Navigation Beacon Light on Mast Tip */}
      <mesh position={[0, 1.35, -6.8]}>
        <sphereGeometry args={[0.08, 12, 12]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      <pointLight
        ref={beaconRef}
        position={[0, 1.4, -6.8]}
        color="#35E0F2"
        intensity={1.2}
        distance={12}
      />

      {/* Port Navigation Light (Red on Left) */}
      <mesh position={[-2.4, -0.1, -1.0]}>
        <sphereGeometry args={[0.06, 8, 8]} />
        <meshBasicMaterial color="#FF4D67" />
      </mesh>
      <pointLight
        position={[-2.4, -0.1, -1.0]}
        color="#FF4D67"
        intensity={0.8}
        distance={4}
      />

      {/* Starboard Navigation Light (Green on Right) */}
      <mesh position={[2.4, -0.1, -1.0]}>
        <sphereGeometry args={[0.06, 8, 8]} />
        <meshBasicMaterial color="#35F2B0" />
      </mesh>
      <pointLight
        position={[2.4, -0.1, -1.0]}
        color="#35F2B0"
        intensity={0.8}
        distance={4}
      />

      {/* Forward RCS Maneuvering Thruster Emitters */}
      <group position={[-1.0, 0.1, -4.5]}>
        <mesh rotation={[0, 0, Math.PI / 4]}>
          <cylinderGeometry args={[0.08, 0.12, 0.15, 8]} />
          <primitive object={armorPlateMat} attach="material" />
        </mesh>
        <mesh position={[0, 0.08, 0]}>
          <sphereGeometry args={[0.05, 8, 8]} />
          <primitive object={thrusterGlowMat} attach="material" />
        </mesh>
      </group>

      <group position={[1.0, 0.1, -4.5]}>
        <mesh rotation={[0, 0, -Math.PI / 4]}>
          <cylinderGeometry args={[0.08, 0.12, 0.15, 8]} />
          <primitive object={armorPlateMat} attach="material" />
        </mesh>
        <mesh position={[0, 0.08, 0]}>
          <sphereGeometry args={[0.05, 8, 8]} />
          <primitive object={thrusterGlowMat} attach="material" />
        </mesh>
      </group>
    </group>
  );
}
