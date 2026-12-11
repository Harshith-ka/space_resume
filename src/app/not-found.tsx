import React from 'react';
import Link from 'next/link';
import { Compass, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#030712] text-[#E8F4FF] flex flex-col items-center justify-center p-6 text-center cockpit-grid">
      <div className="max-w-md p-8 rounded-2xl border border-[#FF4D67]/40 bg-[#070e1e]/90 shadow-2xl space-y-5">
        <div className="w-16 h-16 rounded-full bg-[#FF4D67]/20 text-[#FF4D67] flex items-center justify-center mx-auto shadow-[0_0_20px_#FF4D67]">
          <Compass className="w-8 h-8" />
        </div>

        <div>
          <div className="text-xs font-mono text-[#FF4D67] uppercase tracking-widest">
            ERROR 404 // COORDINATES UNKNOWN
          </div>
          <h1 className="text-3xl font-bold font-['Rajdhani'] text-[#E8F4FF] mt-1">
            SECTOR UNCHARTED
          </h1>
          <p className="text-xs text-[#8EA8C1] mt-2 leading-relaxed">
            The requested subspace coordinates or mission dossier do not exist in the shipboard navigation archives.
          </p>
        </div>

        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#35E0F2] text-[#030712] text-xs font-mono font-bold uppercase tracking-wider hover:bg-[#35F2B0] transition-colors shadow-[0_0_15px_rgba(53,224,242,0.3)]"
        >
          <ArrowLeft className="w-4 h-4" />
          RETURN TO COMMANDER BRIDGE
        </Link>
      </div>
    </main>
  );
}
