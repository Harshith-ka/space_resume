'use client';

import React, { useState } from 'react';
import {
  DESTINATIONS,
  Destination,
  DestinationInfo,
  useNavigationStore,
} from '@/store/navigationStore';
import { useCockpitStore } from '@/store/cockpitStore';
import { soundFx } from '@/lib/sound';
import { Compass, Rocket, Orbit, ChevronRight, Zap } from 'lucide-react';

export function NavigationSystem() {
  const { currentDestination, triggerWarp, warpActive, warpStage } =
    useNavigationStore();
  const { setActiveModal, setActiveConsole } = useCockpitStore();
  const [hoveredDest, setHoveredDest] = useState<DestinationInfo | null>(null);

  const destinationsList = Object.values(DESTINATIONS);

  const handleJump = (dest: DestinationInfo) => {
    soundFx.playWarp();
    triggerWarp(dest.id, () => {
      // Map destination to section
      if (dest.id === 'Earth') {
        setActiveConsole('left');
        setActiveModal('about');
      } else if (dest.id === 'Mercury') {
        setActiveConsole('center');
        setActiveModal('skills');
      } else if (dest.id === 'Mars') {
        setActiveConsole('right');
        setActiveModal('missions');
      } else if (dest.id === 'Jupiter') {
        setActiveConsole('left');
        setActiveModal('history');
      } else if (dest.id === 'Saturn') {
        setActiveConsole('left');
        setActiveModal('about');
      } else if (dest.id === 'Neptune') {
        setActiveConsole('comms');
        setActiveModal('comms');
      }
    });
  };

  return (
    <div className="space-y-6">
      {/* Warp In Progress Alert if active */}
      {warpActive && (
        <div className="p-4 rounded-xl border border-[#35E0F2] bg-[#35E0F2]/10 text-center space-y-2 animate-pulse">
          <div className="text-xs font-mono uppercase text-[#35E0F2] tracking-widest flex items-center justify-center gap-2">
            <Zap className="w-4 h-4 text-[#35E0F2]" />
            WARP DRIVE ENGAGED // STAGE: {warpStage.toUpperCase()}
          </div>
          <p className="text-sm font-['Rajdhani'] font-bold text-[#E8F4FF]">
            TRANSIT TO {currentDestination.toUpperCase()} IN PROGRESS
          </p>
        </div>
      )}

      {/* Star Map Waypoints Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {destinationsList.map((dest) => {
          const isCurrent = currentDestination === dest.id;
          return (
            <div
              key={dest.id}
              onMouseEnter={() => {
                setHoveredDest(dest);
                soundFx.playClick();
              }}
              className={`p-4 rounded-xl border transition-all cursor-pointer relative overflow-hidden group ${
                isCurrent
                  ? 'bg-[#0f1d3b] border-[#35F2B0] shadow-[0_0_20px_rgba(53,242,176,0.2)]'
                  : 'bg-[#080f21]/80 border-[#1e293b] hover:border-[#35E0F2] hover:bg-[#0c1630]'
              }`}
            >
              {/* Planetary coordinate dot */}
              <div className="flex items-center justify-between text-xs font-mono mb-2">
                <span
                  className="font-bold flex items-center gap-1.5"
                  style={{ color: dest.color }}
                >
                  <Orbit className="w-4 h-4" />
                  {dest.label}
                </span>
                <span className="text-[#8EA8C1]">{dest.distanceAU}</span>
              </div>

              <div className="text-sm font-bold font-['Rajdhani'] text-[#E8F4FF]">
                {dest.sector}
              </div>
              <p className="text-xs text-[#8EA8C1] mt-1 line-clamp-2">
                {dest.description}
              </p>

              <div className="mt-4 pt-3 border-t border-[#1e293b] flex items-center justify-between">
                <span className="text-[11px] font-mono text-[#35E0F2] uppercase">
                  {isCurrent ? 'CURRENT ORBIT' : `DESTINATION // ${dest.section.toUpperCase()}`}
                </span>

                <button
                  disabled={warpActive || isCurrent}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleJump(dest);
                  }}
                  className={`px-3 py-1 rounded text-xs font-mono uppercase tracking-wider flex items-center gap-1 transition-colors ${
                    isCurrent
                      ? 'bg-[#35F2B0]/20 text-[#35F2B0] cursor-default'
                      : 'bg-[#35E0F2]/20 border border-[#35E0F2]/40 text-[#35E0F2] hover:bg-[#35E0F2] hover:text-[#030712]'
                  }`}
                >
                  <Rocket className="w-3.5 h-3.5" />
                  {isCurrent ? 'IN ORBIT' : 'WARP JUMP'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Destination Telemetry Banner */}
      <div className="p-4 rounded-xl border border-[#35E0F2]/30 bg-[#050b18] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-mono">
        <div className="flex items-center gap-3">
          <Compass className="w-5 h-5 text-[#35E0F2]" />
          <div>
            <span className="text-[#8EA8C1]">ACTIVE JUMP BEACON:</span>{' '}
            <span className="text-[#E8F4FF] font-bold">
              {hoveredDest ? hoveredDest.label : DESTINATIONS[currentDestination].label}
            </span>{' '}
            <span className="text-[#35E0F2]">
              ({hoveredDest ? hoveredDest.distanceAU : DESTINATIONS[currentDestination].distanceAU})
            </span>
          </div>
        </div>
        <div className="text-[#8EA8C1]">
          TRANSIT ENGINE: SUBLIGHT ACCELERATOR / WARP CLASS 0.5
        </div>
      </div>
    </div>
  );
}
