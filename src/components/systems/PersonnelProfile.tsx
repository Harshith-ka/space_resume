'use client';

import React, { useState } from 'react';
import { resumeData } from '@/data/resume';
import { soundFx } from '@/lib/sound';
import {
  User,
  Shield,
  Compass,
  GraduationCap,
  Sparkles,
  Download,
  Terminal,
  ExternalLink,
} from 'lucide-react';

export function PersonnelProfile() {
  const [activeTab, setActiveTab] = useState<'profile' | 'education' | 'ship'>('profile');
  const profile = resumeData.profile;

  return (
    <div className="space-y-6">
      {/* Tab Switcher */}
      <div className="flex gap-2 border-b border-[#1e293b] pb-2">
        <button
          onClick={() => {
            setActiveTab('profile');
            soundFx.playClick();
          }}
          className={`px-3 py-1.5 rounded-lg text-xs font-mono uppercase tracking-wider transition-colors flex items-center gap-1.5 ${
            activeTab === 'profile'
              ? 'bg-[#35E0F2]/20 text-[#35E0F2] border border-[#35E0F2]/50'
              : 'text-[#8EA8C1] hover:text-[#E8F4FF]'
          }`}
        >
          <User className="w-3.5 h-3.5" />
          Personnel Dossier
        </button>
        <button
          onClick={() => {
            setActiveTab('education');
            soundFx.playClick();
          }}
          className={`px-3 py-1.5 rounded-lg text-xs font-mono uppercase tracking-wider transition-colors flex items-center gap-1.5 ${
            activeTab === 'education'
              ? 'bg-[#35E0F2]/20 text-[#35E0F2] border border-[#35E0F2]/50'
              : 'text-[#8EA8C1] hover:text-[#E8F4FF]'
          }`}
        >
          <GraduationCap className="w-3.5 h-3.5" />
          Academy & Education
        </button>
        <button
          onClick={() => {
            setActiveTab('ship');
            soundFx.playClick();
          }}
          className={`px-3 py-1.5 rounded-lg text-xs font-mono uppercase tracking-wider transition-colors flex items-center gap-1.5 ${
            activeTab === 'ship'
              ? 'bg-[#35E0F2]/20 text-[#35E0F2] border border-[#35E0F2]/50'
              : 'text-[#8EA8C1] hover:text-[#E8F4FF]'
          }`}
        >
          <Shield className="w-3.5 h-3.5" />
          Vessel Specifications
        </button>
      </div>

      {activeTab === 'profile' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          {/* Holographic ID Badge */}
          <div className="md:col-span-5 rounded-xl border border-[#35E0F2]/40 bg-[#091124]/90 p-5 space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-[#1e293b] pb-2">
              <span className="text-[10px] font-mono text-[#35E0F2] tracking-widest uppercase">
                SECURITY CLEARANCE: LEVEL 5
              </span>
              <span className="w-2 h-2 rounded-full bg-[#35F2B0] animate-pulse" />
            </div>

            {/* Avatar frame */}
            <div className="relative aspect-square max-w-[180px] mx-auto rounded-xl border-2 border-[#35E0F2]/40 bg-[#050b18] flex flex-col items-center justify-center overflow-hidden group">
              <div className="scanlines absolute inset-0 opacity-40" />
              <User className="w-20 h-20 text-[#35E0F2]/80 group-hover:scale-110 transition-transform" />
              <div className="absolute bottom-2 px-2 py-0.5 rounded bg-[#030712]/90 border border-[#35E0F2]/30 text-[10px] font-mono text-[#35E0F2]">
                {profile.callsign}
              </div>
            </div>

            <div className="text-center space-y-1">
              <h3 className="text-xl font-bold font-['Rajdhani'] text-[#E8F4FF]">
                {profile.name}
              </h3>
              <p className="text-xs text-[#35E0F2] font-mono">{profile.rank}</p>
              <p className="text-[11px] text-[#8EA8C1] font-mono">{profile.location}</p>
            </div>

            <div className="pt-2 border-t border-[#1e293b] space-y-2">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-[#8EA8C1]">STATUS:</span>
                <span className="text-[#35F2B0] font-semibold">{profile.status}</span>
              </div>
              <div className="flex justify-between text-xs font-mono">
                <span className="text-[#8EA8C1]">EXPERIENCE:</span>
                <span className="text-[#E8F4FF]">{profile.yearsActive}</span>
              </div>
            </div>

            {/* Resume PDF Download */}
            <a
              href={profile.contact.resumePdfUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => soundFx.playClick()}
              className="w-full py-2.5 rounded-lg bg-[#35E0F2]/10 border border-[#35E0F2]/50 text-[#35E0F2] text-xs font-mono font-bold uppercase tracking-wider hover:bg-[#35E0F2] hover:text-[#030712] transition-colors flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(53,224,242,0.2)]"
            >
              <Download className="w-4 h-4" />
              Download Official Resume (PDF)
            </a>
          </div>

          {/* Dossier Text */}
          <div className="md:col-span-7 space-y-4">
            <div className="bg-[#050b18] p-4 rounded-xl border border-[#1e293b]">
              <h4 className="text-xs font-mono uppercase text-[#8EA8C1] mb-1.5 tracking-wider">
                Professional Executive Summary
              </h4>
              <p className="text-sm text-[#E8F4FF] leading-relaxed">
                {profile.summary}
              </p>
            </div>

            <div className="bg-[#050b18] p-4 rounded-xl border border-[#1e293b]">
              <h4 className="text-xs font-mono uppercase text-[#35E0F2] mb-1.5 tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Engineering Philosophy
              </h4>
              <p className="text-xs sm:text-sm text-[#E8F4FF] leading-relaxed italic">
                &ldquo;{profile.philosophy}&rdquo;
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-mono uppercase text-[#FFB547] tracking-wider flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5" />
                Current Technical Frontiers & Exploration:
              </h4>
              <div className="grid grid-cols-1 gap-2">
                {profile.currentExploration.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 rounded-lg bg-[#080f21] border border-[#1e293b] text-xs text-[#E8F4FF] flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FFB547]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'education' && (
        <div className="space-y-4">
          <div className="text-xs font-mono uppercase text-[#8EA8C1] tracking-wider mb-2">
            Academic Degrees & Formal Training
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {resumeData.education.map((edu) => (
              <div
                key={edu.id}
                className="p-5 rounded-xl border border-[#35E0F2]/30 bg-[#070e1e]/90 space-y-3"
              >
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#35E0F2] font-semibold">{edu.period}</span>
                  {edu.honors && (
                    <span className="px-2 py-0.5 rounded bg-[#35F2B0]/10 text-[#35F2B0] border border-[#35F2B0]/30 text-[10px]">
                      {edu.honors}
                    </span>
                  )}
                </div>

                <h4 className="text-lg font-bold font-['Rajdhani'] text-[#E8F4FF]">
                  {edu.degree}
                </h4>
                <div className="text-xs text-[#8EA8C1]">{edu.institution}</div>
                <div className="text-xs font-mono text-[#35E0F2]">
                  Focus: {edu.specialization}
                </div>

                <div className="pt-2 border-t border-[#1e293b]">
                  <div className="text-[10px] font-mono text-[#8EA8C1] uppercase mb-1.5">
                    Core Coursework:
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {edu.keyCourses.map((c) => (
                      <span
                        key={c}
                        className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#0f172a] border border-[#1e293b] text-[#E8F4FF]"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'ship' && (
        <div className="rounded-xl border border-[#35E0F2]/30 bg-[#070e1e]/90 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-[#1e293b] pb-2">
            <h4 className="text-sm font-mono uppercase text-[#35E0F2] tracking-wider">
              {profile.shipSpecs.vesselName} // Telemetry Registry
            </h4>
            <span className="text-xs font-mono text-[#35F2B0]">SYSTEMS NOMINAL</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            <div className="p-3 rounded-lg bg-[#050b18] border border-[#1e293b]">
              <div className="text-[10px] font-mono text-[#8EA8C1]">VESSEL CLASS</div>
              <div className="text-sm font-bold text-[#E8F4FF] mt-0.5">
                {profile.shipSpecs.hullClass}
              </div>
            </div>
            <div className="p-3 rounded-lg bg-[#050b18] border border-[#1e293b]">
              <div className="text-[10px] font-mono text-[#8EA8C1]">FIRMWARE / OS</div>
              <div className="text-sm font-bold text-[#35E0F2] mt-0.5">
                {profile.shipSpecs.osVersion}
              </div>
            </div>
            <div className="p-3 rounded-lg bg-[#050b18] border border-[#1e293b]">
              <div className="text-[10px] font-mono text-[#8EA8C1]">REACTOR DRIVE</div>
              <div className="text-sm font-bold text-[#FFB547] mt-0.5">
                {profile.shipSpecs.reactorType}
              </div>
            </div>
            <div className="p-3 rounded-lg bg-[#050b18] border border-[#1e293b]">
              <div className="text-[10px] font-mono text-[#8EA8C1]">HYPERDRIVE RATING</div>
              <div className="text-sm font-bold text-[#35F2B0] mt-0.5">
                {profile.shipSpecs.hyperdriveRating}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
