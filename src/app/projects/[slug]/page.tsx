import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { resumeData, ProjectMission } from '@/data/resume';
import { ArrowLeft, ExternalLink, Layers, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { Github } from '@/components/shared/BrandIcons';
import type { Metadata } from 'next';

export async function generateStaticParams() {
  return resumeData.missions.map((mission) => ({
    slug: mission.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const mission = resumeData.missions.find((m) => m.slug === slug);
  if (!mission) {
    return { title: 'Mission Not Found // COMMANDER OS' };
  }
  return {
    title: `${mission.name} // COMMANDER OS Mission Dossier`,
    description: mission.description,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const mission: ProjectMission | undefined = resumeData.missions.find(
    (m) => m.slug === slug
  );

  if (!mission) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#030712] text-[#E8F4FF] p-4 sm:p-8 lg:p-12 relative overflow-hidden cockpit-grid">
      <div className="max-w-4xl mx-auto space-y-8 relative z-10">
        {/* Back Link */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[#35E0F2]/40 bg-[#070e1e]/80 text-[#35E0F2] text-xs font-mono hover:bg-[#35E0F2]/10 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          RETURN TO COMMANDER BRIDGE
        </Link>

        {/* Header Dossier */}
        <div className="rounded-2xl border border-[#35E0F2]/40 bg-[#070e1e]/90 p-6 sm:p-8 hud-panel">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#1e293b]">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2.5 py-0.5 rounded text-xs font-mono bg-[#35E0F2]/10 border border-[#35E0F2]/30 text-[#35E0F2]">
                  {mission.missionCode}
                </span>
                <span className="text-xs font-mono text-[#35F2B0] bg-[#35F2B0]/10 border border-[#35F2B0]/30 px-2 py-0.5 rounded">
                  {mission.status}
                </span>
                <span className="text-xs font-mono text-[#8EA8C1]">
                  {mission.destinationPlanet}
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold font-['Rajdhani'] text-[#E8F4FF]">
                {mission.name}
              </h1>
              <p className="text-base text-[#35E0F2] mt-1 font-medium">
                {mission.tagline}
              </p>
            </div>

            <div className="flex items-center gap-3">
              {mission.demoUrl && (
                <a
                  href={mission.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-lg bg-[#35E0F2] text-[#030712] text-xs font-mono font-bold tracking-wider uppercase hover:bg-[#35F2B0] transition-colors flex items-center gap-2 shadow-[0_0_15px_rgba(53,224,242,0.3)]"
                >
                  <ExternalLink className="w-4 h-4" />
                  Live Deployment
                </a>
              )}
              {mission.githubUrl && (
                <a
                  href={mission.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-lg bg-[#0e172e] border border-[#35E0F2]/30 text-xs font-mono text-[#E8F4FF] hover:border-[#35E0F2] hover:text-[#35E0F2] transition-colors flex items-center gap-2"
                >
                  <Github className="w-4 h-4" />
                  Source Code
                </a>
              )}
            </div>
          </div>

          {/* Operational Briefing */}
          <div className="mt-6 space-y-6">
            <div className="bg-[#050b18] p-5 rounded-xl border border-[#1e293b]">
              <h2 className="text-xs font-mono uppercase text-[#8EA8C1] mb-2 tracking-wider">
                Operational Overview
              </h2>
              <p className="text-base text-[#E8F4FF] leading-relaxed">
                {mission.description}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-[#050b18]/80 p-5 rounded-xl border border-[#1e293b]">
                <h3 className="text-xs font-mono uppercase text-[#FF4D67] mb-2 tracking-wider flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4" />
                  The Problem Solved
                </h3>
                <p className="text-sm text-[#E8F4FF] leading-relaxed">
                  {mission.problemSolved}
                </p>
              </div>

              <div className="bg-[#050b18]/80 p-5 rounded-xl border border-[#1e293b]">
                <h3 className="text-xs font-mono uppercase text-[#35F2B0] mb-2 tracking-wider flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  The Solution Architecture
                </h3>
                <p className="text-sm text-[#E8F4FF] leading-relaxed">
                  {mission.solution}
                </p>
              </div>
            </div>

            {/* Architecture Details */}
            <div className="bg-[#050b18]/80 p-5 rounded-xl border border-[#1e293b]">
              <h3 className="text-xs font-mono uppercase text-[#35E0F2] mb-2 tracking-wider flex items-center gap-1.5">
                <Layers className="w-4 h-4" />
                Technical Architecture Flow
              </h3>
              <p className="text-sm text-[#E8F4FF] leading-relaxed">
                {mission.architecture}
              </p>
            </div>

            {/* Technologies */}
            <div>
              <h3 className="text-xs font-mono uppercase text-[#8EA8C1] mb-3 tracking-wider">
                Integrated Systems & Technologies
              </h3>
              <div className="flex flex-wrap gap-2">
                {mission.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3.5 py-1.5 rounded-lg text-xs font-mono bg-[#0e1a38] border border-[#35E0F2]/30 text-[#35E0F2]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Key Features */}
            <div>
              <h3 className="text-xs font-mono uppercase text-[#8EA8C1] mb-3 tracking-wider">
                Mission Capability Manifest
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {mission.keyFeatures.map((feat, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-lg bg-[#0a1226] border border-[#1e293b] flex items-start gap-2.5"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#35F2B0] flex-shrink-0 mt-0.5" />
                    <span className="text-xs text-[#E8F4FF]">{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Challenges */}
            <div>
              <h3 className="text-xs font-mono uppercase text-[#FFB547] mb-3 tracking-wider">
                Overcome Technical Hurdles
              </h3>
              <div className="space-y-2.5">
                {mission.technicalChallenges.map((ch, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-[#080f21] border border-[#FFB547]/30 flex items-start gap-3"
                  >
                    <span className="w-5 h-5 rounded-full bg-[#FFB547]/20 text-[#FFB547] text-xs font-mono flex items-center justify-center flex-shrink-0">
                      {idx + 1}
                    </span>
                    <p className="text-xs text-[#E8F4FF] leading-relaxed">{ch}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
