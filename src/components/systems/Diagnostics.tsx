'use client';

import React, { useState } from 'react';
import { useSettingsStore, SystemAlert } from '@/store/settingsStore';
import { useNavigationStore } from '@/store/navigationStore';
import { soundFx } from '@/lib/sound';
import {
  Activity,
  Shield,
  Zap,
  Gauge,
  AlertTriangle,
  CheckCircle2,
  RefreshCw,
  Sliders,
} from 'lucide-react';

export function Diagnostics() {
  const {
    telemetry,
    currentAlert,
    triggerSimulatedAlert,
    resolveAlert,
    simulationEventsEnabled,
    setSimulationEventsEnabled,
    cabinLighting,
    setCabinLighting,
  } = useSettingsStore();

  const { velocity, currentDestination } = useNavigationStore();
  const [recalibrating, setRecalibrating] = useState(false);

  const handleSimulateAlert = () => {
    soundFx.playAlert();
    triggerSimulatedAlert({
      active: true,
      code: 'ERR-749',
      title: 'SHIELD HARMONICS DRIFT DETECTED',
      message: 'Plasma resonance fluctuation in forward deflector array. Shield integrity compromised by 14%.',
      actionText: 'RECALIBRATE DEFLECTOR ARRAY',
    });
  };

  const handleRecalibrate = () => {
    setRecalibrating(true);
    soundFx.playRadarPing();

    setTimeout(() => {
      resolveAlert();
      setRecalibrating(false);
      soundFx.playTransmission();
    }, 1500);
  };

  return (
    <div className="space-y-6">
      {/* Alert Banner if active */}
      {currentAlert && (
        <div className="p-4 rounded-xl border border-[#FF4D67] bg-[#FF4D67]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-pulse">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-[#FF4D67] flex-shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-mono uppercase text-[#FF4D67] font-bold tracking-wider">
                [{currentAlert.code}] // {currentAlert.title}
              </div>
              <p className="text-xs text-[#E8F4FF] mt-1">{currentAlert.message}</p>
            </div>
          </div>

          <button
            onClick={handleRecalibrate}
            disabled={recalibrating}
            className="px-4 py-2 rounded-lg bg-[#FF4D67] text-white text-xs font-mono font-bold tracking-wider uppercase hover:bg-[#FF4D67]/90 transition-all flex items-center justify-center gap-2 whitespace-nowrap shadow-[0_0_15px_#FF4D67]"
          >
            {recalibrating ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                RECALIBRATING...
              </>
            ) : (
              currentAlert.actionText
            )}
          </button>
        </div>
      )}

      {/* Core Telemetry Meters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl border border-[#35E0F2]/30 bg-[#070e1e]/90">
          <div className="flex items-center justify-between text-xs font-mono text-[#8EA8C1] mb-2">
            <span className="flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-[#35E0F2]" />
              REACTOR CORE
            </span>
            <span className="text-[#35E0F2] font-bold">{telemetry.powerOutput}%</span>
          </div>
          <div className="w-full h-2 rounded-full bg-[#101b33] overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#397BFF] to-[#35E0F2] rounded-full transition-all duration-500"
              style={{ width: `${telemetry.powerOutput}%` }}
            />
          </div>
          <div className="text-[10px] font-mono text-[#8EA8C1] mt-2">
            QUANTUM SINGULARITY OUTPUT
          </div>
        </div>

        <div className="p-4 rounded-xl border border-[#35E0F2]/30 bg-[#070e1e]/90">
          <div className="flex items-center justify-between text-xs font-mono text-[#8EA8C1] mb-2">
            <span className="flex items-center gap-1.5">
              <Shield className="w-4 h-4 text-[#35F2B0]" />
              DEFLECTOR SHIELDS
            </span>
            <span className="text-[#35F2B0] font-bold">{telemetry.shieldIntegrity}%</span>
          </div>
          <div className="w-full h-2 rounded-full bg-[#101b33] overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#35F2B0] to-[#35E0F2] rounded-full transition-all duration-500"
              style={{ width: `${telemetry.shieldIntegrity}%` }}
            />
          </div>
          <div className="text-[10px] font-mono text-[#8EA8C1] mt-2">
            FORWARD BULKHEAD GRID
          </div>
        </div>

        <div className="p-4 rounded-xl border border-[#35E0F2]/30 bg-[#070e1e]/90">
          <div className="flex items-center justify-between text-xs font-mono text-[#8EA8C1] mb-2">
            <span className="flex items-center gap-1.5">
              <Gauge className="w-4 h-4 text-[#FFB547]" />
              CRUISE VELOCITY
            </span>
            <span className="text-[#FFB547] font-bold">{velocity.toLocaleString()} KM/S</span>
          </div>
          <div className="w-full h-2 rounded-full bg-[#101b33] overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#FFB547] to-[#FF4D67] rounded-full transition-all duration-500"
              style={{ width: `${Math.min(100, (velocity / 20000) * 100)}%` }}
            />
          </div>
          <div className="text-[10px] font-mono text-[#8EA8C1] mt-2">
            DESTINATION: {currentDestination.toUpperCase()}
          </div>
        </div>

        <div className="p-4 rounded-xl border border-[#35E0F2]/30 bg-[#070e1e]/90">
          <div className="flex items-center justify-between text-xs font-mono text-[#8EA8C1] mb-2">
            <span className="flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-[#35E0F2]" />
              CORE TEMPERATURE
            </span>
            <span className="text-[#35E0F2] font-bold">{telemetry.coreTempKelvin} K</span>
          </div>
          <div className="w-full h-2 rounded-full bg-[#101b33] overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#35E0F2] to-[#397BFF] rounded-full"
              style={{ width: '42%' }}
            />
          </div>
          <div className="text-[10px] font-mono text-[#8EA8C1] mt-2">
            PRESSURE: {telemetry.cabinPressure} ATM
          </div>
        </div>
      </div>

      {/* Subsystems Status Matrix */}
      <div className="rounded-xl border border-[#35E0F2]/30 bg-[#070e1e]/90 p-5 space-y-4">
        <h4 className="text-xs font-mono uppercase text-[#8EA8C1] tracking-wider border-b border-[#1e293b] pb-2">
          Diagnostic System Verification Checklist
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs font-mono">
          <div className="p-3 rounded-lg bg-[#050b18] border border-[#1e293b] flex items-center justify-between">
            <span className="text-[#8EA8C1]">NAVIGATION</span>
            <span className="text-[#35F2B0] font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> ONLINE
            </span>
          </div>
          <div className="p-3 rounded-lg bg-[#050b18] border border-[#1e293b] flex items-center justify-between">
            <span className="text-[#8EA8C1]">RADAR SENSORS</span>
            <span className="text-[#35F2B0] font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> ACTIVE
            </span>
          </div>
          <div className="p-3 rounded-lg bg-[#050b18] border border-[#1e293b] flex items-center justify-between">
            <span className="text-[#8EA8C1]">ENGINE HYPERDRIVE</span>
            <span className="text-[#35E0F2] font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> STANDBY
            </span>
          </div>
          <div className="p-3 rounded-lg bg-[#050b18] border border-[#1e293b] flex items-center justify-between">
            <span className="text-[#8EA8C1]">SUBSPACE COMMS</span>
            <span className="text-[#35F2B0] font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> CONNECTED
            </span>
          </div>
        </div>
      </div>

      {/* Simulation Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl border border-[#1e293b] bg-[#050b18]">
        <div className="space-y-1">
          <div className="text-xs font-mono font-bold text-[#E8F4FF] flex items-center gap-2">
            <Sliders className="w-4 h-4 text-[#35E0F2]" />
            Simulation Environment Controls
          </div>
          <p className="text-[11px] text-[#8EA8C1]">
            Trigger simulated space anomalies to test cockpit recalibration protocols.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleSimulateAlert}
            className="px-3.5 py-1.5 rounded-lg border border-[#FFB547]/50 bg-[#FFB547]/10 text-xs font-mono text-[#FFB547] hover:bg-[#FFB547]/20 transition-colors"
          >
            Trigger Anomaly Alert
          </button>
          <button
            onClick={() => {
              const next =
                cabinLighting === 'standard'
                  ? 'combat'
                  : cabinLighting === 'combat'
                  ? 'stealth'
                  : 'standard';
              setCabinLighting(next);
              soundFx.playClick();
            }}
            className="px-3.5 py-1.5 rounded-lg border border-[#35E0F2]/40 bg-[#0e1a38] text-xs font-mono text-[#35E0F2] hover:bg-[#35E0F2]/20 transition-colors"
          >
            Cabin Lighting: {cabinLighting.toUpperCase()}
          </button>
        </div>
      </div>
    </div>
  );
}
