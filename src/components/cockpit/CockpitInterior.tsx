'use client';

import React, { useRef, useState, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useCockpitStore } from '@/store/cockpitStore';
import { useNavigationStore } from '@/store/navigationStore';
import { useSettingsStore } from '@/store/settingsStore';
import { soundFx } from '@/lib/sound';
import { ShipProw } from './ShipProw';
import { FlightHUD } from './FlightHUD';
import { FlightControls } from './FlightControls';

export function CockpitInterior() {
  const { setActiveConsole, setActiveModal } = useCockpitStore();
  const { currentDestination, velocity } = useNavigationStore();
  const { telemetry } = useSettingsStore();

  const [hoveredConsole, setHoveredConsole] = useState<string | null>(null);

  const radarDiscRef = useRef<THREE.Mesh>(null);
  const radarHoloRing1 = useRef<THREE.Mesh>(null);
  const radarHoloRing2 = useRef<THREE.Mesh>(null);
  const radarConeRef = useRef<THREE.Mesh>(null);
  const pulseBlipRef = useRef<THREE.Mesh>(null);

  // Animate 3D holographic radar
  useFrame((_, delta) => {
    if (radarDiscRef.current) {
      radarDiscRef.current.rotation.z += delta * 1.8;
    }
    if (radarHoloRing1.current) {
      radarHoloRing1.current.rotation.x += delta * 0.8;
      radarHoloRing1.current.rotation.y += delta * 1.2;
    }
    if (radarHoloRing2.current) {
      radarHoloRing2.current.rotation.y -= delta * 1.1;
      radarHoloRing2.current.rotation.z += delta * 0.9;
    }
    if (radarConeRef.current) {
      radarConeRef.current.rotation.y += delta * 2.2;
    }
    if (pulseBlipRef.current) {
      pulseBlipRef.current.scale.setScalar(
        1.0 + Math.sin(Date.now() * 0.008) * 0.35
      );
    }
  });

  const handleConsoleClick = (
    consoleName: 'left' | 'center' | 'right' | 'overhead' | 'comms'
  ) => {
    soundFx.playClick();
    setActiveConsole(consoleName);
    if (consoleName === 'left') setActiveModal('about');
    else if (consoleName === 'center') setActiveModal('skills');
    else if (consoleName === 'right') setActiveModal('missions');
    else if (consoleName === 'overhead') setActiveModal('diagnostics');
    else if (consoleName === 'comms') setActiveModal('comms');
  };

  // High-Grade Aerospace PBR Materials
  const materials = useMemo(() => {
    const titaniumDark = new THREE.MeshStandardMaterial({
      color: '#0b1120',
      metalness: 0.92,
      roughness: 0.28,
    });

    const industrialAlloy = new THREE.MeshStandardMaterial({
      color: '#151e33',
      metalness: 0.85,
      roughness: 0.38,
    });

    const bulkheadMat = new THREE.MeshStandardMaterial({
      color: '#080d19',
      metalness: 0.8,
      roughness: 0.45,
    });

    const canopyGlass = new THREE.MeshPhysicalMaterial({
      color: '#35E0F2',
      transparent: true,
      opacity: 0.06,
      roughness: 0.08,
      metalness: 0.15,
      transmission: 0.92,
      thickness: 0.6,
      specularIntensity: 1.0,
    });

    const hazardStripeMat = new THREE.MeshBasicMaterial({
      color: '#FFB547',
    });

    const conduitBlue = new THREE.MeshBasicMaterial({
      color: '#397BFF',
    });

    return {
      titaniumDark,
      industrialAlloy,
      bulkheadMat,
      canopyGlass,
      hazardStripeMat,
      conduitBlue,
    };
  }, []);

  return (
    <group name="cockpit-super-structure">
      {/* ======================================================== */}
      {/* 0. EXTERIOR SHIP PROW & FLIGHT HUD                       */}
      {/* ======================================================== */}
      <ShipProw />
      <FlightHUD />
      <FlightControls />

      {/* ======================================================== */}
      {/* 1. AEROSPACE CANOPY ARCH & FACETED WINDOW STRUTS         */}
      {/* ======================================================== */}
      <group name="canopy-geometry">
        {/* Forward Main Center Glass Pane */}
        <mesh position={[0, 1.1, -3.2]} rotation={[0.24, 0, 0]}>
          <planeGeometry args={[7.2, 3.8]} />
          <primitive object={materials.canopyGlass} attach="material" />
        </mesh>

        {/* Left Side Glass Panel */}
        <mesh position={[-3.6, 1.1, -2.4]} rotation={[0.2, 0.75, -0.15]}>
          <planeGeometry args={[3.2, 3.8]} />
          <primitive object={materials.canopyGlass} attach="material" />
        </mesh>

        {/* Right Side Glass Panel */}
        <mesh position={[3.6, 1.1, -2.4]} rotation={[0.2, -0.75, 0.15]}>
          <planeGeometry args={[3.2, 3.8]} />
          <primitive object={materials.canopyGlass} attach="material" />
        </mesh>

        {/* Overhead Skylight Glass Pane */}
        <mesh position={[0, 3.1, -1.4]} rotation={[1.15, 0, 0]}>
          <planeGeometry args={[4.8, 2.6]} />
          <primitive object={materials.canopyGlass} attach="material" />
        </mesh>

        {/* Heavy Canopy Strut Frame: Center Spine */}
        <mesh position={[0, 1.15, -3.15]} rotation={[0.24, 0, 0]}>
          <boxGeometry args={[0.2, 4.0, 0.28]} />
          <primitive object={materials.titaniumDark} attach="material" />
        </mesh>

        {/* Heavy Canopy Strut Frame: Left A-Pillar */}
        <mesh position={[-2.8, 1.15, -2.95]} rotation={[0.24, 0, -0.32]}>
          <boxGeometry args={[0.22, 4.2, 0.28]} />
          <primitive object={materials.titaniumDark} attach="material" />
        </mesh>

        {/* Heavy Canopy Strut Frame: Right A-Pillar */}
        <mesh position={[2.8, 1.15, -2.95]} rotation={[0.24, 0, 0.32]}>
          <boxGeometry args={[0.22, 4.2, 0.28]} />
          <primitive object={materials.titaniumDark} attach="material" />
        </mesh>

        {/* Horizontal Canopy Cross-Brace Arch */}
        <mesh position={[0, 2.9, -2.6]} rotation={[0, 0, 0]}>
          <boxGeometry args={[8.0, 0.24, 0.32]} />
          <primitive object={materials.industrialAlloy} attach="material" />
        </mesh>
      </group>

      {/* ======================================================== */}
      {/* 2. LATERAL BULKHEADS & CABIN FLOOR DECKING               */}
      {/* ======================================================== */}
      <group name="cabin-bulkheads">
        {/* Left Peripheral Armor Bulkhead Wall */}
        <mesh position={[-4.5, 0.2, -1.0]} rotation={[0, Math.PI / 2, 0]}>
          <boxGeometry args={[5.5, 4.2, 0.4]} />
          <primitive object={materials.bulkheadMat} attach="material" />
        </mesh>

        {/* Right Peripheral Armor Bulkhead Wall */}
        <mesh position={[4.5, 0.2, -1.0]} rotation={[0, -Math.PI / 2, 0]}>
          <boxGeometry args={[5.5, 4.2, 0.4]} />
          <primitive object={materials.bulkheadMat} attach="material" />
        </mesh>

        {/* Lower Cockpit Floor Deck */}
        <mesh position={[0, -1.8, -1.5]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[9.0, 5.5]} />
          <primitive object={materials.industrialAlloy} attach="material" />
        </mesh>

        {/* Safety Hazard Warning Stripes on Floor Edges */}
        {[-3.2, 3.2].map((x, i) => (
          <mesh
            key={i}
            position={[x, -1.78, -1.5]}
            rotation={[-Math.PI / 2, 0, 0]}
          >
            <planeGeometry args={[0.25, 4.8]} />
            <primitive object={materials.hazardStripeMat} attach="material" />
          </mesh>
        ))}

        {/* Exposed Overhead Cable Conduit Tubes */}
        <group position={[-2.2, 2.7, -1.5]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.04, 0.04, 4.5, 12]} />
            <primitive object={materials.conduitBlue} attach="material" />
          </mesh>
        </group>
        <group position={[2.2, 2.7, -1.5]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.04, 0.04, 4.5, 12]} />
            <primitive object={materials.conduitBlue} attach="material" />
          </mesh>
        </group>
      </group>

      {/* ======================================================== */}
      {/* 3. CENTRAL PILOT COMMAND DESK & 3D HOLOGRAPHIC RADAR     */}
      {/* ======================================================== */}
      <group
        name="center-navigation-console"
        position={[0, -0.92, -2.15]}
        rotation={[-0.48, 0, 0]}
        onClick={() => handleConsoleClick('center')}
        onPointerOver={() => {
          setHoveredConsole('center');
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHoveredConsole(null);
          document.body.style.cursor = 'auto';
        }}
      >
        {/* Main Dashboard Slab with Chamfered Front Bezel */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[3.4, 1.6, 0.32]} />
          <primitive object={materials.industrialAlloy} attach="material" />
        </mesh>

        {/* Dashboard Top Rim Lip */}
        <mesh position={[0, 0.81, 0.02]}>
          <boxGeometry args={[3.45, 0.06, 0.36]} />
          <primitive object={materials.titaniumDark} attach="material" />
        </mesh>

        {/* Central Cylindrical Radar Projector Wells */}
        <mesh position={[0, 0.16, 0.2]}>
          <cylinderGeometry args={[0.6, 0.72, 0.14, 32]} />
          <primitive object={materials.titaniumDark} attach="material" />
        </mesh>

        {/* Radar Ring Emitter Rim */}
        <mesh position={[0, 0.24, 0.21]}>
          <ringGeometry args={[0.54, 0.62, 32]} />
          <meshBasicMaterial
            color={hoveredConsole === 'center' ? '#35F2B0' : '#35E0F2'}
          />
        </mesh>

        {/* Base Radar Grid Disc */}
        <mesh ref={radarDiscRef} position={[0, 0.25, 0.22]}>
          <ringGeometry args={[0.08, 0.52, 32]} />
          <meshBasicMaterial
            color="#35E0F2"
            transparent
            opacity={0.7}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* 3D Floating Volumetric Radar Hologram */}
        <group position={[0, 0.24, 0.45]}>
          {/* Gyroscopic Inclination Ring 1 */}
          <mesh ref={radarHoloRing1}>
            <torusGeometry args={[0.42, 0.012, 16, 32]} />
            <meshBasicMaterial
              color="#35E0F2"
              transparent
              opacity={0.65}
              blending={THREE.AdditiveBlending}
            />
          </mesh>

          {/* Gyroscopic Inclination Ring 2 */}
          <mesh ref={radarHoloRing2}>
            <torusGeometry args={[0.34, 0.01, 16, 32]} />
            <meshBasicMaterial
              color="#397BFF"
              transparent
              opacity={0.65}
              blending={THREE.AdditiveBlending}
            />
          </mesh>

          {/* Rotating Holographic Scan Sweep Wedge */}
          <mesh
            ref={radarConeRef}
            rotation={[Math.PI / 2, 0, 0]}
            position={[0, 0, -0.05]}
          >
            <coneGeometry args={[0.45, 0.28, 16, 1, true]} />
            <meshBasicMaterial
              color="#35E0F2"
              transparent
              opacity={hoveredConsole === 'center' ? 0.45 : 0.22}
              wireframe
              side={THREE.DoubleSide}
              blending={THREE.AdditiveBlending}
            />
          </mesh>

          {/* Center Target Blip Sphere */}
          <mesh ref={pulseBlipRef} position={[0.18, 0.12, 0.05]}>
            <sphereGeometry args={[0.035, 12, 12]} />
            <meshBasicMaterial color="#35F2B0" />
          </mesh>
        </group>

        {/* Central Flight Navigation Telemetry Screen Screen Glass */}
        <mesh position={[0, -0.45, 0.18]}>
          <planeGeometry args={[2.0, 0.38]} />
          <meshBasicMaterial
            color={hoveredConsole === 'center' ? '#0d2238' : '#071221'}
          />
        </mesh>

        {/* Wireframe Telemetry Map Overlay on Screen */}
        <mesh position={[0, -0.45, 0.19]}>
          <planeGeometry args={[1.9, 0.34]} />
          <meshBasicMaterial
            color="#35E0F2"
            wireframe
            transparent
            opacity={0.4}
          />
        </mesh>

        {/* Master Caution & Warning Annunciator (CWS) Matrix */}
        <group position={[-1.2, 0.25, 0.18]}>
          {[-0.15, 0, 0.15].map((y, row) =>
            [-0.15, 0, 0.15].map((x, col) => (
              <mesh key={`${row}-${col}`} position={[x, y, 0]}>
                <boxGeometry args={[0.12, 0.1, 0.03]} />
                <meshBasicMaterial
                  color={
                    row === 0 && col === 0
                      ? '#35F2B0' // ENG OK
                      : row === 1 && col === 1
                      ? '#FFB547' // SHLD WARN
                      : row === 0 && col === 2
                      ? '#35E0F2' // NAV OK
                      : '#1e293b'
                  }
                />
              </mesh>
            ))
          )}
        </group>

        {/* Tactile Toggle Switches & Circuit Breaker Knobs */}
        <group position={[1.2, 0.25, 0.18]}>
          {[-0.18, 0, 0.18].map((y, row) =>
            [-0.15, 0, 0.15].map((x, col) => (
              <mesh key={`sw-${row}-${col}`} position={[x, y, 0.04]}>
                <cylinderGeometry args={[0.02, 0.02, 0.06, 8]} />
                <primitive object={materials.titaniumDark} attach="material" />
              </mesh>
            ))
          )}
        </group>
      </group>

      {/* ======================================================== */}
      {/* 4. LEFT WING CONSOLE: PERSONNEL FILE & SKILLS MATRIX     */}
      {/* ======================================================== */}
      <group
        name="left-personnel-console"
        position={[-2.5, -0.85, -2.0]}
        rotation={[-0.42, 0.62, 0.12]}
        onClick={() => handleConsoleClick('left')}
        onPointerOver={() => {
          setHoveredConsole('left');
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHoveredConsole(null);
          document.body.style.cursor = 'auto';
        }}
      >
        {/* Angled Console Base Housing */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[2.4, 1.5, 0.3]} />
          <primitive object={materials.industrialAlloy} attach="material" />
        </mesh>

        {/* Monitor Screen Bezel */}
        <mesh position={[0, 0.12, 0.16]}>
          <planeGeometry args={[2.0, 1.0]} />
          <meshBasicMaterial
            color={hoveredConsole === 'left' ? '#1e3a8a' : '#0f172a'}
          />
        </mesh>

        {/* Holographic Wireframe Avatar Silhouette */}
        <mesh position={[-0.55, 0.12, 0.18]}>
          <circleGeometry args={[0.3, 24]} />
          <meshBasicMaterial
            color="#397BFF"
            wireframe
            transparent
            opacity={hoveredConsole === 'left' ? 0.9 : 0.55}
          />
        </mesh>

        {/* Telemetry Data Bars on Screen */}
        {[0.3, 0.15, 0.0, -0.15].map((y, idx) => (
          <mesh key={idx} position={[0.35, y, 0.18]}>
            <planeGeometry args={[0.9, 0.06]} />
            <meshBasicMaterial
              color={idx === 0 ? '#35E0F2' : '#397BFF'}
              transparent
              opacity={0.8}
            />
          </mesh>
        ))}

        {/* Keyboard Pad & Tactile Input Array */}
        <mesh position={[0, -0.5, 0.16]} rotation={[0.1, 0, 0]}>
          <planeGeometry args={[1.9, 0.32]} />
          <meshBasicMaterial color="#070c18" />
        </mesh>

        {/* Status Indicator LEDs */}
        <mesh position={[-0.8, -0.5, 0.18]}>
          <sphereGeometry args={[0.04, 10, 10]} />
          <meshBasicMaterial color="#35F2B0" />
        </mesh>
        <mesh position={[-0.6, -0.5, 0.18]}>
          <sphereGeometry args={[0.04, 10, 10]} />
          <meshBasicMaterial color="#35E0F2" />
        </mesh>
      </group>

      {/* ======================================================== */}
      {/* 5. RIGHT WING CONSOLE: INTERSTELLAR MISSION ARCHIVE      */}
      {/* ======================================================== */}
      <group
        name="right-mission-console"
        position={[2.5, -0.85, -2.0]}
        rotation={[-0.42, -0.62, -0.12]}
        onClick={() => handleConsoleClick('right')}
        onPointerOver={() => {
          setHoveredConsole('right');
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHoveredConsole(null);
          document.body.style.cursor = 'auto';
        }}
      >
        {/* Angled Console Base Housing */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[2.4, 1.5, 0.3]} />
          <primitive object={materials.industrialAlloy} attach="material" />
        </mesh>

        {/* Mission Monitor Screen */}
        <mesh position={[0, 0.12, 0.16]}>
          <planeGeometry args={[2.0, 1.0]} />
          <meshBasicMaterial
            color={hoveredConsole === 'right' ? '#451a03' : '#1c1917'}
          />
        </mesh>

        {/* Rotating 3D Mission Target Wireframe */}
        <mesh position={[-0.5, 0.12, 0.18]} rotation={[0.4, 0.8, 0]}>
          <octahedronGeometry args={[0.28, 0]} />
          <meshBasicMaterial
            color="#FFB547"
            wireframe
            transparent
            opacity={hoveredConsole === 'right' ? 0.9 : 0.6}
          />
        </mesh>

        {/* Mission Telemetry Data Rows */}
        {[0.3, 0.15, 0.0, -0.15].map((y, idx) => (
          <mesh key={idx} position={[0.35, y, 0.18]}>
            <planeGeometry args={[0.9, 0.06]} />
            <meshBasicMaterial
              color={idx === 1 ? '#FF4D67' : '#FFB547'}
              transparent
              opacity={0.8}
            />
          </mesh>
        ))}

        {/* Rotary Selector Dials */}
        <group position={[0.6, -0.5, 0.18]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.07, 0.07, 0.05, 16]} />
            <primitive object={materials.titaniumDark} attach="material" />
          </mesh>
        </group>
        <group position={[0.2, -0.5, 0.18]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.07, 0.07, 0.05, 16]} />
            <primitive object={materials.titaniumDark} attach="material" />
          </mesh>
        </group>
      </group>

      {/* ======================================================== */}
      {/* 6. OVERHEAD CEILING CONSOLE & DIAGNOSTICS SWITCHBOARD    */}
      {/* ======================================================== */}
      <group
        name="overhead-switchboard"
        position={[0, 2.35, -1.8]}
        rotation={[0.55, 0, 0]}
        onClick={() => handleConsoleClick('overhead')}
        onPointerOver={() => {
          setHoveredConsole('overhead');
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHoveredConsole(null);
          document.body.style.cursor = 'auto';
        }}
      >
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[3.0, 0.85, 0.32]} />
          <primitive object={materials.industrialAlloy} attach="material" />
        </mesh>

        {/* Overhead Diagnostics Display Screen */}
        <mesh position={[0, 0, 0.17]}>
          <planeGeometry args={[2.6, 0.55]} />
          <meshBasicMaterial
            color={hoveredConsole === 'overhead' ? '#042f2e' : '#021e1d'}
          />
        </mesh>

        {/* Overhead Status LED Matrices */}
        {[-1.0, -0.6, -0.2, 0.2, 0.6, 1.0].map((x, i) => (
          <mesh key={i} position={[x, 0.12, 0.18]}>
            <boxGeometry args={[0.18, 0.06, 0.02]} />
            <meshBasicMaterial
              color={
                i % 3 === 0 ? '#35F2B0' : i % 2 === 0 ? '#35E0F2' : '#FFB547'
              }
            />
          </mesh>
        ))}

        {/* Heavy Mechanical Toggle Switches with Switch Guards */}
        {[-0.9, -0.5, -0.1, 0.3, 0.7].map((x, i) => (
          <group key={i} position={[x, -0.16, 0.18]}>
            {/* Red Guard Arch */}
            <mesh position={[0, 0, 0.03]}>
              <boxGeometry args={[0.06, 0.1, 0.04]} />
              <meshBasicMaterial color="#FF4D67" />
            </mesh>
            {/* Toggle Lever */}
            <mesh position={[0, -0.02, 0.06]} rotation={[0.3, 0, 0]}>
              <cylinderGeometry args={[0.015, 0.015, 0.08, 8]} />
              <meshStandardMaterial color="#ffffff" metalness={0.9} />
            </mesh>
          </group>
        ))}
      </group>

      {/* ======================================================== */}
      {/* 7. LOWER-RIGHT COMMS SUBSPACE TERMINAL                   */}
      {/* ======================================================== */}
      <group
        name="comms-subspace-console"
        position={[1.9, -1.2, -1.5]}
        rotation={[-0.52, -0.72, 0]}
        onClick={() => handleConsoleClick('comms')}
        onPointerOver={() => {
          setHoveredConsole('comms');
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHoveredConsole(null);
          document.body.style.cursor = 'auto';
        }}
      >
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[1.3, 0.95, 0.22]} />
          <primitive object={materials.industrialAlloy} attach="material" />
        </mesh>

        {/* Comms Monitor Screen */}
        <mesh position={[0, 0.06, 0.13]}>
          <planeGeometry args={[1.1, 0.65]} />
          <meshBasicMaterial
            color={hoveredConsole === 'comms' ? '#042f2e' : '#021e1d'}
          />
        </mesh>

        {/* Animated Oscilloscope Audio Waveform Graphic */}
        <mesh position={[0, 0.06, 0.14]}>
          <planeGeometry args={[1.0, 0.45]} />
          <meshBasicMaterial
            color="#35F2B0"
            wireframe
            transparent
            opacity={hoveredConsole === 'comms' ? 0.9 : 0.6}
          />
        </mesh>

        {/* Subspace Signal Beacon LED */}
        <mesh position={[-0.45, -0.32, 0.13]}>
          <sphereGeometry args={[0.035, 10, 10]} />
          <meshBasicMaterial color="#35F2B0" />
        </mesh>
        <mesh position={[-0.25, -0.32, 0.13]}>
          <sphereGeometry args={[0.035, 10, 10]} />
          <meshBasicMaterial color="#35E0F2" />
        </mesh>
      </group>
    </group>
  );
}
