'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { useCockpitStore } from '@/store/cockpitStore';
import { BootSequence } from '@/components/interface/BootSequence';
import { SystemStatus } from '@/components/interface/SystemStatus';
import { NavigationMenu } from '@/components/interface/NavigationMenu';
import { CommandTerminal } from '@/components/interface/CommandTerminal';
import { RecruiterMode } from '@/components/interface/RecruiterMode';
import { HolographicPanel } from '@/components/interface/HolographicPanel';

// Systems
import { PersonnelProfile } from '@/components/systems/PersonnelProfile';
import { RadarSystem } from '@/components/systems/RadarSystem';
import { MissionArchive } from '@/components/systems/MissionArchive';
import { FlightHistory } from '@/components/systems/FlightHistory';
import { Communications } from '@/components/systems/Communications';
import { NavigationSystem } from '@/components/systems/NavigationSystem';
import { Diagnostics } from '@/components/systems/Diagnostics';

// Central resume data for semantic SEO markup
import { resumeData } from '@/data/resume';

// Dynamically import Three.js Cockpit with SSR disabled
const CockpitScene = dynamic(
  () => import('@/components/cockpit/CockpitScene'),
  {
    ssr: false,
    loading: () => (
      <div className="absolute inset-0 flex items-center justify-center bg-[#030712] text-xs font-mono text-[#35E0F2]">
        INITIALIZING 3D COCKPIT RUNTIME...
      </div>
    ),
  }
);

export default function HomePage() {
  const {
    bootState,
    recruiterMode,
    activeModal,
    setActiveModal,
  } = useCockpitStore();

  // If user selected Recruiter Mode, display clean 2D accessible portfolio
  if (recruiterMode) {
    return <RecruiterMode />;
  }

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#030712] text-[#E8F4FF] select-none">
      {/* Cinematic Boot & Loading Screen */}
      {bootState !== 'ready' && <BootSequence />}

      {/* 3D Cockpit Scene */}
      <CockpitScene />

      {/* Top HUD Telemetry & Overhead Controls */}
      <SystemStatus />

      {/* Bottom Fast Navigation Dock */}
      <NavigationMenu />

      {/* Onboard CLI Terminal */}
      <CommandTerminal />

      {/* ======================================================== */}
      {/* HOLOGRAPHIC HUD MODAL WINDOWS                            */}
      {/* ======================================================== */}

      {/* 1. Personnel Dossier (About Me & Philosophy) */}
      <HolographicPanel
        title="Personnel File // Commander"
        subtitle="Full Stack Architect & Creative Engineer Dossier"
        badge="PERS // 01"
        isOpen={activeModal === 'about'}
        onClose={() => setActiveModal(null)}
        accentColor="#397BFF"
      >
        <PersonnelProfile />
      </HolographicPanel>

      {/* 2. Holographic Radar Skills System */}
      <HolographicPanel
        title="Subsystem Sensor // Holographic Radar"
        subtitle="Omnidirectional Technical Competency Matrix"
        badge="RADAR // 02"
        isOpen={activeModal === 'skills'}
        onClose={() => setActiveModal(null)}
        accentColor="#35E0F2"
        maxWidth="max-w-5xl"
      >
        <RadarSystem />
      </HolographicPanel>

      {/* 3. Interstellar Mission Archive (Projects) */}
      <HolographicPanel
        title="Interstellar Mission Archive"
        subtitle="Catalogued Production Engineering Expeditions"
        badge="ARCH // 03"
        isOpen={activeModal === 'missions' || activeModal === 'missionDetail'}
        onClose={() => setActiveModal(null)}
        accentColor="#FFB547"
        maxWidth="max-w-5xl"
      >
        <MissionArchive />
      </HolographicPanel>

      {/* 4. Flight History Timeline (Experience) */}
      <HolographicPanel
        title="Flight History & Career Milestones"
        subtitle="Chronological Stardate Flight Log & Achievements"
        badge="LOG // 04"
        isOpen={activeModal === 'history'}
        onClose={() => setActiveModal(null)}
        accentColor="#35F2B0"
        maxWidth="max-w-5xl"
      >
        <FlightHistory />
      </HolographicPanel>

      {/* 5. Subspace Communications Terminal (Contact) */}
      <HolographicPanel
        title="Subspace Transceiver // Communications"
        subtitle="Direct Secure Transmission Channel"
        badge="COMM // 05"
        isOpen={activeModal === 'comms'}
        onClose={() => setActiveModal(null)}
        accentColor="#35E0F2"
        maxWidth="max-w-4xl"
      >
        <Communications />
      </HolographicPanel>

      {/* 6. Star Map Planetary Navigation */}
      <HolographicPanel
        title="Star Map Navigation & Waypoints"
        subtitle="Sol Planetary Waypoints & Jump Vectors"
        badge="NAV // 06"
        isOpen={activeModal === 'starmap'}
        onClose={() => setActiveModal(null)}
        accentColor="#F2D635"
        maxWidth="max-w-4xl"
      >
        <NavigationSystem />
      </HolographicPanel>

      {/* 7. Shipboard Diagnostics & Telemetry */}
      <HolographicPanel
        title="Diagnostics Console // Systems Monitor"
        subtitle="Real-Time Reactor & Deflector Shield Verification"
        badge="DIAG // 07"
        isOpen={activeModal === 'diagnostics'}
        onClose={() => setActiveModal(null)}
        accentColor="#FF4D67"
        maxWidth="max-w-4xl"
      >
        <Diagnostics />
      </HolographicPanel>

      {/* ======================================================== */}
      {/* ACCESSIBLE SEMANTIC RESUME FOR SEARCH ENGINES & SCREEN READERS */}
      {/* ======================================================== */}
      <div className="sr-only" aria-hidden="false">
        <header>
          <h1>{resumeData.profile.name} - {resumeData.profile.rank}</h1>
          <p>{resumeData.profile.summary}</p>
        </header>

        <section>
          <h2>Technical Skills</h2>
          <ul>
            {resumeData.skills.map((skill) => (
              <li key={skill.id}>
                <strong>{skill.name}</strong> ({skill.category}): {skill.description}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2>Key Projects & Missions</h2>
          <ul>
            {resumeData.missions.map((m) => (
              <li key={m.id}>
                <h3>{m.name}</h3>
                <p>{m.description}</p>
                <p>Technologies: {m.technologies.join(', ')}</p>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2>Experience & Career History</h2>
          <ul>
            {resumeData.flightHistory.map((item) => (
              <li key={item.id}>
                <h3>{item.role} at {item.organization}</h3>
                <p>{item.stardate} - {item.location}</p>
                <p>{item.missionOverview}</p>
              </li>
            ))}
          </ul>
        </section>

        <footer>
          <p>Contact: {resumeData.profile.contact.email}</p>
          <p>GitHub: {resumeData.profile.contact.github}</p>
          <p>LinkedIn: {resumeData.profile.contact.linkedin}</p>
        </footer>
      </div>
    </div>
  );
}
