'use client';

import React, { useState } from 'react';
import { resumeData, SkillItem, SkillCategory } from '@/data/resume';
import { soundFx } from '@/lib/sound';
import { Layers, Crosshair, Cpu, ExternalLink, Sparkles } from 'lucide-react';
import { useCockpitStore } from '@/store/cockpitStore';

const CATEGORIES: ('All' | SkillCategory)[] = [
  'All',
  'Frontend',
  'Backend',
  'Database',
  'AI / ML',
  'DevOps & Tools',
];

export function RadarSystem() {
  const [activeCategory, setActiveCategory] = useState<'All' | SkillCategory>('All');
  const [selectedSkill, setSelectedSkill] = useState<SkillItem | null>(resumeData.skills[0]);
  const [viewMode, setViewMode] = useState<'radar' | 'matrix'>('radar');
  const { setSelectedMission, setActiveModal } = useCockpitStore();

  const filteredSkills = resumeData.skills.filter((skill) =>
    activeCategory === 'All' ? true : skill.category === activeCategory
  );

  const handleSelectSkill = (skill: SkillItem) => {
    setSelectedSkill(skill);
    soundFx.playRadarPing();
  };

  const handleOpenProject = (projectId: string) => {
    const project = resumeData.missions.find((m) => m.id === projectId || m.slug === projectId);
    if (project) {
      setSelectedMission(project);
      setActiveModal('missionDetail');
      soundFx.playClick();
    }
  };

  return (
    <div className="space-y-6">
      {/* Category Filter & Mode Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#1e293b]">
        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                soundFx.playClick();
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono uppercase tracking-wider transition-all border ${
                activeCategory === cat
                  ? 'bg-[#35E0F2]/20 border-[#35E0F2] text-[#35E0F2] shadow-[0_0_12px_rgba(53,224,242,0.3)]'
                  : 'bg-[#0f172a]/60 border-[#1e293b] text-[#8EA8C1] hover:text-[#E8F4FF] hover:border-[#35E0F2]/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1 bg-[#0b1329] p-1 rounded-lg border border-[#1e293b]">
          <button
            onClick={() => {
              setViewMode('radar');
              soundFx.playClick();
            }}
            className={`px-2.5 py-1 text-xs font-mono rounded flex items-center gap-1.5 transition-colors ${
              viewMode === 'radar'
                ? 'bg-[#35E0F2]/20 text-[#35E0F2]'
                : 'text-[#8EA8C1] hover:text-[#E8F4FF]'
            }`}
          >
            <Crosshair className="w-3.5 h-3.5" />
            RADAR 360°
          </button>
          <button
            onClick={() => {
              setViewMode('matrix');
              soundFx.playClick();
            }}
            className={`px-2.5 py-1 text-xs font-mono rounded flex items-center gap-1.5 transition-colors ${
              viewMode === 'matrix'
                ? 'bg-[#35E0F2]/20 text-[#35E0F2]'
                : 'text-[#8EA8C1] hover:text-[#E8F4FF]'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            GRID MATRIX
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Radar View or Grid Matrix */}
        <div className="lg:col-span-7 flex flex-col items-center justify-center">
          {viewMode === 'radar' ? (
            <div className="relative w-[300px] h-[300px] sm:w-[380px] sm:h-[380px] md:w-[420px] md:h-[420px] rounded-full border border-[#35E0F2]/30 bg-[#050c1e]/80 shadow-[0_0_40px_rgba(53,224,242,0.1)] flex items-center justify-center select-none overflow-hidden">
              {/* Concentric Range Rings */}
              <div className="absolute inset-4 rounded-full border border-[#35E0F2]/15" />
              <div className="absolute inset-16 rounded-full border border-[#35E0F2]/20" />
              <div className="absolute inset-28 rounded-full border border-[#35E0F2]/25" />
              <div className="absolute inset-40 rounded-full border border-[#35E0F2]/30" />

              {/* Crosshair Axes */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-full h-[1px] bg-[#35E0F2]/20" />
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-full w-[1px] bg-[#35E0F2]/20" />
              </div>
              <div className="absolute inset-0 flex items-center justify-center rotate-45">
                <div className="w-full h-[1px] bg-[#35E0F2]/10" />
              </div>
              <div className="absolute inset-0 flex items-center justify-center -rotate-45">
                <div className="w-full h-[1px] bg-[#35E0F2]/10" />
              </div>

              {/* Rotating Sweep Beam */}
              <div
                className={`absolute inset-0 rounded-full pointer-events-none ${
                  selectedSkill ? 'animate-[radar-sweep_7s_linear_infinite]' : 'animate-radar-sweep'
                }`}
                style={{
                  background:
                    'conic-gradient(from 0deg at 50% 50%, rgba(53, 224, 242, 0.28) 0deg, rgba(53, 224, 242, 0.08) 35deg, transparent 75deg)',
                }}
              />

              {/* Radar Center Beacon */}
              <div className="relative z-10 w-3 h-3 rounded-full bg-[#35E0F2] shadow-[0_0_15px_#35E0F2] animate-ping" />
              <div className="absolute z-10 w-2 h-2 rounded-full bg-white" />

              {/* Interactive Radar Blips */}
              {filteredSkills.map((skill) => {
                const rad = (skill.radarAngle * Math.PI) / 180;
                // Radial radius scaled to circle bounds
                const maxRadius = 175; // px from center
                const r = skill.radarDistance * maxRadius;
                const x = Math.cos(rad) * r;
                const y = Math.sin(rad) * r;
                const isSelected = selectedSkill?.id === skill.id;

                return (
                  <button
                    key={skill.id}
                    onClick={() => handleSelectSkill(skill)}
                    style={{
                      transform: `translate(${x}px, ${y}px)`,
                    }}
                    className="absolute z-20 group -translate-x-1/2 -translate-y-1/2 focus:outline-none"
                    title={skill.name}
                  >
                    <div className="relative flex items-center justify-center">
                      <span
                        className={`w-3 h-3 rounded-full transition-all duration-300 ${
                          isSelected
                            ? 'bg-[#35F2B0] shadow-[0_0_16px_#35F2B0] scale-125'
                            : 'bg-[#35E0F2] group-hover:bg-[#FFB547] group-hover:scale-125 shadow-[0_0_8px_#35E0F2]'
                        }`}
                      />
                      <span
                        className={`absolute w-6 h-6 rounded-full border transition-all ${
                          isSelected
                            ? 'border-[#35F2B0] animate-ping'
                            : 'border-transparent group-hover:border-[#35E0F2]/60'
                        }`}
                      />
                      <span
                        className={`absolute top-4 left-1/2 -translate-x-1/2 px-1.5 py-0.5 rounded text-[10px] font-mono whitespace-nowrap pointer-events-none transition-opacity ${
                          isSelected
                            ? 'opacity-100 bg-[#071329] border border-[#35F2B0] text-[#35F2B0]'
                            : 'opacity-0 group-hover:opacity-100 bg-[#071329]/90 border border-[#35E0F2]/40 text-[#E8F4FF]'
                        }`}
                      >
                        {skill.name}
                      </span>
                    </div>
                  </button>
                );
              })}

              {/* Range labels */}
              <div className="absolute bottom-2 right-4 text-[10px] font-mono text-[#8EA8C1]/60">
                RANGE: 250,000 KM // SOL SECTOR
              </div>
            </div>
          ) : (
            /* Matrix Grid View */
            <div className="w-full max-h-[380px] overflow-y-auto space-y-2 pr-2">
              {filteredSkills.map((skill) => {
                const isSelected = selectedSkill?.id === skill.id;
                return (
                  <div
                    key={skill.id}
                    onClick={() => handleSelectSkill(skill)}
                    className={`p-3 rounded-lg border cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-[#35E0F2]/15 border-[#35E0F2] text-[#E8F4FF] shadow-[0_0_15px_rgba(53,224,242,0.15)]'
                        : 'bg-[#0f172a]/50 border-[#1e293b] text-[#8EA8C1] hover:border-[#35E0F2]/40 hover:text-[#E8F4FF]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span
                          className={`w-2 h-2 rounded-full ${
                            isSelected ? 'bg-[#35F2B0]' : 'bg-[#35E0F2]'
                          }`}
                        />
                        <span className="font-semibold text-sm">{skill.name}</span>
                      </div>
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#1e293b]/60 text-[#35E0F2]">
                        {skill.level}
                      </span>
                    </div>
                    <p className="text-xs text-[#8EA8C1] mt-1.5 line-clamp-1">
                      {skill.description}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Holographic Detail Card */}
        <div className="lg:col-span-5">
          {selectedSkill ? (
            <div className="rounded-xl border border-[#35E0F2]/30 bg-[#091124]/90 p-5 space-y-4 shadow-xl shadow-[#35E0F2]/5 relative">
              <div className="flex items-center justify-between border-b border-[#1e293b] pb-3">
                <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-[#35E0F2]/10 border border-[#35E0F2]/30 text-[#35E0F2] flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  {selectedSkill.category}
                </span>
                <span className="text-xs font-mono text-[#35F2B0]">
                  RADAR BEACON // LOCKED
                </span>
              </div>

              <div>
                <h3 className="text-xl font-bold font-['Rajdhani'] text-[#E8F4FF] tracking-wide">
                  {selectedSkill.name}
                </h3>
                <p className="text-xs font-mono text-[#FFB547] mt-0.5">
                  STATUS: {selectedSkill.level}
                </p>
              </div>

              <div className="bg-[#050b18] p-3 rounded-lg border border-[#1e293b]">
                <p className="text-xs text-[#E8F4FF] leading-relaxed">
                  {selectedSkill.description}
                </p>
              </div>

              {/* Tech Tags */}
              <div className="space-y-1.5">
                <div className="text-[11px] font-mono text-[#8EA8C1] uppercase tracking-wider">
                  Telemetry Tags:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {selectedSkill.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded text-[11px] font-mono bg-[#101b33] border border-[#1e293b] text-[#35E0F2]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Related Interstellar Projects */}
              {selectedSkill.relatedProjects.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-[#1e293b]">
                  <div className="text-[11px] font-mono text-[#8EA8C1] uppercase tracking-wider flex items-center gap-1.5">
                    <Cpu className="w-3.5 h-3.5 text-[#35E0F2]" />
                    Related Missions:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedSkill.relatedProjects.map((projId) => {
                      const proj = resumeData.missions.find(
                        (m) => m.id === projId || m.slug === projId
                      );
                      if (!proj) return null;
                      return (
                        <button
                          key={proj.id}
                          onClick={() => handleOpenProject(proj.id)}
                          className="px-2.5 py-1 rounded bg-[#0e172e] border border-[#35E0F2]/30 text-xs font-mono text-[#E8F4FF] hover:border-[#35E0F2] hover:text-[#35E0F2] flex items-center gap-1.5 transition-colors"
                        >
                          <span>{proj.name.split('//')[0]}</span>
                          <ExternalLink className="w-3 h-3 text-[#35E0F2]" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="p-8 text-center text-xs font-mono text-[#8EA8C1] border border-dashed border-[#1e293b] rounded-xl">
              TARGET ACQUISITION: Select any radar detection point to analyze subsystem details.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
