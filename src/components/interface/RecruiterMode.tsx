'use client';

import React from 'react';
import { resumeData } from '@/data/resume';
import { useCockpitStore } from '@/store/cockpitStore';
import { soundFx } from '@/lib/sound';
import {
  Download,
  Mail,
  ExternalLink,
  Briefcase,
  GraduationCap,
  Sparkles,
  Rocket,
  CheckCircle2,
  Eye,
  Layers,
  ArrowRight,
} from 'lucide-react';
import { Github, Linkedin } from '@/components/shared/BrandIcons';

export function RecruiterMode() {
  const { toggleRecruiterMode } = useCockpitStore();
  const profile = resumeData.profile;

  const handleReturnToCockpit = () => {
    soundFx.playClick();
    toggleRecruiterMode(false);
  };

  return (
    <div className="min-h-screen bg-[#030712] text-[#E8F4FF] selection:bg-[#35E0F2]/30 selection:text-[#35E0F2]">
      {/* Top Banner */}
      <header className="sticky top-0 z-40 bg-[#091124]/95 backdrop-blur-md border-b border-[#1e293b] px-4 sm:px-8 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="w-2.5 h-2.5 rounded-full bg-[#35F2B0] animate-pulse" />
          <h1 className="text-base sm:text-lg font-bold font-['Rajdhani'] text-[#E8F4FF] tracking-wider uppercase">
            {profile.name} // Professional Dossier
          </h1>
          <span className="hidden md:inline-block px-2 py-0.5 rounded text-[11px] font-mono bg-[#35E0F2]/10 border border-[#35E0F2]/30 text-[#35E0F2]">
            RECRUITER MODE [ACCESSIBLE 2D]
          </span>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={profile.contact.resumePdfUrl}
            target="_blank"
            rel="noreferrer"
            onClick={() => soundFx.playClick()}
            className="px-3.5 py-1.5 rounded-lg bg-[#35E0F2] text-[#030712] text-xs font-mono font-bold tracking-wider uppercase hover:bg-[#35F2B0] transition-colors flex items-center gap-1.5 shadow-[0_0_15px_rgba(53,224,242,0.3)]"
          >
            <Download className="w-3.5 h-3.5" />
            Resume (PDF)
          </a>

          <button
            onClick={handleReturnToCockpit}
            className="px-3.5 py-1.5 rounded-lg border border-[#35E0F2]/40 bg-[#0e1a38] text-xs font-mono text-[#35E0F2] hover:bg-[#35E0F2]/20 transition-colors flex items-center gap-1.5"
          >
            <Eye className="w-3.5 h-3.5" />
            Launch 3D Cockpit
          </button>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-5xl mx-auto px-4 sm:px-8 py-10 space-y-12">
        {/* Hero Summary */}
        <section className="p-6 sm:p-8 rounded-2xl border border-[#1e293b] bg-[#070e1e]/90 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="px-2.5 py-0.5 rounded text-xs font-mono bg-[#35F2B0]/10 border border-[#35F2B0]/30 text-[#35F2B0]">
              {profile.status}
            </span>
            <span className="text-xs font-mono text-[#8EA8C1]">
              {profile.location}
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold font-['Rajdhani'] text-[#E8F4FF]">
            {profile.name}
          </h2>
          <p className="text-lg text-[#35E0F2] font-medium font-mono">
            {profile.rank}
          </p>
          <p className="text-sm sm:text-base text-[#8EA8C1] leading-relaxed max-w-3xl">
            {profile.summary}
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={`mailto:${profile.contact.email}`}
              className="px-3.5 py-2 rounded-lg bg-[#0e172e] border border-[#1e293b] text-xs font-mono text-[#E8F4FF] hover:border-[#35E0F2] hover:text-[#35E0F2] flex items-center gap-2 transition-colors"
            >
              <Mail className="w-4 h-4 text-[#35E0F2]" />
              {profile.contact.email}
            </a>
            <a
              href={profile.contact.github}
              target="_blank"
              rel="noreferrer"
              className="px-3.5 py-2 rounded-lg bg-[#0e172e] border border-[#1e293b] text-xs font-mono text-[#E8F4FF] hover:border-[#35E0F2] hover:text-[#35E0F2] flex items-center gap-2 transition-colors"
            >
              <Github className="w-4 h-4 text-[#35E0F2]" />
              GitHub
            </a>
            <a
              href={profile.contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className="px-3.5 py-2 rounded-lg bg-[#0e172e] border border-[#1e293b] text-xs font-mono text-[#E8F4FF] hover:border-[#35E0F2] hover:text-[#35E0F2] flex items-center gap-2 transition-colors"
            >
              <Linkedin className="w-4 h-4 text-[#35E0F2]" />
              LinkedIn
            </a>
          </div>
        </section>

        {/* Featured Projects / Missions */}
        <section className="space-y-6">
          <div className="border-b border-[#1e293b] pb-3 flex items-center justify-between">
            <h3 className="text-xl font-bold font-['Rajdhani'] text-[#E8F4FF] uppercase tracking-wider flex items-center gap-2">
              <Rocket className="w-5 h-5 text-[#35E0F2]" />
              Featured Technical Projects & Missions
            </h3>
            <span className="text-xs font-mono text-[#8EA8C1]">
              {resumeData.missions.length} Projects
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {resumeData.missions.map((mission) => (
              <div
                key={mission.id}
                className="p-6 rounded-2xl border border-[#1e293b] bg-[#070e1e]/90 hover:border-[#35E0F2]/50 transition-all space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-[#35E0F2] font-semibold">
                      {mission.missionCode}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-[#35F2B0]/10 text-[#35F2B0] border border-[#35F2B0]/30 text-[10px]">
                      {mission.status}
                    </span>
                  </div>

                  <h4 className="text-xl font-bold font-['Rajdhani'] text-[#E8F4FF]">
                    {mission.name}
                  </h4>
                  <p className="text-xs text-[#35E0F2] font-mono">
                    {mission.tagline}
                  </p>
                  <p className="text-xs text-[#8EA8C1] leading-relaxed">
                    {mission.description}
                  </p>

                  <div className="space-y-1.5 pt-2">
                    <div className="text-[11px] font-mono text-[#8EA8C1]">
                      Engineered Highlights:
                    </div>
                    {mission.keyFeatures.slice(0, 2).map((feat, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2 text-xs text-[#E8F4FF]"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#35F2B0] flex-shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {mission.technologies.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded text-[11px] font-mono bg-[#0e172e] border border-[#1e293b] text-[#35E0F2]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-[#1e293b]">
                  {mission.demoUrl && (
                    <a
                      href={mission.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-mono text-[#35E0F2] hover:underline flex items-center gap-1"
                    >
                      Live Demo <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                  {mission.githubUrl && (
                    <a
                      href={mission.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-mono text-[#8EA8C1] hover:text-[#E8F4FF] flex items-center gap-1"
                    >
                      GitHub Repo <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                  <a
                    href={`/projects/${mission.slug}`}
                    className="text-xs font-mono text-[#FFB547] hover:underline flex items-center gap-1 ml-auto"
                  >
                    Deep Dossier <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Technical Skills Inventory */}
        <section className="space-y-6">
          <div className="border-b border-[#1e293b] pb-3 flex items-center justify-between">
            <h3 className="text-xl font-bold font-['Rajdhani'] text-[#E8F4FF] uppercase tracking-wider flex items-center gap-2">
              <Layers className="w-5 h-5 text-[#35E0F2]" />
              Technical Skills Matrix
            </h3>
            <span className="text-xs font-mono text-[#8EA8C1]">
              Production Stack
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {resumeData.skills.map((skill) => (
              <div
                key={skill.id}
                className="p-4 rounded-xl border border-[#1e293b] bg-[#070e1e]/80 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-[#E8F4FF]">
                    {skill.name}
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#0e172e] border border-[#1e293b] text-[#35E0F2]">
                    {skill.category}
                  </span>
                </div>
                <p className="text-xs text-[#8EA8C1] leading-relaxed">
                  {skill.description}
                </p>
                <div className="flex flex-wrap gap-1 pt-1">
                  {skill.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-[#0b1329] text-[#8EA8C1]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Flight History / Experience */}
        <section className="space-y-6">
          <div className="border-b border-[#1e293b] pb-3 flex items-center justify-between">
            <h3 className="text-xl font-bold font-['Rajdhani'] text-[#E8F4FF] uppercase tracking-wider flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-[#35E0F2]" />
              Professional Experience Timeline
            </h3>
          </div>

          <div className="space-y-6">
            {resumeData.flightHistory.map((item) => (
              <div
                key={item.id}
                className="p-6 rounded-2xl border border-[#1e293b] bg-[#070e1e]/90 space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs font-mono">
                  <span className="text-[#35E0F2] font-bold text-sm">
                    {item.role} // {item.organization}
                  </span>
                  <span className="text-[#8EA8C1]">
                    {item.stardate} | {item.location}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-[#8EA8C1]">
                  {item.missionOverview}
                </p>

                <div className="space-y-2 pt-1">
                  {item.achievements.map((ach, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 text-xs text-[#E8F4FF]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#35F2B0] flex-shrink-0 mt-0.5" />
                      <span>{ach}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#1e293b]">
                  {item.technologies.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded text-[11px] font-mono bg-[#0f172a] text-[#35E0F2]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="space-y-6">
          <div className="border-b border-[#1e293b] pb-3 flex items-center justify-between">
            <h3 className="text-xl font-bold font-['Rajdhani'] text-[#E8F4FF] uppercase tracking-wider flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-[#35E0F2]" />
              Education & Academic Credentials
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {resumeData.education.map((edu) => (
              <div
                key={edu.id}
                className="p-5 rounded-xl border border-[#1e293b] bg-[#070e1e]/90 space-y-2"
              >
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-[#35E0F2]">{edu.period}</span>
                  {edu.honors && (
                    <span className="px-2 py-0.5 rounded bg-[#35F2B0]/10 text-[#35F2B0] text-[10px]">
                      {edu.honors}
                    </span>
                  )}
                </div>
                <h4 className="text-base font-bold text-[#E8F4FF] font-['Rajdhani']">
                  {edu.degree}
                </h4>
                <div className="text-xs text-[#8EA8C1]">{edu.institution}</div>
                <div className="text-xs font-mono text-[#8EA8C1]">
                  Specialization: {edu.specialization}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
