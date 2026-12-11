import { create } from 'zustand';

export type Destination =
  | 'Earth' // About
  | 'Mercury' // Skills
  | 'Mars' // Projects
  | 'Jupiter' // Experience
  | 'Saturn' // Education
  | 'Neptune'; // Contact

export interface DestinationInfo {
  id: Destination;
  label: string;
  section: string;
  sector: string;
  distanceAU: string;
  coordinates: { x: number; y: number; z: number };
  color: string;
  description: string;
}

export const DESTINATIONS: Record<Destination, DestinationInfo> = {
  Earth: {
    id: 'Earth',
    label: 'TERRA PRIME',
    section: 'about',
    sector: 'Sector 001 // Sol Core',
    distanceAU: '0.00 AU',
    coordinates: { x: 0, y: 0, z: -10 },
    color: '#397BFF',
    description: 'Commander Bio, Philosophy & Background Profile',
  },
  Mercury: {
    id: 'Mercury',
    label: 'MERCURY HUB',
    section: 'skills',
    sector: 'Sector 002 // Inner Grid',
    distanceAU: '0.39 AU',
    coordinates: { x: -8, y: 3, z: -14 },
    color: '#35E0F2',
    description: 'Radar Sensor Array & Technical Skills Grid',
  },
  Mars: {
    id: 'Mars',
    label: 'ARES OUTPOST',
    section: 'missions',
    sector: 'Sector 003 // Frontier Colony',
    distanceAU: '1.52 AU',
    coordinates: { x: 9, y: -2, z: -16 },
    color: '#FF4D67',
    description: 'Mission Archives & Engineering Projects',
  },
  Jupiter: {
    id: 'Jupiter',
    label: 'JOVIAN DOCKS',
    section: 'history',
    sector: 'Sector 004 // Heavy Industries',
    distanceAU: '5.20 AU',
    coordinates: { x: 12, y: 6, z: -25 },
    color: '#FFB547',
    description: 'Chronological Flight History & Career Milestones',
  },
  Saturn: {
    id: 'Saturn',
    label: 'SATURN RING ACADEMY',
    section: 'education',
    sector: 'Sector 005 // Ring Research',
    distanceAU: '9.58 AU',
    coordinates: { x: -14, y: -5, z: -30 },
    color: '#F2D635',
    description: 'Academic Degrees, Credentials & Certifications',
  },
  Neptune: {
    id: 'Neptune',
    label: 'NEPTUNE COMM ARRAY',
    section: 'comms',
    sector: 'Sector 006 // Outer Reach',
    distanceAU: '30.05 AU',
    coordinates: { x: 0, y: -8, z: -38 },
    color: '#35F2B0',
    description: 'Secure Communications Array & Transmission Link',
  },
};

interface NavigationState {
  currentDestination: Destination;
  warpActive: boolean;
  warpStage: 'idle' | 'charging' | 'tunnel' | 'arrived';
  velocity: number;
  shipHeading: number;

  setDestination: (dest: Destination) => void;
  triggerWarp: (target: Destination, onComplete?: () => void) => void;
  cancelWarp: () => void;
}

export const useNavigationStore = create<NavigationState>((set, get) => ({
  currentDestination: 'Earth',
  warpActive: false,
  warpStage: 'idle',
  velocity: 4200,
  shipHeading: 124.8,

  setDestination: (currentDestination) => set({ currentDestination }),

  triggerWarp: (target, onComplete) => {
    if (get().warpActive) return;

    // Stage 1: Charging
    set({
      warpActive: true,
      warpStage: 'charging',
      velocity: 18500,
    });

    // Stage 2: Hyperspace tunnel
    const timer1 = setTimeout(() => {
      set({
        warpStage: 'tunnel',
        velocity: 299792, // Lightspeed
      });
    }, 1000);

    // Stage 3: Deceleration & Arrived
    const timer2 = setTimeout(() => {
      set({
        currentDestination: target,
        warpStage: 'arrived',
        velocity: 5400,
      });

      const timer3 = setTimeout(() => {
        set({
          warpActive: false,
          warpStage: 'idle',
        });
        if (onComplete) onComplete();
      }, 700);

      return () => clearTimeout(timer3);
    }, 2800);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  },

  cancelWarp: () =>
    set({
      warpActive: false,
      warpStage: 'idle',
      velocity: 4200,
    }),
}));
