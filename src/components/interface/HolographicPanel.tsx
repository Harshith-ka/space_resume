'use client';

import React, { useEffect } from 'react';
import { X, Maximize2, Minimize2 } from 'lucide-react';
import { soundFx } from '@/lib/sound';

interface HolographicPanelProps {
  title: string;
  subtitle?: string;
  badge?: string;
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  maxWidth?: string;
  accentColor?: string;
}

export function HolographicPanel({
  title,
  subtitle,
  badge = 'SYS // 01',
  isOpen,
  onClose,
  children,
  maxWidth = 'max-w-4xl',
  accentColor = '#35E0F2',
}: HolographicPanelProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
        soundFx.playClick();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-md animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
          soundFx.playClick();
        }
      }}
    >
      <div
        className={`relative w-full ${maxWidth} max-h-[90vh] flex flex-col rounded-xl overflow-hidden hud-panel hud-panel-active border border-[#35E0F2]/40 bg-[#070d19]/95 text-[#E8F4FF] shadow-2xl shadow-[#35E0F2]/10`}
        style={{ borderColor: `${accentColor}66` }}
      >
        {/* Top telemetry bar */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-[#1e293b] bg-[#0b1329]/80 select-none">
          <div className="flex items-center gap-3">
            <span
              className="px-2 py-0.5 text-[11px] font-mono tracking-widest uppercase rounded bg-[#35E0F2]/10 border border-[#35E0F2]/30 text-[#35E0F2]"
              style={{ color: accentColor, borderColor: `${accentColor}44` }}
            >
              {badge}
            </span>
            <div>
              <h2 className="text-base sm:text-lg font-bold tracking-wider uppercase font-['Rajdhani'] flex items-center gap-2">
                {title}
              </h2>
              {subtitle && (
                <p className="text-xs text-[#8EA8C1] font-mono">{subtitle}</p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden sm:inline-block text-[11px] font-mono text-[#8EA8C1]/60 px-2">
              [ESC TO DOCK]
            </span>
            <button
              onClick={() => {
                soundFx.playClick();
                onClose();
              }}
              className="p-1.5 rounded-lg border border-[#35E0F2]/30 text-[#8EA8C1] hover:text-[#35E0F2] hover:border-[#35E0F2] hover:bg-[#35E0F2]/10 transition-colors"
              aria-label="Close panel"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Panel Content with Sci-Fi styled scroll */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 relative">
          <div className="scanlines absolute inset-0 pointer-events-none opacity-20" />
          <div className="relative z-10">{children}</div>
        </div>

        {/* Bottom Sci-Fi Status Strip */}
        <div className="flex items-center justify-between px-4 py-2 border-t border-[#1e293b] bg-[#050b18]/90 text-[10px] font-mono text-[#8EA8C1] select-none">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#35F2B0] animate-pulse" />
              HUD PROTOCOL ACTIVE
            </span>
            <span className="hidden sm:inline">DATA STREAM: SECURE</span>
          </div>
          <div>ENCRYPTION: QUANTUM-256</div>
        </div>
      </div>
    </div>
  );
}
