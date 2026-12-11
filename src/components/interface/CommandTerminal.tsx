'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useCockpitStore } from '@/store/cockpitStore';
import {
  executeCommand,
  TerminalOutputLine,
  AVAILABLE_COMMANDS,
} from '@/lib/terminal/parser';
import { soundFx } from '@/lib/sound';
import { Terminal, X, CornerDownLeft, Sparkles } from 'lucide-react';

export function CommandTerminal() {
  const { terminalOpen, toggleTerminal } = useCockpitStore();
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState<number>(-1);
  const [outputLines, setOutputLines] = useState<TerminalOutputLine[]>([
    {
      id: 'init-1',
      type: 'system',
      text: 'COMMANDER OS // TERMINAL CONSOLE v4.2.0 [BRIDGE READY]',
    },
    {
      id: 'init-2',
      type: 'output',
      text: 'Type "help" to view operational commands or use Tab to autocomplete.',
    },
  ]);

  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Global backtick shortcut
  useEffect(() => {
    const handleGlobalKey = (e: KeyboardEvent) => {
      if (
        e.key === '`' &&
        !(
          e.target instanceof HTMLInputElement ||
          e.target instanceof HTMLTextAreaElement
        )
      ) {
        e.preventDefault();
        toggleTerminal();
        soundFx.playClick();
      }
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, [toggleTerminal]);

  // Focus input on open & auto-scroll
  useEffect(() => {
    if (terminalOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    }
  }, [terminalOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [outputLines]);

  if (!terminalOpen) return null;

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const trimmed = inputVal.trim();
      if (trimmed) {
        setHistory((prev) => [...prev, trimmed]);
        setHistoryIdx(-1);
        executeCommand(
          trimmed,
          (line) => setOutputLines((prev) => [...prev, line]),
          () => setOutputLines([])
        );
      }
      setInputVal('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIdx = historyIdx === -1 ? history.length - 1 : Math.max(0, historyIdx - 1);
      setHistoryIdx(nextIdx);
      setInputVal(history[nextIdx] || '');
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx === -1) return;
      const nextIdx = historyIdx + 1;
      if (nextIdx >= history.length) {
        setHistoryIdx(-1);
        setInputVal('');
      } else {
        setHistoryIdx(nextIdx);
        setInputVal(history[nextIdx] || '');
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const current = inputVal.trim().toLowerCase();
      if (!current) return;
      const match = AVAILABLE_COMMANDS.find((cmd) => cmd.startsWith(current));
      if (match) {
        setInputVal(match);
      }
    } else if (e.key === 'Escape') {
      toggleTerminal(false);
      soundFx.playClick();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command Terminal"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-2 sm:p-4 bg-black/60 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          toggleTerminal(false);
          soundFx.playClick();
        }
      }}
    >
      <div className="w-full max-w-2xl h-[450px] max-h-[85vh] flex flex-col rounded-xl overflow-hidden hud-panel hud-panel-active border border-[#35E0F2]/50 bg-[#040814]/95 text-[#E8F4FF] shadow-2xl shadow-[#35E0F2]/20 font-['JetBrains_Mono']">
        {/* Terminal Header */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-[#091124] border-b border-[#1e293b] select-none">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-[#35E0F2]" />
            <span className="text-xs font-bold text-[#E8F4FF] tracking-wider uppercase">
              COMMANDER BRIDGE // CLI TERMINAL
            </span>
            <span className="hidden sm:inline-block px-1.5 py-0.2 rounded text-[10px] bg-[#35E0F2]/10 border border-[#35E0F2]/30 text-[#35E0F2]">
              PRESS [~] OR [ESC] TO CLOSE
            </span>
          </div>

          <button
            onClick={() => {
              toggleTerminal(false);
              soundFx.playClick();
            }}
            className="p-1 rounded text-[#8EA8C1] hover:text-[#35E0F2] transition-colors"
            aria-label="Close terminal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Console Output Area */}
        <div
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-4 space-y-2 text-xs leading-relaxed relative"
        >
          <div className="scanlines absolute inset-0 pointer-events-none opacity-20" />
          {outputLines.map((line) => (
            <div
              key={line.id}
              className={`whitespace-pre-wrap font-mono ${
                line.type === 'input'
                  ? 'text-[#35E0F2] font-semibold'
                  : line.type === 'system'
                  ? 'text-[#FFB547]'
                  : line.type === 'error'
                  ? 'text-[#FF4D67]'
                  : line.type === 'success'
                  ? 'text-[#35F2B0]'
                  : 'text-[#8EA8C1]'
              }`}
            >
              {line.text}
            </div>
          ))}
        </div>

        {/* Input prompt */}
        <div className="flex items-center gap-2 px-4 py-3 bg-[#080f21] border-t border-[#1e293b]">
          <span className="text-xs font-bold text-[#35E0F2] font-mono select-none">
            COMMANDER@NEXUS:~$
          </span>
          <input
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type command ('help', 'skills', 'warp', etc.)..."
            className="flex-1 bg-transparent text-xs text-[#E8F4FF] focus:outline-none font-mono placeholder:text-[#8EA8C1]/40"
          />
          <button
            onClick={() => {
              const trimmed = inputVal.trim();
              if (trimmed) {
                setHistory((prev) => [...prev, trimmed]);
                setHistoryIdx(-1);
                executeCommand(
                  trimmed,
                  (line) => setOutputLines((prev) => [...prev, line]),
                  () => setOutputLines([])
                );
                setInputVal('');
              }
            }}
            className="p-1.5 rounded bg-[#35E0F2]/10 border border-[#35E0F2]/30 text-[#35E0F2] hover:bg-[#35E0F2]/20 transition-colors"
          >
            <CornerDownLeft className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
