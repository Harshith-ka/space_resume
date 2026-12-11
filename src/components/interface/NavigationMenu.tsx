'use client';

import React from 'react';
import { useCockpitStore, ModalType, ConsoleView } from '@/store/cockpitStore';
import { soundFx } from '@/lib/sound';
import {
  Compass,
  Crosshair,
  Rocket,
  History,
  Radio,
  User,
  LayoutDashboard,
  type LucideIcon,
} from 'lucide-react';

interface NavItem {
  id: string;
  label: string;
  modal: ModalType;
  console: ConsoleView;
  icon: LucideIcon;
  accent: string;
}

const NAV_ITEMS: NavItem[] = [
  {
    id: 'cockpit',
    label: 'Bridge',
    modal: null,
    console: 'cockpit',
    icon: LayoutDashboard,
    accent: '#35E0F2',
  },
  {
    id: 'about',
    label: 'Personnel',
    modal: 'about',
    console: 'left',
    icon: User,
    accent: '#397BFF',
  },
  {
    id: 'skills',
    label: 'Skill Radar',
    modal: 'skills',
    console: 'center',
    icon: Crosshair,
    accent: '#35E0F2',
  },
  {
    id: 'missions',
    label: 'Missions',
    modal: 'missions',
    console: 'right',
    icon: Rocket,
    accent: '#FF4D67',
  },
  {
    id: 'history',
    label: 'Flight Log',
    modal: 'history',
    console: 'left',
    icon: History,
    accent: '#FFB547',
  },
  {
    id: 'comms',
    label: 'Comms',
    modal: 'comms',
    console: 'comms',
    icon: Radio,
    accent: '#35F2B0',
  },
  {
    id: 'starmap',
    label: 'Star Map',
    modal: 'starmap',
    console: 'starmap',
    icon: Compass,
    accent: '#F2D635',
  },
];

export function NavigationMenu() {
  const { activeModal, setActiveModal, setActiveConsole, resetToCockpit } =
    useCockpitStore();

  const handleNav = (item: NavItem) => {
    soundFx.playClick();
    if (item.id === 'cockpit') {
      resetToCockpit();
    } else {
      setActiveConsole(item.console);
      setActiveModal(item.modal);
    }
  };

  return (
    <nav
      aria-label="Ship console navigation"
      className="fixed bottom-3 sm:bottom-6 left-1/2 -translate-x-1/2 z-40 px-2 py-1.5 rounded-2xl bg-[#060c1c]/90 backdrop-blur-lg border border-[#35E0F2]/30 shadow-2xl shadow-[#35E0F2]/10 select-none flex items-center gap-1 sm:gap-2 max-w-[95vw] overflow-x-auto scrollbar-none"
    >
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const isActive =
          item.id === 'cockpit'
            ? activeModal === null
            : activeModal === item.modal;

        return (
          <button
            key={item.id}
            onClick={() => handleNav(item)}
            className={`px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-xl text-xs font-mono uppercase tracking-wider flex items-center gap-1.5 transition-all whitespace-nowrap ${
              isActive
                ? 'bg-[#35E0F2]/20 border border-[#35E0F2] text-[#E8F4FF] shadow-[0_0_15px_rgba(53,224,242,0.3)]'
                : 'border border-transparent text-[#8EA8C1] hover:text-[#E8F4FF] hover:border-[#1e293b] hover:bg-[#0f172a]'
            }`}
          >
            <Icon
              className="w-3.5 h-3.5"
              style={{ color: isActive ? item.accent : undefined }}
            />
            <span className="text-[11px] font-semibold">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
