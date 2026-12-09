import type { AppState } from '../types';

export const STORAGE_KEY = 'social-unlock-portfolio-v2';

export const DEFAULT_STATE: AppState = {
  lang: 'en',
  page: 'discover',
  filter: 'all',
  groups: [],
  gifts: [],
};

export function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const saved = JSON.parse(raw);
    if (saved && Array.isArray(saved.groups) && Array.isArray(saved.gifts)) {
      return {
        ...DEFAULT_STATE,
        ...saved,
        page: 'discover',
      };
    }
  } catch {
    // Ignore storage read errors
  }
  return DEFAULT_STATE;
}

export function saveState(state: AppState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage write errors
  }
}
