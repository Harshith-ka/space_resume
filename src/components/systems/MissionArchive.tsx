'use client';

import React, { useState } from 'react';
import { resumeData, ProjectMission } from '@/data/resume';
import { soundFx } from '@/lib/sound';
import { useCockpitStore } from '@/store/cockpitStore';
import { useNavigationStore } from '@/store/navigationStore';
import {
  Rocket,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  Layers,
  ArrowRight,
  Compass,
} from 'lucide-react';
import { Github } from '@/components/shared/BrandIcons';

export function MissionArchive() {
  const { selectedMission, setSelectedMission } = useCockpitStore();
  const { triggerWarp } = useNavigationStore();
  const [activeTab, setActiveTab] = useState<'overview' | 'architecture' | 'challenges'>('overview');

  const currentMission: ProjectMission = selectedMission || resumeData.missions[0];

  const handleSelectMission = (mission: ProjectMission) => {
    setSelectedMission(mission);
    soundFx.playClick();
  };

  const handleWarpToMission = () => {
    soundFx.playWarp();
    triggerWarp('Mars');
  };

  return (
    <div className="space-y-6">
      {/* Horizontal Mission Selector Carousel */}
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin">
        {resumeData.missions.map((mission) => {
          const isSelected = currentMission.id === mission.id;
          return (
            <button
              key={mission.id}
              onClick={() => handleSelectMission(mission)}
              className={`flex-shrink-0 w-64 p-3.5 rounded-xl border text-left transition-all relative overflow-hidden ${
                isSelected
                  ? 'bg-[#0e1a38] border-[#35E0F2] shadow-[0_0_20px_rgba(53,224,242,0.2)]'
                  : 'bg-[#091124]/70 border-[#1e293b] hover:border-[#35E0F2]/50 hover:bg-[#0c1630]'
              }`}
            >
              <div className="flex items-center justify-between text-[11px] font-mono mb-1.5">
                <span className="text-[#35E0F2] font-semibold">{mission.missionCode}</span>
                <span
                  className={`px-1.5 py-0.2 rounded text-[10px] ${
                    mission.status === 'DEPLOYED'
                      ? 'bg-[#35F2B0]/10 text-[#35F2B0] border border-[#35F2B0]/30'
                      : 'bg-[#FFB547]/10 text-[#FFB547] border border-[#FFB547]/30'
                  }`}
                >
                  {mission.status}
                </span>
              </div>
              <h4 className="text-sm font-bold text-[#E8F4FF] line-clamp-1 font-['Rajdhani']">
                {mission.name.split('//')[0]}
              </h4>
              <p className="text-[11px] text-[#8EA8C1] mt-1 line-clamp-1 font-mono">
                {mission.destinationPlanet}
              </p>
            </button>
          );
        })}
      </div>

      {/* Main Mission Dossier Detail */}
      <div className="rounded-xl border border-[#35E0F2]/30 bg-[#070e1e]/90 p-5 sm:p-6 space-y-6">
        {/* Mission Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#1e293b]">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-[#35E0F2]/10 border border-[#35E0F2]/30 text-[#35E0F2]">
                {currentMission.missionCode}
              </span>
              <span className="text-xs font-mono text-[#8EA8C1]">
                SECTOR // {currentMission.sector}
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold font-['Rajdhani'] text-[#E8F4FF] tracking-wide">
              {currentMission.name}
            </h3>
            <p className="text-sm text-[#35E0F2] mt-1 font-medium">
              {currentMission.tagline}
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {currentMission.demoUrl && (
              <a
                href={currentMission.demoUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => soundFx.playClick()}
                className="px-3.5 py-2 rounded-lg bg-[#35E0F2] text-[#030712] text-xs font-mono font-bold tracking-wider uppercase hover:bg-[#35F2B0] transition-colors flex items-center gap-2 shadow-[0_0_15px_rgba(53,224,242,0.4)]"
              >
                <ExternalLink className="w-4 h-4" />
                Live Deployment
              </a>
            )}
            {currentMission.githubUrl && (
              <a
                href={currentMission.githubUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => soundFx.playClick()}
                className="px-3 py-2 rounded-lg bg-[#0e172e] border border-[#35E0F2]/30 text-xs font-mono text-[#E8F4FF] hover:border-[#35E0F2] hover:text-[#35E0F2] transition-colors flex items-center gap-2"
              >
                <Github className="w-4 h-4" />
                Telemetry Source
              </a>
            )}
            <button
              onClick={handleWarpToMission}
              className="px-3 py-2 rounded-lg bg-[#FFB547]/10 border border-[#FFB547]/40 text-[#FFB547] text-xs font-mono hover:bg-[#FFB547]/20 transition-colors flex items-center gap-1.5"
              title="Simulate warp jump to mission coordinates"
            >
              <Compass className="w-4 h-4" />
              Set Jump Vector
            </button>
          </div>
        </div>

        {/* Tab Controls */}
        <div className="flex gap-2 border-b border-[#1e293b] pb-2">
          {(['overview', 'architecture', 'challenges'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => {
                setActiveTab(tab);
                soundFx.playClick();
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono uppercase tracking-wider transition-colors ${
                activeTab === tab
                  ? 'bg-[#35E0F2]/20 text-[#35E0F2] border border-[#35E0F2]/50'
                  : 'text-[#8EA8C1] hover:text-[#E8F4FF]'
              }`}
            >
              {tab === 'overview' && 'Mission Briefing'}
              {tab === 'architecture' && 'Systems Architecture'}
              {tab === 'challenges' && 'Engineering Challenges'}
            </button>
          ))}
        </div>

        {/* Tab Content Panels */}
        {activeTab === 'overview' && (
          <div className="space-y-4">
            <div className="bg-[#050b18] p-4 rounded-xl border border-[#1e293b]">
              <h5 className="text-xs font-mono uppercase text-[#8EA8C1] mb-1.5 tracking-wider">
                Operational Overview
              </h5>
              <p className="text-sm text-[#E8F4FF] leading-relaxed">
                {currentMission.description}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-[#050b18]/60 p-4 rounded-xl border border-[#1e293b]">
                <h5 className="text-xs font-mono uppercase text-[#FF4D67] mb-2 tracking-wider flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  Problem Statement
                </h5>
                <p className="text-xs text-[#E8F4FF] leading-relaxed">
                  {currentMission.problemSolved}
                </p>
              </div>

              <div className="bg-[#050b18]/60 p-4 rounded-xl border border-[#1e293b]">
                <h5 className="text-xs font-mono uppercase text-[#35F2B0] mb-2 tracking-wider flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Engineered Solution
                </h5>
                <p className="text-xs text-[#E8F4FF] leading-relaxed">
                  {currentMission.solution}
                </p>
              </div>
            </div>

            {/* Key Features */}
            <div className="space-y-2">
              <h5 className="text-xs font-mono uppercase text-[#8EA8C1] tracking-wider">
                Mission Capability Manifest
              </h5>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {currentMission.keyFeatures.map((feature, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 rounded-lg bg-[#0a1226] border border-[#1e293b] flex items-start gap-2"
                  >
                    <ArrowRight className="w-3.5 h-3.5 text-[#35E0F2] flex-shrink-0 mt-0.5" />
                    <span className="text-xs text-[#E8F4FF]">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'architecture' && (
          <div className="space-y-4">
            <div className="bg-[#050b18] p-4 rounded-xl border border-[#1e293b]">
              <h5 className="text-xs font-mono uppercase text-[#35E0F2] mb-2 tracking-wider flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5" />
                Technical Architecture Flow
              </h5>
              <p className="text-sm text-[#E8F4FF] leading-relaxed">
                {currentMission.architecture}
              </p>
            </div>

            <div>
              <h5 className="text-xs font-mono uppercase text-[#8EA8C1] mb-2 tracking-wider">
                Integrated Technology Stack
              </h5>
              <div className="flex flex-wrap gap-2">
                {currentMission.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-lg text-xs font-mono bg-[#0f1d38] border border-[#35E0F2]/30 text-[#35E0F2]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'challenges' && (
          <div className="space-y-3">
            <h5 className="text-xs font-mono uppercase text-[#FFB547] mb-2 tracking-wider">
              Anomalies & Obstacles Overcome
            </h5>
            {currentMission.technicalChallenges.map((challenge, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl bg-[#080f21] border border-[#FFB547]/30 flex items-start gap-3"
              >
                <span className="w-5 h-5 rounded-full bg-[#FFB547]/20 text-[#FFB547] text-xs font-mono flex items-center justify-center flex-shrink-0">
                  {idx + 1}
                </span>
                <p className="text-xs text-[#E8F4FF] leading-relaxed">{challenge}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
