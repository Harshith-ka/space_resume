import { useCockpitStore } from '@/store/cockpitStore';
import { useNavigationStore, Destination } from '@/store/navigationStore';
import { useSettingsStore } from '@/store/settingsStore';
import { resumeData } from '@/data/resume';
import { soundFx } from '@/lib/sound';

export interface TerminalOutputLine {
  id: string;
  type: 'input' | 'output' | 'system' | 'error' | 'success';
  text: string;
}

export const AVAILABLE_COMMANDS = [
  'help',
  'about',
  'skills',
  'projects',
  'experience',
  'education',
  'contact',
  'radar',
  'starmap',
  'diagnostics',
  'warp',
  'clear',
  'resume',
  'recruiter',
  'lighting',
  'sound',
  'home',
] as const;

export function executeCommand(
  rawInput: string,
  addOutput: (line: TerminalOutputLine) => void,
  clearTerminal: () => void
): void {
  const trimmed = rawInput.trim();
  if (!trimmed) return;

  const parts = trimmed.split(' ').filter(Boolean);
  const command = parts[0].toLowerCase();
  const args = parts.slice(1);

  // Echo command
  addOutput({
    id: `cmd-${Date.now()}-${Math.random()}`,
    type: 'input',
    text: `COMMANDER@NEXUS:~$ ${trimmed}`,
  });

  const cockpit = useCockpitStore.getState();
  const navigation = useNavigationStore.getState();
  const settings = useSettingsStore.getState();

  soundFx.playClick();

  switch (command) {
    case 'help':
      addOutput({
        id: `out-${Date.now()}-1`,
        type: 'system',
        text: 'COMMANDER OS // ONBOARD COMMAND INTERPRETER v4.2.0',
      });
      addOutput({
        id: `out-${Date.now()}-2`,
        type: 'output',
        text: 'Available Commands:\n' +
          '  about        - View Commander personnel dossier & bio\n' +
          '  skills       - Open Holographic Radar skills sensor\n' +
          '  projects     - Access Mission Archives & technical systems\n' +
          '  experience   - Read chronological Flight History timeline\n' +
          '  education    - Display Flight Academy credentials\n' +
          '  contact      - Open Subspace Communications terminal\n' +
          '  radar        - Engage primary 360° radar sweep\n' +
          '  starmap      - Open Star Map planetary navigation\n' +
          '  diagnostics  - Run shipboard diagnostic system check\n' +
          '  warp [dest]  - Initiate hyperdrive (Earth, Mars, Jupiter, etc.)\n' +
          '  lighting     - Toggle cabin lighting (standard, combat, stealth)\n' +
          '  sound        - Toggle audio synthesizer (on/off)\n' +
          '  recruiter    - Toggle 2D accessible Recruiter Mode\n' +
          '  resume       - Download official Commander Resume (PDF)\n' +
          '  home         - Recenter camera to main cockpit bridge\n' +
          '  clear        - Clear terminal history',
      });
      break;

    case 'about':
      cockpit.setActiveConsole('left');
      cockpit.setActiveModal('about');
      addOutput({
        id: `out-${Date.now()}`,
        type: 'success',
        text: `ACCESSED: Personnel dossier for ${resumeData.profile.name} [${resumeData.profile.callsign}].`,
      });
      break;

    case 'skills':
    case 'radar':
      cockpit.setActiveConsole('center');
      cockpit.setActiveModal('skills');
      soundFx.playRadarPing();
      addOutput({
        id: `out-${Date.now()}`,
        type: 'success',
        text: `RADAR ENGAGED: Scanning ${resumeData.skills.length} technical competencies across 5 telemetry sectors.`,
      });
      break;

    case 'projects':
    case 'missions':
      cockpit.setActiveConsole('right');
      cockpit.setActiveModal('missions');
      addOutput({
        id: `out-${Date.now()}`,
        type: 'success',
        text: `ARCHIVES OPENED: ${resumeData.missions.length} active interstellar missions catalogued.`,
      });
      break;

    case 'experience':
    case 'history':
      cockpit.setActiveConsole('left');
      cockpit.setActiveModal('history');
      addOutput({
        id: `out-${Date.now()}`,
        type: 'success',
        text: `FLIGHT LOG LOADED: Stardates 2019 - Present retrieved.`,
      });
      break;

    case 'education':
      cockpit.setActiveConsole('left');
      cockpit.setActiveModal('about');
      addOutput({
        id: `out-${Date.now()}`,
        type: 'success',
        text: `ACADEMY RECORDS: Retrieved ${resumeData.education.length} certified academic credentials.`,
      });
      break;

    case 'contact':
    case 'comms':
      cockpit.setActiveConsole('comms');
      cockpit.setActiveModal('comms');
      soundFx.playTransmission();
      addOutput({
        id: `out-${Date.now()}`,
        type: 'success',
        text: `SUBSPACE LINK OPENED: Communications channel tuned to ${resumeData.profile.contact.email}.`,
      });
      break;

    case 'starmap':
      cockpit.setActiveModal('starmap');
      addOutput({
        id: `out-${Date.now()}`,
        type: 'system',
        text: `STAR MAP DISPLAYED: 6 planetary waypoints available for immediate warp jump.`,
      });
      break;

    case 'diagnostics':
      cockpit.setActiveModal('diagnostics');
      addOutput({
        id: `out-${Date.now()}`,
        type: 'system',
        text: `DIAGNOSTICS ONLINE: Reactor Core 98.4% // Shields 100% // All systems NOMINAL.`,
      });
      break;

    case 'warp': {
      const targetArg = args[0]
        ? args[0].charAt(0).toUpperCase() + args[0].slice(1).toLowerCase()
        : 'Mars';

      const validDestinations: Destination[] = [
        'Earth',
        'Mercury',
        'Mars',
        'Jupiter',
        'Saturn',
        'Neptune',
      ];

      const match = validDestinations.find(
        (d) => d.toLowerCase() === targetArg.toLowerCase()
      );

      const target = match || 'Mars';
      soundFx.playWarp();
      addOutput({
        id: `out-${Date.now()}`,
        type: 'system',
        text: `HYPERDRIVE CHARGING // JUMP VECTOR CALCULATED FOR: ${target.toUpperCase()}...`,
      });

      navigation.triggerWarp(target, () => {
        addOutput({
          id: `out-${Date.now()}-done`,
          type: 'success',
          text: `WARP DROP SUCCESSFUL: Now in orbit around ${target}.`,
        });
      });
      break;
    }

    case 'lighting': {
      const mode = args[0]?.toLowerCase();
      if (mode === 'combat' || mode === 'stealth' || mode === 'standard' || mode === 'low') {
        settings.setCabinLighting(mode);
        addOutput({
          id: `out-${Date.now()}`,
          type: 'success',
          text: `CABIN LIGHTING SET TO: ${mode.toUpperCase()} MODE.`,
        });
      } else {
        const nextMode = settings.cabinLighting === 'standard' ? 'combat' : settings.cabinLighting === 'combat' ? 'stealth' : 'standard';
        settings.setCabinLighting(nextMode);
        addOutput({
          id: `out-${Date.now()}`,
          type: 'output',
          text: `CABIN LIGHTING TOGGLED TO: ${nextMode.toUpperCase()} (Available: standard, combat, stealth, low)`,
        });
      }
      break;
    }

    case 'sound': {
      const state = args[0]?.toLowerCase();
      const enable = state === 'on' || state === 'true' || state === '1' ? true : state === 'off' ? false : !settings.soundEnabled;
      settings.setSoundEnabled(enable);
      addOutput({
        id: `out-${Date.now()}`,
        type: 'output',
        text: `AUDIO SYNTHESIZER: ${enable ? 'ONLINE [ENABLED]' : 'OFFLINE [MUTED]'}`,
      });
      break;
    }

    case 'recruiter':
      cockpit.toggleRecruiterMode();
      addOutput({
        id: `out-${Date.now()}`,
        type: 'system',
        text: `RECRUITER MODE: Toggled 2D accessible portfolio interface.`,
      });
      break;

    case 'resume':
      if (typeof window !== 'undefined') {
        window.open(resumeData.profile.contact.resumePdfUrl, '_blank');
      }
      addOutput({
        id: `out-${Date.now()}`,
        type: 'success',
        text: `TRANSMITTING RESUME PDF: ${resumeData.profile.name} - Resume.pdf`,
      });
      break;

    case 'home':
      cockpit.resetToCockpit();
      addOutput({
        id: `out-${Date.now()}`,
        type: 'system',
        text: `CAMERA RECENTERED: Seated pilot bridge perspective restored.`,
      });
      break;

    case 'clear':
      clearTerminal();
      break;

    default:
      addOutput({
        id: `out-${Date.now()}`,
        type: 'error',
        text: `UNKNOWN COMMAND: "${command}". Type "help" for a list of available ship commands.`,
      });
      break;
  }
}
