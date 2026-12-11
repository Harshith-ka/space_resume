import { describe, it, expect, vi } from 'vitest';
import { executeCommand, TerminalOutputLine } from '@/lib/terminal/parser';
import { useCockpitStore } from '@/store/cockpitStore';

describe('Command Terminal Parser', () => {
  it('executes help command and outputs available commands list', () => {
    const outputs: TerminalOutputLine[] = [];
    const addOutput = (line: TerminalOutputLine) => outputs.push(line);
    const clearTerminal = vi.fn();

    executeCommand('help', addOutput, clearTerminal);

    expect(outputs.length).toBeGreaterThanOrEqual(2);
    expect(outputs.some((o) => o.text.includes('Available Commands'))).toBe(true);
  });

  it('handles unknown command with informative error message', () => {
    const outputs: TerminalOutputLine[] = [];
    const addOutput = (line: TerminalOutputLine) => outputs.push(line);
    const clearTerminal = vi.fn();

    executeCommand('fly_away', addOutput, clearTerminal);

    expect(outputs.some((o) => o.type === 'error')).toBe(true);
    expect(outputs.find((o) => o.type === 'error')?.text).toContain('UNKNOWN COMMAND');
  });

  it('executes skills command and updates cockpit store activeModal', () => {
    const outputs: TerminalOutputLine[] = [];
    const addOutput = (line: TerminalOutputLine) => outputs.push(line);
    const clearTerminal = vi.fn();

    executeCommand('skills', addOutput, clearTerminal);

    expect(useCockpitStore.getState().activeModal).toBe('skills');
  });

  it('calls clearTerminal callback when clear command is issued', () => {
    const outputs: TerminalOutputLine[] = [];
    const addOutput = (line: TerminalOutputLine) => outputs.push(line);
    const clearTerminal = vi.fn();

    executeCommand('clear', addOutput, clearTerminal);

    expect(clearTerminal).toHaveBeenCalledTimes(1);
  });
});
