'use client';

import React, { Suspense, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { SpaceEnvironment } from '@/components/space/SpaceEnvironment';
import { CockpitInterior } from './CockpitInterior';
import { CockpitLighting } from './CockpitLighting';
import { PilotCamera } from './PilotCamera';
import { useSettingsStore } from '@/store/settingsStore';
import { WebGLFallback } from '@/components/shared/WebGLFallback';

export function CockpitScene() {
  const { graphicsQuality } = useSettingsStore();
  const [hasWebGLError, setHasWebGLError] = useState(false);

  // Check WebGL availability safely on mount
  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl =
        canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) {
        setHasWebGLError(true);
      }
    } catch {
      setHasWebGLError(true);
    }
  }, []);

  if (hasWebGLError) {
    return <WebGLFallback onRetry={() => setHasWebGLError(false)} />;
  }

  const dpr: [number, number] =
    graphicsQuality === 'high' ? [1, 2] : graphicsQuality === 'medium' ? [1, 1.5] : [1, 1];

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden bg-[#030712]">
      <Canvas
        camera={{ position: [0, 0, 0.2], fov: 68, near: 0.1, far: 500 }}
        dpr={dpr}
        gl={{
          antialias: graphicsQuality !== 'low',
          alpha: false,
          powerPreference: 'high-performance',
          stencil: false,
          depth: true,
        }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener('webglcontextlost', (e) => {
            e.preventDefault();
            setHasWebGLError(true);
          });
          gl.domElement.addEventListener('webglcontextrestored', () => {
            setHasWebGLError(false);
          });
        }}
      >
        <Suspense fallback={null}>
          <PilotCamera />
          <CockpitLighting />
          <SpaceEnvironment />
          <CockpitInterior />
        </Suspense>
      </Canvas>
    </div>
  );
}

export default CockpitScene;
