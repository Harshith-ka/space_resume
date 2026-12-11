'use client';

import React, { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useCockpitStore, ConsoleView } from '@/store/cockpitStore';
import { useNavigationStore } from '@/store/navigationStore';
import { useSettingsStore } from '@/store/settingsStore';

interface CameraPose {
  pos: [number, number, number];
  lookAt: [number, number, number];
}

const CONSOLE_POSES: Record<ConsoleView, CameraPose> = {
  cockpit: {
    pos: [0, 0, 0.2],
    lookAt: [0, 0, -4],
  },
  center: {
    pos: [0, -0.25, -0.9],
    lookAt: [0, -0.7, -2.6],
  },
  left: {
    pos: [-0.9, -0.15, -0.7],
    lookAt: [-2.2, -0.5, -2.2],
  },
  right: {
    pos: [0.9, -0.15, -0.7],
    lookAt: [2.2, -0.5, -2.2],
  },
  overhead: {
    pos: [0, 0.35, -0.1],
    lookAt: [0, 1.7, -1.8],
  },
  comms: {
    pos: [0.75, -0.3, -0.7],
    lookAt: [1.8, -0.8, -2.1],
  },
  radar: {
    pos: [0, -0.25, -0.9],
    lookAt: [0, -0.7, -2.6],
  },
  starmap: {
    pos: [0, 0.1, -0.4],
    lookAt: [0, 0.4, -4.5],
  },
};

export function PilotCamera() {
  const { camera } = useThree();
  const { activeConsole, activeModal } = useCockpitStore();
  const { warpActive, warpStage } = useNavigationStore();
  const { reducedMotion } = useSettingsStore();

  const currentLookAt = useRef(new THREE.Vector3(0, 0, -4));
  const pointerPos = useRef({ x: 0, y: 0 });

  React.useEffect(() => {
    const handlePointerMove = (e: MouseEvent) => {
      if (reducedMotion) return;
      pointerPos.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerPos.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener('mousemove', handlePointerMove);
    return () => window.removeEventListener('mousemove', handlePointerMove);
  }, [reducedMotion]);

  useFrame((_, delta) => {
    // If a modal is open, we can stay in console view or gentle drift
    const effectiveConsole = activeModal
      ? activeConsole === 'cockpit'
        ? 'center'
        : activeConsole
      : activeConsole;

    const targetPose = CONSOLE_POSES[effectiveConsole] || CONSOLE_POSES.cockpit;

    // Mouse parallax offsets (gentle first-person head sway)
    const px = reducedMotion ? 0 : pointerPos.current.x * 0.12;
    const py = reducedMotion ? 0 : -pointerPos.current.y * 0.08;

    // Warp camera jitter
    let warpJitterX = 0;
    let warpJitterY = 0;
    if (warpActive && !reducedMotion) {
      const mult = warpStage === 'tunnel' ? 0.04 : 0.015;
      warpJitterX = (Math.random() - 0.5) * mult;
      warpJitterY = (Math.random() - 0.5) * mult;
    }

    const targetX = targetPose.pos[0] + px + warpJitterX;
    const targetY = targetPose.pos[1] + py + warpJitterY;
    const targetZ = targetPose.pos[2];

    const targetLookX = targetPose.lookAt[0] + px * 0.5;
    const targetLookY = targetPose.lookAt[1] + py * 0.5;
    const targetLookZ = targetPose.lookAt[2];

    // Smooth lerp camera position
    const lerpFactor = Math.min(1, delta * 3.5);
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, lerpFactor);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, lerpFactor);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, lerpFactor);

    // Smooth lerp lookAt target
    currentLookAt.current.x = THREE.MathUtils.lerp(
      currentLookAt.current.x,
      targetLookX,
      lerpFactor
    );
    currentLookAt.current.y = THREE.MathUtils.lerp(
      currentLookAt.current.y,
      targetLookY,
      lerpFactor
    );
    currentLookAt.current.z = THREE.MathUtils.lerp(
      currentLookAt.current.z,
      targetLookZ,
      lerpFactor
    );

    camera.lookAt(currentLookAt.current);
  });

  return null;
}
