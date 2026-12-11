'use client';

import React, { useRef, useEffect, useState, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useNavigationStore, Destination } from '@/store/navigationStore';

interface DestinationPlanetStyle {
  tintColor: string;
  atmosphereColor: string;
  scale: number;
  hasRings?: boolean;
}

const DESTINATION_STYLES: Record<Destination, DestinationPlanetStyle> = {
  Earth: {
    tintColor: '#ffffff',
    atmosphereColor: '#35E0F2',
    scale: 24,
  },
  Mercury: {
    tintColor: '#94a3b8',
    atmosphereColor: '#35E0F2',
    scale: 18,
  },
  Mars: {
    tintColor: '#f97316',
    atmosphereColor: '#ea580c',
    scale: 21,
  },
  Jupiter: {
    tintColor: '#fbbf24',
    atmosphereColor: '#FFB547',
    scale: 36,
  },
  Saturn: {
    tintColor: '#fde047',
    atmosphereColor: '#F2D635',
    scale: 30,
    hasRings: true,
  },
  Neptune: {
    tintColor: '#60a5fa',
    atmosphereColor: '#35F2B0',
    scale: 26,
  },
};

export function Planet() {
  const groupRef = useRef<THREE.Group>(null);
  const videoMeshRef = useRef<THREE.Mesh>(null);
  const glowMeshRef = useRef<THREE.Mesh>(null);
  const ringsRef = useRef<THREE.Mesh>(null);

  const { currentDestination, warpActive } = useNavigationStore();
  const currentStyle = DESTINATION_STYLES[currentDestination] || DESTINATION_STYLES.Earth;

  const [videoTexture, setVideoTexture] = useState<THREE.VideoTexture | null>(null);

  // Initialize and play video texture
  useEffect(() => {
    let videoEl: HTMLVideoElement | null = null;
    let texture: THREE.VideoTexture | null = null;

    try {
      videoEl = document.createElement('video');
      videoEl.src = '/videos/planet_earth.mp4';
      videoEl.loop = true;
      videoEl.muted = true;
      videoEl.playsInline = true;
      videoEl.crossOrigin = 'anonymous';

      // Start video playback
      const playPromise = videoEl.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Auto-play was prevented, will start on next user interaction
          const handleInteraction = () => {
            videoEl?.play().catch(() => {});
            window.removeEventListener('click', handleInteraction);
          };
          window.addEventListener('click', handleInteraction);
        });
      }

      texture = new THREE.VideoTexture(videoEl);
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.minFilter = THREE.LinearFilter;
      texture.magFilter = THREE.LinearFilter;
      texture.generateMipmaps = false;

      setVideoTexture(texture);
    } catch {
      // Fallback if video creation fails
    }

    return () => {
      if (videoEl) {
        videoEl.pause();
        videoEl.src = '';
        videoEl.remove();
      }
      if (texture) {
        texture.dispose();
      }
    };
  }, []);

  useFrame((_, delta) => {
    if (groupRef.current) {
      // Gentle cosmic float
      groupRef.current.position.y = 7 + Math.sin(Date.now() * 0.0004) * 0.6;
    }

    if (ringsRef.current) {
      ringsRef.current.rotation.z += delta * 0.01;
    }

    if (videoMeshRef.current) {
      // Face camera slightly
      videoMeshRef.current.rotation.y = Math.sin(Date.now() * 0.0002) * 0.1;
    }
  });

  // Custom shader material for the planet video billboard
  // Black background in video is made transparent, leaving the crisp glowing planet!
  const videoShaderMaterial = useMemo(() => {
    if (!videoTexture) return null;

    return new THREE.ShaderMaterial({
      uniforms: {
        uTexture: { value: videoTexture },
        uTint: { value: new THREE.Color(currentStyle.tintColor) },
        uAtmosphereColor: { value: new THREE.Color(currentStyle.atmosphereColor) },
        uWarpOpacity: { value: 1.0 },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform sampler2D uTexture;
        uniform vec3 uTint;
        uniform vec3 uAtmosphereColor;
        uniform float uWarpOpacity;
        varying vec2 vUv;

        void main() {
          vec4 texColor = texture2D(uTexture, vUv);
          
          // Distance from center of square/billboard
          vec2 centered = vUv - vec2(0.5);
          float dist = length(centered);
          
          // Circular mask
          if (dist > 0.495) {
            discard;
          }

          // Key out dark black background
          float luminance = dot(texColor.rgb, vec3(0.299, 0.587, 0.114));
          float alpha = smoothstep(0.04, 0.15, luminance);

          // Atmospheric rim glow
          float rimFactor = smoothstep(0.35, 0.49, dist);
          vec3 tintedColor = texColor.rgb * uTint + uAtmosphereColor * rimFactor * 0.6;

          gl_FragColor = vec4(tintedColor, alpha * uWarpOpacity);
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
  }, [videoTexture, currentStyle]);

  // Update uniforms when destination or warp changes
  useEffect(() => {
    if (videoShaderMaterial) {
      videoShaderMaterial.uniforms.uTint.value.set(currentStyle.tintColor);
      videoShaderMaterial.uniforms.uAtmosphereColor.value.set(currentStyle.atmosphereColor);
      videoShaderMaterial.uniforms.uWarpOpacity.value = warpActive ? 0.7 : 1.0;
    }
  }, [currentStyle, warpActive, videoShaderMaterial]);

  return (
    <group ref={groupRef} position={[28, 7, -95]}>
      {/* 1. Real Video Planet View */}
      {videoShaderMaterial ? (
        <mesh
          ref={videoMeshRef}
          material={videoShaderMaterial}
          scale={[currentStyle.scale, currentStyle.scale, 1]}
        >
          <planeGeometry args={[1, 1, 32, 32]} />
        </mesh>
      ) : (
        /* Fallback Sphere if video hasn't initialized */
        <mesh>
          <sphereGeometry args={[currentStyle.scale * 0.45, 32, 32]} />
          <meshStandardMaterial
            color={currentStyle.atmosphereColor}
            roughness={0.7}
          />
        </mesh>
      )}

      {/* 2. Outer Atmospheric Glow Halo Shell */}
      <mesh ref={glowMeshRef} scale={currentStyle.scale * 0.54}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial
          color={currentStyle.atmosphereColor}
          transparent
          opacity={warpActive ? 0.6 : 0.25}
          blending={THREE.AdditiveBlending}
          side={THREE.BackSide}
          depthWrite={false}
        />
      </mesh>

      {/* 3. Saturnian Planetary Rings if applicable */}
      {currentStyle.hasRings && (
        <group rotation={[-Math.PI / 3, 0.22, 0]}>
          <mesh ref={ringsRef}>
            <ringGeometry
              args={[
                currentStyle.scale * 0.58,
                currentStyle.scale * 0.95,
                64,
              ]}
            />
            <meshStandardMaterial
              color="#e0c57b"
              side={THREE.DoubleSide}
              transparent
              opacity={0.7}
              roughness={0.6}
            />
          </mesh>
        </group>
      )}
    </group>
  );
}
