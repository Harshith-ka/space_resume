import { create } from 'zustand';

export type CabinLighting = 'standard' | 'combat' | 'stealth' | 'low';
export type GraphicsQuality = 'low' | 'medium' | 'high';

export interface SystemAlert {
  active: boolean;
  code: string;
  title: string;
  message: string;
  actionText: string;
}

interface ShipTelemetry {
  powerOutput: number; // percentage (0 - 100)
  shieldIntegrity: number; // percentage
  engineLoad: number; // percentage
  cabinPressure: number; // atmospheres (1.02)
  coreTempKelvin: number; // K (420)
}

interface SettingsState {
  soundEnabled: boolean;
  cabinLighting: CabinLighting;
  graphicsQuality: GraphicsQuality;
  reducedMotion: boolean;
  simulationEventsEnabled: boolean;
  currentAlert: SystemAlert | null;
  telemetry: ShipTelemetry;

  setSoundEnabled: (enabled: boolean) => void;
  setCabinLighting: (mode: CabinLighting) => void;
  setGraphicsQuality: (quality: GraphicsQuality) => void;
  setReducedMotion: (enabled: boolean) => void;
  setSimulationEventsEnabled: (enabled: boolean) => void;
  triggerSimulatedAlert: (alert: SystemAlert) => void;
  resolveAlert: () => void;
  updateTelemetry: (partial: Partial<ShipTelemetry>) => void;
}

export const useSettingsStore = create<SettingsState>((set) => ({
  soundEnabled: false,
  cabinLighting: 'standard',
  graphicsQuality: 'high',
  reducedMotion: false,
  simulationEventsEnabled: true,
  currentAlert: null,
  telemetry: {
    powerOutput: 98.4,
    shieldIntegrity: 100,
    engineLoad: 34.2,
    cabinPressure: 1.01,
    coreTempKelvin: 418.5,
  },

  setSoundEnabled: (soundEnabled) => {
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('commander_sound', soundEnabled ? '1' : '0');
      } catch {
        // Ignore localStorage error
      }
    }
    set({ soundEnabled });
  },

  setCabinLighting: (cabinLighting) => set({ cabinLighting }),

  setGraphicsQuality: (graphicsQuality) => set({ graphicsQuality }),

  setReducedMotion: (reducedMotion) => set({ reducedMotion }),

  setSimulationEventsEnabled: (simulationEventsEnabled) =>
    set({ simulationEventsEnabled }),

  triggerSimulatedAlert: (alert) => set({ currentAlert: alert }),

  resolveAlert: () =>
    set((state) => ({
      currentAlert: null,
      telemetry: {
        ...state.telemetry,
        powerOutput: 99.2,
        shieldIntegrity: 100,
      },
    })),

  updateTelemetry: (partial) =>
    set((state) => ({
      telemetry: { ...state.telemetry, ...partial },
    })),
}));
