import { create } from 'zustand';
import { SkillItem, ProjectMission, resumeData } from '@/data/resume';

export type ConsoleView =
  | 'cockpit'
  | 'center'
  | 'left'
  | 'right'
  | 'overhead'
  | 'comms'
  | 'radar'
  | 'starmap';

export type ModalType =
  | 'about'
  | 'skills'
  | 'missions'
  | 'history'
  | 'comms'
  | 'diagnostics'
  | 'settings'
  | 'starmap'
  | 'missionDetail'
  | null;

export type BootState = 'loading' | 'booting' | 'ready';

interface CockpitState {
  bootState: BootState;
  bootProgress: number;
  bootMessage: string;
  activeConsole: ConsoleView;
  activeModal: ModalType;
  selectedSkill: SkillItem | null;
  selectedMission: ProjectMission | null;
  recruiterMode: boolean;
  terminalOpen: boolean;

  // Actions
  setBootProgress: (progress: number, message?: string) => void;
  setBootState: (state: BootState) => void;
  skipBoot: () => void;
  setActiveConsole: (console: ConsoleView) => void;
  setActiveModal: (modal: ModalType) => void;
  setSelectedSkill: (skill: SkillItem | null) => void;
  setSelectedMission: (mission: ProjectMission | null) => void;
  toggleRecruiterMode: (enabled?: boolean) => void;
  toggleTerminal: (open?: boolean) => void;
  resetToCockpit: () => void;
}

export const useCockpitStore = create<CockpitState>((set) => ({
  bootState: 'loading',
  bootProgress: 15,
  bootMessage: 'INITIALIZING FLIGHT SYSTEMS',
  activeConsole: 'cockpit',
  activeModal: null,
  selectedSkill: null,
  selectedMission: resumeData.missions[0] || null,
  recruiterMode: false,
  terminalOpen: false,

  setBootProgress: (progress, message) =>
    set((state) => ({
      bootProgress: progress,
      bootMessage: message ?? state.bootMessage,
    })),

  setBootState: (bootState) => set({ bootState }),

  skipBoot: () =>
    set({
      bootState: 'ready',
      bootProgress: 100,
      bootMessage: 'FLIGHT SYSTEMS ONLINE // READY',
    }),

  setActiveConsole: (activeConsole) => set({ activeConsole }),

  setActiveModal: (activeModal) => set({ activeModal }),

  setSelectedSkill: (selectedSkill) => set({ selectedSkill }),

  setSelectedMission: (selectedMission) => set({ selectedMission }),

  toggleRecruiterMode: (enabled) =>
    set((state) => ({
      recruiterMode: enabled !== undefined ? enabled : !state.recruiterMode,
    })),

  toggleTerminal: (open) =>
    set((state) => ({
      terminalOpen: open !== undefined ? open : !state.terminalOpen,
    })),

  resetToCockpit: () =>
    set({
      activeConsole: 'cockpit',
      activeModal: null,
    }),
}));
