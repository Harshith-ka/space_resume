'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ContactFormSchema, ContactFormData } from '@/lib/validation/contactSchema';
import { resumeData } from '@/data/resume';
import { soundFx } from '@/lib/sound';
import {
  Send,
  Radio,
  Mail,
  Download,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Terminal,
} from 'lucide-react';
import { Github, Linkedin } from '@/components/shared/BrandIcons';

export function Communications() {
  const [transmitting, setTransmitting] = useState(false);
  const [transmissionSuccess, setTransmissionSuccess] = useState(false);
  const [transmissionError, setTransmissionError] = useState<string | null>(null);
  const [transmissionId, setTransmissionId] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(ContactFormSchema),
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
      honeypot: '',
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    setTransmitting(true);
    setTransmissionError(null);
    soundFx.playTransmission();

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to dispatch transmission.');
      }

      setTransmissionSuccess(true);
      setTransmissionId(result.transmissionId || 'TX-ACK-OK');
      soundFx.playRadarPing();
      reset();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Subspace signal lost.';
      setTransmissionError(msg);
      soundFx.playAlert();
    } finally {
      setTransmitting(false);
    }
  };

  const mailtoFallback = `mailto:${resumeData.profile.contact.email}?subject=Mission Inquiry: Commander OS`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Transmission Channels & Quick Links */}
        <div className="lg:col-span-4 rounded-xl border border-[#35E0F2]/30 bg-[#091124]/90 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-[#1e293b] pb-2">
            <span className="text-xs font-mono text-[#35E0F2] uppercase tracking-wider flex items-center gap-1.5">
              <Radio className="w-4 h-4 text-[#35F2B0] animate-pulse" />
              Subspace Transceiver
            </span>
            <span className="w-2 h-2 rounded-full bg-[#35F2B0]" />
          </div>

          <p className="text-xs text-[#8EA8C1] leading-relaxed">
            Direct communication array calibrated. Submissions are encrypted and relayed directly to the Commander&apos;s command desk.
          </p>

          <div className="space-y-2 pt-2">
            <a
              href={`mailto:${resumeData.profile.contact.email}`}
              onClick={() => soundFx.playClick()}
              className="p-3 rounded-lg bg-[#050b18] border border-[#1e293b] text-xs font-mono text-[#E8F4FF] hover:border-[#35E0F2] hover:text-[#35E0F2] flex items-center justify-between transition-colors"
            >
              <span className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#35E0F2]" />
                Direct Email Channel
              </span>
              <span className="text-[10px] text-[#8EA8C1]">OPEN</span>
            </a>

            <a
              href={resumeData.profile.contact.github}
              target="_blank"
              rel="noreferrer"
              onClick={() => soundFx.playClick()}
              className="p-3 rounded-lg bg-[#050b18] border border-[#1e293b] text-xs font-mono text-[#E8F4FF] hover:border-[#35E0F2] hover:text-[#35E0F2] flex items-center justify-between transition-colors"
            >
              <span className="flex items-center gap-2">
                <Github className="w-4 h-4 text-[#35E0F2]" />
                GitHub Orbital Repo
              </span>
              <span className="text-[10px] text-[#8EA8C1]">LINK</span>
            </a>

            <a
              href={resumeData.profile.contact.linkedin}
              target="_blank"
              rel="noreferrer"
              onClick={() => soundFx.playClick()}
              className="p-3 rounded-lg bg-[#050b18] border border-[#1e293b] text-xs font-mono text-[#E8F4FF] hover:border-[#35E0F2] hover:text-[#35E0F2] flex items-center justify-between transition-colors"
            >
              <span className="flex items-center gap-2">
                <Linkedin className="w-4 h-4 text-[#35E0F2]" />
                LinkedIn Terminal
              </span>
              <span className="text-[10px] text-[#8EA8C1]">LINK</span>
            </a>

            <a
              href={resumeData.profile.contact.resumePdfUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => soundFx.playClick()}
              className="p-3 rounded-lg bg-[#35E0F2]/10 border border-[#35E0F2]/40 text-xs font-mono text-[#35E0F2] hover:bg-[#35E0F2] hover:text-[#030712] flex items-center justify-between transition-colors font-semibold"
            >
              <span className="flex items-center gap-2">
                <Download className="w-4 h-4" />
                Download Resume (PDF)
              </span>
              <span className="text-[10px]">PULL</span>
            </a>
          </div>
        </div>

        {/* Right: Interactive Transmission Form */}
        <div className="lg:col-span-8 rounded-xl border border-[#35E0F2]/30 bg-[#070e1e]/95 p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-[#1e293b] pb-3">
            <h3 className="text-lg font-bold font-['Rajdhani'] text-[#E8F4FF] flex items-center gap-2">
              <Terminal className="w-4 h-4 text-[#35E0F2]" />
              Transmit Priority Dispatch
            </h3>
            <span className="text-[11px] font-mono text-[#8EA8C1]">
              FREQ: 1420.405 MHz (HYDROGEN LINE)
            </span>
          </div>

          {transmissionSuccess ? (
            <div className="p-6 rounded-xl bg-[#050b18] border border-[#35F2B0]/40 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#35F2B0]/20 text-[#35F2B0] flex items-center justify-center mx-auto shadow-[0_0_20px_#35F2B0]">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-xl font-bold font-['Rajdhani'] text-[#35F2B0] tracking-wide">
                  TRANSMISSION SUCCESSFUL
                </h4>
                <p className="text-xs font-mono text-[#8EA8C1] mt-1">
                  ACK ID: {transmissionId} // Subspace relay confirmed delivery to Commander desk.
                </p>
              </div>

              {/* Animated Waveform */}
              <div className="flex items-center justify-center gap-1 h-8 py-1">
                {[4, 12, 24, 18, 28, 14, 22, 10, 26, 8, 16, 4].map((h, i) => (
                  <span
                    key={i}
                    style={{ height: `${h}px` }}
                    className="w-1 bg-[#35F2B0] rounded-full animate-pulse"
                  />
                ))}
              </div>

              <button
                onClick={() => {
                  setTransmissionSuccess(false);
                  soundFx.playClick();
                }}
                className="px-4 py-2 rounded-lg bg-[#0e1a38] border border-[#35E0F2]/40 text-xs font-mono text-[#35E0F2] hover:bg-[#35E0F2]/20 transition-colors"
              >
                Send Another Transmission
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              {/* Honeypot hidden input */}
              <input
                type="text"
                {...register('honeypot')}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[11px] font-mono uppercase text-[#8EA8C1] block">
                    Your Name / Callsign
                  </label>
                  <input
                    type="text"
                    {...register('name')}
                    placeholder="e.g. Commander Sarah / Recruiter"
                    className="w-full px-3.5 py-2 rounded-lg bg-[#050b18] border border-[#1e293b] text-sm text-[#E8F4FF] focus:outline-none focus:border-[#35E0F2] transition-colors placeholder:text-[#8EA8C1]/40"
                  />
                  {errors.name && (
                    <p className="text-[11px] text-[#FF4D67] font-mono">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-mono uppercase text-[#8EA8C1] block">
                    Transmission Return Email
                  </label>
                  <input
                    type="email"
                    {...register('email')}
                    placeholder="name@company.com"
                    className="w-full px-3.5 py-2 rounded-lg bg-[#050b18] border border-[#1e293b] text-sm text-[#E8F4FF] focus:outline-none focus:border-[#35E0F2] transition-colors placeholder:text-[#8EA8C1]/40"
                  />
                  {errors.email && (
                    <p className="text-[11px] text-[#FF4D67] font-mono">
                      {errors.email.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-mono uppercase text-[#8EA8C1] block">
                  Subject / Mission Objective
                </label>
                <input
                  type="text"
                  {...register('subject')}
                  placeholder="e.g. Senior Frontend / Full Stack Architecture Role"
                  className="w-full px-3.5 py-2 rounded-lg bg-[#050b18] border border-[#1e293b] text-sm text-[#E8F4FF] focus:outline-none focus:border-[#35E0F2] transition-colors placeholder:text-[#8EA8C1]/40"
                />
                {errors.subject && (
                  <p className="text-[11px] text-[#FF4D67] font-mono">
                    {errors.subject.message}
                  </p>
                )}
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-mono uppercase text-[#8EA8C1] block">
                  Payload Message
                </label>
                <textarea
                  rows={4}
                  {...register('message')}
                  placeholder="Provide project specs, mission requirements, or interview details..."
                  className="w-full px-3.5 py-2 rounded-lg bg-[#050b18] border border-[#1e293b] text-sm text-[#E8F4FF] focus:outline-none focus:border-[#35E0F2] transition-colors placeholder:text-[#8EA8C1]/40 resize-none"
                />
                {errors.message && (
                  <p className="text-[11px] text-[#FF4D67] font-mono">
                    {errors.message.message}
                  </p>
                )}
              </div>

              {transmissionError && (
                <div className="p-3 rounded-lg bg-[#FF4D67]/10 border border-[#FF4D67]/40 text-xs text-[#FF4D67] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                    <span>{transmissionError}</span>
                  </div>
                  <a
                    href={mailtoFallback}
                    className="underline font-mono text-[#E8F4FF] hover:text-[#35E0F2]"
                  >
                    Open Mail Client
                  </a>
                </div>
              )}

              <button
                type="submit"
                disabled={transmitting}
                className="w-full py-3 rounded-lg bg-[#35E0F2] text-[#030712] text-xs font-mono font-bold tracking-wider uppercase hover:bg-[#35F2B0] disabled:opacity-50 transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(53,224,242,0.4)]"
              >
                {transmitting ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    ENCRYPTING & BROADCASTING SUBSPACE PACKETS...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    BROADCAST TRANSMISSION
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
