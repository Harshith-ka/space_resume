'use client';

import React, { useState, useEffect } from 'react';
import { useCockpitStore } from '@/store/cockpitStore';
import { useSettingsStore } from '@/store/settingsStore';
import { soundFx } from '@/lib/sound';
import { Volume2, VolumeX, FastForward, Play, Shield, Terminal } from 'lucide-react';

const BOOT_STAGES = [
  { progress: 20, message: 'Establishing navigation systems & quantum core...' },
  { progress: 45, message: 'Calibrating cockpit instrumentation & radar sweep...' },
  { progress: 70, message: 'Synchronizing interstellar mission archives...' },
  { progress: 90, message: 'Preparing holographic displays & telemetry stream...' },
  { progress: 100, message: 'FLIGHT SYSTEMS ONLINE // ALL NODES NOMINAL' },
];

export function BootSequence() {
  const { bootState, setBootState, setBootProgress, bootProgress, bootMessage, skipBoot } =
    useCockpitStore();
  const { soundEnabled, setSoundEnabled } = useSettingsStore();
  const [readyForTakeoff, setReadyForTakeoff] = useState(false);

  useEffect(() => {
    if (bootState === 'ready') return;

    let currentStageIdx = 0;

    const interval = setInterval(() => {
      if (currentStageIdx < BOOT_STAGES.length) {
        const stage = BOOT_STAGES[currentStageIdx];
        setBootProgress(stage.progress, stage.message);
        currentStageIdx++;
        if (stage.progress === 100) {
          clearInterval(interval);
          setReadyForTakeoff(true);
          soundFx.playRadarPing();
        }
      }
    }, 700);

    return () => clearInterval(interval);
  }, [bootState, setBootProgress]);

  const handleInitiate = (enableSound: boolean) => {
    setSoundEnabled(enableSound);
    if (enableSound) {
      soundFx.playBoot();
    }
    setBootState('ready');
  };

  const handleSkip = () => {
    skipBoot();
  };

  if (bootState === 'ready') return null;

  return (
    <div
      role="region"
      aria-label="Commander OS Boot Sequence"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center p-6 bg-[#030712] text-[#E8F4FF] select-none overflow-hidden"
    >
      {/* Background stars & grid */}
      <div className="absolute inset-0 cockpit-grid opacity-30 pointer-events-none" />
      <div className="scanlines absolute inset-0 pointer-events-none opacity-30" />

      {/* Top telemetry status */}
      <div className="absolute top-6 left-6 right-6 flex items-center justify-between text-xs font-mono text-[#8EA8C1]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#35E0F2] animate-ping" />
          <span>FIRMWARE: COMMANDER OS v4.2.0-STABLE</span>
        </div>
        <button
          onClick={handleSkip}
          className="px-3 py-1.5 rounded-lg border border-[#35E0F2]/30 text-xs text-[#35E0F2] hover:bg-[#35E0F2]/10 transition-colors flex items-center gap-1.5"
        >
          <FastForward className="w-3.5 h-3.5" />
          SKIP INTRO
        </button>
      </div>

      {/* Center Console Display */}
      <div className="relative z-10 w-full max-w-xl text-center space-y-6">
        <div className="space-y-2">
          <div className="inline-block px-3 py-1 rounded-full bg-[#35E0F2]/10 border border-[#35E0F2]/30 text-xs font-mono text-[#35E0F2] tracking-widest uppercase">
            NEXUS HORIZON IX // STARSHIP OS
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-wider text-[#E8F4FF] font-['Rajdhani'] uppercase glow-cyan">
            COMMANDER OS
          </h1>
          <p className="text-sm font-mono text-[#35E0F2] tracking-widest uppercase">
            EXPLORE THE UNIVERSE OF MY WORK
          </p>
        </div>

        {/* Progress Bar */}
        <div className="space-y-3 p-6 rounded-2xl border border-[#1e293b] bg-[#070e1e]/90 backdrop-blur-md">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-[#8EA8C1] flex items-center gap-2">
              <Terminal className="w-3.5 h-3.5 text-[#35E0F2]" />
              {bootMessage}
            </span>
            <span className="text-[#35E0F2] font-bold">{bootProgress}%</span>
          </div>

          <div className="w-full h-2.5 rounded-full bg-[#0a1226] border border-[#1e293b] overflow-hidden p-0.5">
            <div
              className="h-full bg-gradient-to-r from-[#397BFF] via-[#35E0F2] to-[#35F2B0] rounded-full transition-all duration-500 shadow-[0_0_15px_#35E0F2]"
              style={{ width: `${bootProgress}%` }}
            />
          </div>

          {/* Telemetry Checkpoints */}
          <div className="grid grid-cols-4 gap-1 pt-2 text-[10px] font-mono text-[#8EA8C1]">
            <span className={bootProgress >= 25 ? 'text-[#35F2B0]' : ''}>NAV // OK</span>
            <span className={bootProgress >= 50 ? 'text-[#35F2B0]' : ''}>RADAR // OK</span>
            <span className={bootProgress >= 75 ? 'text-[#35F2B0]' : ''}>ARCHIVE // OK</span>
            <span className={bootProgress >= 100 ? 'text-[#35F2B0]' : ''}>BRIDGE // READY</span>
          </div>
        </div>

        {/* Ready Prompt with Audio Option */}
        {readyForTakeoff && (
          <div className="space-y-3 animate-in fade-in zoom-in-95 duration-300">
            <div className="text-sm font-mono text-[#35F2B0] font-bold">
              WELCOME ABOARD, COMMANDER // READY TO EXPLORE
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={() => handleInitiate(true)}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#35E0F2] text-[#030712] font-mono font-bold text-xs uppercase tracking-wider hover:bg-[#35F2B0] transition-all flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(53,224,242,0.5)]"
              >
                <Volume2 className="w-4 h-4" />
                INITIATE EXPLORATION (WITH AUDIO)
              </button>

              <button
                onClick={() => handleInitiate(false)}
                className="w-full sm:w-auto px-5 py-3 rounded-xl border border-[#35E0F2]/40 bg-[#0e1a38] text-[#E8F4FF] font-mono text-xs uppercase tracking-wider hover:bg-[#35E0F2]/20 transition-all flex items-center justify-center gap-2"
              >
                <VolumeX className="w-4 h-4 text-[#8EA8C1]" />
                ENTER SILENT MODE
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Footer Telemetry */}
      <div className="absolute bottom-6 text-[11px] font-mono text-[#8EA8C1]/60 text-center">
        SYSTEM SECURE // ZERO COOKIE TRACKING // CHROMATIC ABERRATION BUFFER READY
      </div>
    </div>
  );
}
