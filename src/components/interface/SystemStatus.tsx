'use client';

import React from 'react';
import { useSettingsStore, CabinLighting, GraphicsQuality } from '@/store/settingsStore';
import { useNavigationStore } from '@/store/navigationStore';
import { useCockpitStore } from '@/store/cockpitStore';
import { resumeData } from '@/data/resume';
import { soundFx } from '@/lib/sound';
import {
  Volume2,
  VolumeX,
  Sun,
  Shield,
  Activity,
  Terminal,
  FileText,
  UserCheck,
  Compass,
  Cpu,
} from 'lucide-react';

export function SystemStatus() {
  const {
    soundEnabled,
    setSoundEnabled,
    cabinLighting,
    setCabinLighting,
    graphicsQuality,
    setGraphicsQuality,
    telemetry,
  } = useSettingsStore();

  const { currentDestination, velocity } = useNavigationStore();
  const { toggleTerminal, toggleRecruiterMode, setActiveModal, resetToCockpit } =
    useCockpitStore();

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    if (next) soundFx.playClick();
  };

  const handleToggleLighting = () => {
    const modes: CabinLighting[] = ['standard', 'combat', 'stealth', 'low'];
    const currentIdx = modes.indexOf(cabinLighting);
    const next = modes[(currentIdx + 1) % modes.length];
    setCabinLighting(next);
    soundFx.playClick();
  };

  const handleToggleQuality = () => {
    const tiers: GraphicsQuality[] = ['high', 'medium', 'low'];
    const currentIdx = tiers.indexOf(graphicsQuality);
    const next = tiers[(currentIdx + 1) % tiers.length];
    setGraphicsQuality(next);
    soundFx.playClick();
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-30 px-3 sm:px-6 py-2.5 bg-[#050b18]/85 backdrop-blur-md border-b border-[#1e293b] flex items-center justify-between select-none">
      {/* Ship Branding & Telemetry */}
      <div className="flex items-center gap-3 sm:gap-6">
        <button
          onClick={() => {
            resetToCockpit();
            soundFx.playClick();
          }}
          className="flex items-center gap-2 group text-left"
          title="Return to Cockpit Bridge"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-[#35E0F2] group-hover:bg-[#35F2B0] shadow-[0_0_10px_#35E0F2] animate-pulse" />
          <div>
            <div className="text-xs font-bold font-['Rajdhani'] uppercase tracking-wider text-[#E8F4FF] group-hover:text-[#35E0F2]">
              COMMANDER OS
            </div>
            <div className="text-[10px] font-mono text-[#8EA8C1]">
              NEXUS HORIZON IX
            </div>
          </div>
        </button>

        {/* Live HUD Velocity & Target */}
        <div className="hidden md:flex items-center gap-4 text-[11px] font-mono border-l border-[#1e293b] pl-4">
          <div>
            <span className="text-[#8EA8C1]">TARGET:</span>{' '}
            <span className="text-[#35E0F2] font-semibold uppercase">
              {currentDestination} ORBIT
            </span>
          </div>
          <div>
            <span className="text-[#8EA8C1]">SPEED:</span>{' '}
            <span className="text-[#FFB547] font-semibold">
              {velocity.toLocaleString()} KM/S
            </span>
          </div>
          <div>
            <span className="text-[#8EA8C1]">POWER:</span>{' '}
            <span className="text-[#35F2B0] font-semibold">
              {telemetry.powerOutput}%
            </span>
          </div>
        </div>
      </div>

      {/* Control Actions & Toggles */}
      <div className="flex items-center gap-1.5 sm:gap-2">
        {/* Recruiter Mode Button */}
        <button
          onClick={() => {
            toggleRecruiterMode(true);
            soundFx.playClick();
          }}
          className="px-2.5 py-1.5 rounded-lg bg-[#35E0F2]/10 border border-[#35E0F2]/40 text-[#35E0F2] hover:bg-[#35E0F2] hover:text-[#030712] transition-colors text-[11px] font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-[0_0_10px_rgba(53,224,242,0.2)]"
          title="Switch to clean 2D recruiter portfolio view"
        >
          <UserCheck className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">RECRUITER MODE</span>
        </button>

        {/* Command Terminal Trigger */}
        <button
          onClick={() => {
            toggleTerminal(true);
            soundFx.playClick();
          }}
          className="p-1.5 sm:px-2.5 sm:py-1.5 rounded-lg border border-[#1e293b] bg-[#091124] text-[#8EA8C1] hover:text-[#35E0F2] hover:border-[#35E0F2]/50 transition-colors text-xs font-mono flex items-center gap-1.5"
          title="Open Command Terminal [Key: `]"
        >
          <Terminal className="w-4 h-4 text-[#35E0F2]" />
          <span className="hidden lg:inline text-[11px]">TERMINAL</span>
        </button>

        {/* Diagnostics Modal Button */}
        <button
          onClick={() => {
            setActiveModal('diagnostics');
            soundFx.playClick();
          }}
          className="p-1.5 sm:px-2.5 sm:py-1.5 rounded-lg border border-[#1e293b] bg-[#091124] text-[#8EA8C1] hover:text-[#35F2B0] hover:border-[#35F2B0]/50 transition-colors text-xs font-mono flex items-center gap-1.5"
          title="Shipboard Diagnostics & Systems Check"
        >
          <Activity className="w-4 h-4 text-[#35F2B0]" />
          <span className="hidden lg:inline text-[11px]">DIAGNOSTICS</span>
        </button>

        {/* Cabin Lighting Toggle */}
        <button
          onClick={handleToggleLighting}
          className="p-1.5 rounded-lg border border-[#1e293b] bg-[#091124] text-[#8EA8C1] hover:text-[#FFB547] transition-colors"
          title={`Cabin Lighting: ${cabinLighting.toUpperCase()}`}
        >
          <Sun className="w-4 h-4" />
        </button>

        {/* Quality Selector */}
        <button
          onClick={handleToggleQuality}
          className="px-2 py-1 rounded-lg border border-[#1e293b] bg-[#091124] text-[11px] font-mono text-[#8EA8C1] hover:text-[#35E0F2] transition-colors"
          title={`Graphics Quality: ${graphicsQuality.toUpperCase()}`}
        >
          <Cpu className="w-3.5 h-3.5 inline mr-1" />
          <span className="uppercase">{graphicsQuality[0]}</span>
        </button>

        {/* Audio Toggle */}
        <button
          onClick={handleToggleSound}
          className={`p-1.5 rounded-lg border transition-colors ${
            soundEnabled
              ? 'border-[#35F2B0]/40 text-[#35F2B0] bg-[#35F2B0]/10'
              : 'border-[#1e293b] text-[#8EA8C1] bg-[#091124]'
          }`}
          title={soundEnabled ? 'Audio Online (Click to Mute)' : 'Audio Muted (Click to Enable)'}
        >
          {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
        </button>

        {/* Resume PDF Download */}
        <a
          href={resumeData.profile.contact.resumePdfUrl}
          target="_blank"
          rel="noreferrer"
          onClick={() => soundFx.playClick()}
          className="p-1.5 sm:px-2.5 sm:py-1.5 rounded-lg bg-[#35E0F2]/10 border border-[#35E0F2]/30 text-[#35E0F2] hover:bg-[#35E0F2]/20 transition-colors text-xs font-mono flex items-center gap-1.5"
          title="Download Resume (PDF)"
        >
          <FileText className="w-4 h-4" />
          <span className="hidden sm:inline text-[11px]">RESUME</span>
        </a>
      </div>
    </header>
  );
}
