'use client';

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function FlightControls() {
  const stickRef = useRef<THREE.Group>(null);
  const throttleRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    // Stick subtly mirrors mouse movement
    if (stickRef.current) {
      stickRef.current.rotation.z = -state.pointer.x * 0.15;
      stickRef.current.rotation.x = -state.pointer.y * 0.12;
    }
  });

  const darkMetal = new THREE.MeshStandardMaterial({
    color: '#0f172a',
    metalness: 0.9,
    roughness: 0.25,
  });

  const gripMat = new THREE.MeshStandardMaterial({
    color: '#1e293b',
    metalness: 0.5,
    roughness: 0.6,
  });

  const accentCyan = new THREE.MeshBasicMaterial({
    color: '#35E0F2',
  });

  const accentRed = new THREE.MeshBasicMaterial({
    color: '#FF4D67',
  });

  return (
    <group name="pilot-flight-controls" position={[0, -1.2, -0.9]}>
      {/* 1. Right Flight Control Joystick (Center/Right mounted) */}
      <group ref={stickRef} position={[0.45, 0, 0]}>
        {/* Gimbal Base Boot */}
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.12, 0.16, 0.12, 16]} />
          <primitive object={darkMetal} attach="material" />
        </mesh>

        {/* Articulated Shaft */}
        <mesh position={[0, 0.2, 0]}>
          <cylinderGeometry args={[0.03, 0.035, 0.32, 12]} />
          <primitive object={darkMetal} attach="material" />
        </mesh>

        {/* Ergonomic Flight Grip */}
        <mesh position={[0, 0.42, -0.02]} rotation={[-0.15, 0, 0]}>
          <boxGeometry args={[0.08, 0.22, 0.09]} />
          <primitive object={gripMat} attach="material" />
        </mesh>

        {/* Top Hat Switch & Weapon Trigger */}
        <mesh position={[0, 0.54, 0.01]}>
          <sphereGeometry args={[0.035, 12, 12]} />
          <primitive object={accentCyan} attach="material" />
        </mesh>
        <mesh position={[0, 0.44, 0.04]}>
          <boxGeometry args={[0.025, 0.06, 0.03]} />
          <primitive object={accentRed} attach="material" />
        </mesh>
      </group>

      {/* 2. Left Throttle Quadrant Lever */}
      <group ref={throttleRef} position={[-0.55, 0, 0]}>
        {/* Throttle Housing */}
        <mesh position={[0, 0.05, 0]}>
          <boxGeometry args={[0.18, 0.12, 0.32]} />
          <primitive object={darkMetal} attach="material" />
        </mesh>

        {/* Dual Throttle Handles */}
        <mesh position={[-0.04, 0.18, -0.04]} rotation={[0.2, 0, 0]}>
          <boxGeometry args={[0.045, 0.18, 0.07]} />
          <primitive object={gripMat} attach="material" />
        </mesh>
        <mesh position={[0.04, 0.18, -0.02]} rotation={[0.15, 0, 0]}>
          <boxGeometry args={[0.045, 0.18, 0.07]} />
          <primitive object={gripMat} attach="material" />
        </mesh>

        {/* Throttle Illuminated Detent Track */}
        <mesh position={[0, 0.11, 0]}>
          <planeGeometry args={[0.12, 0.22]} />
          <meshBasicMaterial color="#35E0F2" wireframe />
        </mesh>
      </group>

      {/* 3. Lower Footwell Rudder Pedals */}
      <group position={[0, -0.4, -0.6]} rotation={[-0.3, 0, 0]}>
        {/* Left Pedal */}
        <mesh position={[-0.3, 0, 0]}>
          <boxGeometry args={[0.16, 0.26, 0.04]} />
          <primitive object={darkMetal} attach="material" />
        </mesh>
        {/* Right Pedal */}
        <mesh position={[0.3, 0, 0]}>
          <boxGeometry args={[0.16, 0.26, 0.04]} />
          <primitive object={darkMetal} attach="material" />
        </mesh>
      </group>
    </group>
  );
}
