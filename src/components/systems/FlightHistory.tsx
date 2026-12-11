'use client';

import React, { useState } from 'react';
import { resumeData, FlightHistoryEntry } from '@/data/resume';
import { soundFx } from '@/lib/sound';
import { Calendar, Briefcase, Award, CheckCircle2, ChevronRight, MapPin } from 'lucide-react';

export function FlightHistory() {
  const [selectedEntry, setSelectedEntry] = useState<FlightHistoryEntry>(
    resumeData.flightHistory[0]
  );

  const handleSelect = (entry: FlightHistoryEntry) => {
    setSelectedEntry(entry);
    soundFx.playClick();
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Timeline Feed */}
        <div className="lg:col-span-5 space-y-3 relative">
          <div className="text-xs font-mono uppercase text-[#8EA8C1] tracking-wider mb-2 flex items-center justify-between">
            <span>Stardate Chronology</span>
            <span className="text-[#35E0F2]">
              {resumeData.flightHistory.length} Recorded Tours
            </span>
          </div>

          <div className="relative pl-6 space-y-4 before:absolute before:left-2 before:top-3 before:bottom-3 before:w-[2px] before:bg-gradient-to-b before:from-[#35E0F2] before:via-[#397BFF] before:to-transparent">
            {resumeData.flightHistory.map((entry) => {
              const isSelected = selectedEntry.id === entry.id;
              return (
                <div
                  key={entry.id}
                  onClick={() => handleSelect(entry)}
                  className={`p-3.5 rounded-xl border cursor-pointer transition-all relative ${
                    isSelected
                      ? 'bg-[#0e1c3b] border-[#35E0F2] shadow-[0_0_15px_rgba(53,224,242,0.2)]'
                      : 'bg-[#091124]/70 border-[#1e293b] hover:border-[#35E0F2]/40 hover:bg-[#0c1630]'
                  }`}
                >
                  {/* Timeline node pip */}
                  <span
                    className={`absolute -left-[23px] top-4 w-3.5 h-3.5 rounded-full border-2 transition-all ${
                      isSelected
                        ? 'bg-[#35E0F2] border-white shadow-[0_0_10px_#35E0F2]'
                        : 'bg-[#030712] border-[#35E0F2]/50'
                    }`}
                  />

                  <div className="flex items-center justify-between text-[11px] font-mono text-[#35E0F2] mb-1">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {entry.stardate}
                    </span>
                    <span className="text-[#8EA8C1] flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {entry.location}
                    </span>
                  </div>

                  <h4 className="font-bold text-sm text-[#E8F4FF] font-['Rajdhani']">
                    {entry.role}
                  </h4>
                  <div className="text-xs text-[#8EA8C1] mt-0.5">
                    {entry.organization}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Detailed Flight Report */}
        <div className="lg:col-span-7">
          <div className="rounded-xl border border-[#35E0F2]/30 bg-[#070e1e]/90 p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-[#1e293b] pb-3">
              <span className="px-2.5 py-0.5 rounded text-xs font-mono bg-[#35E0F2]/10 border border-[#35E0F2]/30 text-[#35E0F2] flex items-center gap-1.5">
                <Briefcase className="w-3.5 h-3.5" />
                OFFICIAL RECORD // {selectedEntry.type}
              </span>
              <span className="text-xs font-mono text-[#35F2B0]">
                AUTHENTICATED
              </span>
            </div>

            <div>
              <div className="text-xs font-mono text-[#35E0F2]">
                {selectedEntry.stardate} // {selectedEntry.location}
              </div>
              <h3 className="text-xl sm:text-2xl font-bold font-['Rajdhani'] text-[#E8F4FF] mt-1">
                {selectedEntry.role}
              </h3>
              <div className="text-sm font-semibold text-[#8EA8C1] mt-0.5">
                {selectedEntry.organization}
              </div>
            </div>

            <div className="bg-[#050b18] p-3.5 rounded-lg border border-[#1e293b]">
              <p className="text-xs sm:text-sm text-[#E8F4FF] leading-relaxed">
                {selectedEntry.missionOverview}
              </p>
            </div>

            {/* Achievements */}
            <div className="space-y-2">
              <div className="text-xs font-mono uppercase text-[#35F2B0] tracking-wider flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5" />
                Key Operational Accomplishments:
              </div>
              <div className="space-y-2">
                {selectedEntry.achievements.map((ach, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-lg bg-[#0a1226] border border-[#1e293b] flex items-start gap-2.5 text-xs text-[#E8F4FF]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#35F2B0] flex-shrink-0 mt-0.5" />
                    <span>{ach}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Technologies */}
            <div className="space-y-1.5 pt-2 border-t border-[#1e293b]">
              <div className="text-[11px] font-mono text-[#8EA8C1] uppercase tracking-wider">
                Utilized Core Tech:
              </div>
              <div className="flex flex-wrap gap-1.5">
                {selectedEntry.technologies.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded text-xs font-mono bg-[#0f1d38] border border-[#35E0F2]/30 text-[#35E0F2]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
