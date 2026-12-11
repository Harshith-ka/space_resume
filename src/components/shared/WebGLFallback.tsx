'use client';

import React from 'react';
import { useCockpitStore } from '@/store/cockpitStore';
import { AlertTriangle, UserCheck, RefreshCw } from 'lucide-react';

export function WebGLFallback({ onRetry }: { onRetry?: () => void }) {
  const { toggleRecruiterMode } = useCockpitStore();

  return (
    <div className="w-full h-full min-h-[500px] flex flex-col items-center justify-center p-6 bg-[#030712] text-[#E8F4FF] cockpit-grid text-center">
      <div className="p-8 max-w-lg rounded-2xl border border-[#FFB547]/40 bg-[#070e1e]/90 shadow-2xl space-y-4">
        <div className="w-12 h-12 rounded-full bg-[#FFB547]/20 text-[#FFB547] flex items-center justify-center mx-auto">
          <AlertTriangle className="w-6 h-6" />
        </div>

        <h3 className="text-xl font-bold font-['Rajdhani'] text-[#FFB547] uppercase tracking-wider">
          3D GRAPHICS HARDWARE ACCELERATION OFFLINE
        </h3>

        <p className="text-xs text-[#8EA8C1] leading-relaxed">
          Your browser or display device has WebGL hardware acceleration disabled or context was interrupted. You can switch directly to Recruiter Mode to view the full interactive portfolio without 3D dependencies.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <button
            onClick={() => toggleRecruiterMode(true)}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#35E0F2] text-[#030712] text-xs font-mono font-bold tracking-wider uppercase hover:bg-[#35F2B0] transition-colors flex items-center justify-center gap-2"
          >
            <UserCheck className="w-4 h-4" />
            Switch to Recruiter Mode
          </button>

          {onRetry && (
            <button
              onClick={onRetry}
              className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-[#35E0F2]/40 text-[#35E0F2] text-xs font-mono hover:bg-[#35E0F2]/10 transition-colors flex items-center justify-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              Attempt Reconnection
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
