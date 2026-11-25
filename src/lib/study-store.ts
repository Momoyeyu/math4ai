import { useSyncExternalStore } from 'react';

const storageKey = 'aimath-exam:v1:solved';
const updatedEvent = 'aimath-progress';

function subscribe(listener: () => void) {
  window.addEventListener('storage', listener);
  window.addEventListener(updatedEvent, listener);
  return () => {
    window.removeEventListener('storage', listener);
    window.removeEventListener(updatedEvent, listener);
  };
}

function read() {
  try { return localStorage.getItem(storageKey) ?? ''; } catch { return ''; }
}

function parse(snapshot: string): string[] {
  try {
    const records: unknown = JSON.parse(snapshot);
    return Array.isArray(records)
      ? records.filter((record): record is string => typeof record === 'string')
      : [];
  } catch {
    return [];
  }
}

export function useSolved() {
  return parse(useSyncExternalStore(subscribe, read, () => ''));
}

export function toggleSolved(id: string) {
  const solved = new Set(parse(read()));
  if (solved.has(id)) solved.delete(id);
  else solved.add(id);
  localStorage.setItem(storageKey, JSON.stringify([...solved]));
  window.dispatchEvent(new Event(updatedEvent));
}
