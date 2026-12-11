'use client';

import React from 'react';
import { useSettingsStore, CabinLighting } from '@/store/settingsStore';
import { useNavigationStore } from '@/store/navigationStore';

export function CockpitLighting() {
  const { cabinLighting, currentAlert } = useSettingsStore();
  const { warpActive, warpStage } = useNavigationStore();

  const getLightingProps = (mode: CabinLighting) => {
    switch (mode) {
      case 'combat':
        return {
          ambientColor: '#3d0a14',
          ambientIntensity: 0.7,
          consoleColor: '#FF4D67',
          pilotLightColor: '#FF7B47',
          accentIntensity: 2.2,
          rimLightColor: '#FF4D67',
        };
      case 'stealth':
        return {
          ambientColor: '#040b12',
          ambientIntensity: 0.3,
          consoleColor: '#35F2B0',
          pilotLightColor: '#35E0F2',
          accentIntensity: 0.9,
          rimLightColor: '#10b981',
        };
      case 'low':
        return {
          ambientColor: '#070a14',
          ambientIntensity: 0.4,
          consoleColor: '#35E0F2',
          pilotLightColor: '#397BFF',
          accentIntensity: 1.0,
          rimLightColor: '#35E0F2',
        };
      case 'standard':
      default:
        return {
          ambientColor: '#0a152e',
          ambientIntensity: 0.85,
          consoleColor: '#35E0F2',
          pilotLightColor: '#397BFF',
          accentIntensity: 1.6,
          rimLightColor: '#35E0F2',
        };
    }
  };

  const current = getLightingProps(cabinLighting);
  const isTunnel = warpActive && warpStage === 'tunnel';
  const hasAlert = currentAlert !== null;

  return (
    <group name="cockpit-cinematic-lighting">
      {/* 1. Ambient Cockpit Fill */}
      <ambientLight
        color={hasAlert ? '#FF4D67' : isTunnel ? '#35E0F2' : current.ambientColor}
        intensity={isTunnel ? 2.2 : hasAlert ? 1.4 : current.ambientIntensity}
      />

      {/* 2. Main Central Radar & Dashboard Emissive Glow */}
      <pointLight
        position={[0, -0.2, -1.8]}
        color={hasAlert ? '#FF4D67' : isTunnel ? '#35E0F2' : current.consoleColor}
        intensity={isTunnel ? 4.0 : current.accentIntensity}
        distance={7.5}
        decay={2}
      />

      {/* 3. Left Console (Personnel & Skills) Glow */}
      <pointLight
        position={[-2.4, -0.4, -1.9]}
        color="#397BFF"
        intensity={current.accentIntensity * 0.9}
        distance={5.5}
        decay={2}
      />

      {/* 4. Right Console (Missions Archive) Glow */}
      <pointLight
        position={[2.4, -0.4, -1.9]}
        color="#FFB547"
        intensity={current.accentIntensity * 0.9}
        distance={5.5}
        decay={2}
      />

      {/* 5. Lower-Right Comms Subspace Terminal Glow */}
      <pointLight
        position={[1.8, -0.9, -1.4]}
        color="#35F2B0"
        intensity={1.0}
        distance={4.0}
        decay={2}
      />

      {/* 6. Overhead Pilot Reading Spot Downlight */}
      <spotLight
        position={[0, 3.2, 0.2]}
        target-position={[0, -0.6, -1.8]}
        color={current.pilotLightColor}
        intensity={1.5}
        angle={0.7}
        penumbra={0.75}
        distance={8.5}
      />

      {/* 7. Canopy Strut Edge Rim Highlights */}
      <directionalLight
        position={[-12, 18, -25]}
        intensity={1.8}
        color={current.rimLightColor}
      />

      {/* 8. Distant Celestial Starlight Casting Deep Shadows */}
      <directionalLight
        position={[25, 20, -45]}
        intensity={2.2}
        color="#ffffff"
      />
    </group>
  );
}
