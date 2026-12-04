import type {
  CounterStorageData,
  DailyProgressState,
  MantraPreset,
  MantraStorageData,
  UserPreferences,
} from '../types';
import { getLocalDateKey } from './dateUtils';

export const DEFAULT_MANTRA = 'राधे राधे';

export const DEFAULT_DAILY_TARGET = 108;

export const STORAGE_KEYS = {
  COUNTER: 'radhe_radhe_counter_v1',
  MANTRA: 'radhe_radhe_mantra_v1',
  DAILY: 'radhe_radhe_daily_v1',
  PREFERENCES: 'radhe_radhe_preferences_v1',
} as const;

export const MANTRA_PRESETS: MantraPreset[] = [
  { id: 'hi-radhe', text: 'राधे राधे', language: 'Hindi' },
  { id: 'hi-krishna', text: 'जय श्री कृष्ण', language: 'Hindi' },
  { id: 'hi-hare', text: 'हरे कृष्ण हरे कृष्ण', language: 'Hindi' },
  { id: 'hi-shiva', text: 'ॐ नमः शिवाय', language: 'Hindi' },
  { id: 'en-radhe', text: 'Radhe Radhe', language: 'English' },
  { id: 'en-hare', text: 'Hare Krishna', language: 'English' },
  { id: 'en-shiva', text: 'Om Namah Shivaya', language: 'English' },
  { id: 'en-ram', text: 'Jai Shri Ram', language: 'English' },
  { id: 'or-radhe', text: 'ରାଧେ ରାଧେ', language: 'Odia' },
  { id: 'or-krishna', text: 'ଜୟ ଶ୍ରୀ କୃଷ୍ଣ', language: 'Odia' },
  { id: 'or-hare', text: 'ହରେ କୃଷ୍ଣ', language: 'Odia' },
  { id: 'or-shiva', text: 'ଓଁ ନମଃ ଶିବାୟ', language: 'Odia' },
];

export const DEFAULT_PREFERENCES: UserPreferences = {
  hapticsEnabled: true,
  dailyTargetEnabled: true,
  dailyTarget: DEFAULT_DAILY_TARGET,
};

function isStorageAvailable(): boolean {
  try {
    return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
  } catch {
    return false;
  }
}

export function safeReadStorage<T>(
  key: string,
  fallback: T,
  validate: (parsed: unknown) => T | null,
): T {
  if (!isStorageAvailable()) {
    return fallback;
  }

  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) {
      return fallback;
    }
    const parsed: unknown = JSON.parse(raw);
    const validated = validate(parsed);
    return validated ?? fallback;
  } catch {
    return fallback;
  }
}

export function safeWriteStorage<T>(key: string, value: T): void {
  if (!isStorageAvailable()) {
    return;
  }

  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota or private-browsing storage errors gracefully
  }
}

export function validateCounterData(parsed: unknown): CounterStorageData | null {
  if (typeof parsed !== 'object' || parsed === null) {
    return null;
  }
  const candidate = parsed as Record<string, unknown>;
  if (
    typeof candidate.totalCount !== 'number' ||
    !Number.isFinite(candidate.totalCount) ||
    candidate.totalCount < 0
  ) {
    return null;
  }
  return { totalCount: Math.floor(candidate.totalCount) };
}

export function validateMantraData(parsed: unknown): MantraStorageData | null {
  if (typeof parsed !== 'object' || parsed === null) {
    return null;
  }
  const candidate = parsed as Record<string, unknown>;
  if (typeof candidate.currentMantra !== 'string') {
    return null;
  }
  const trimmed = candidate.currentMantra.trim();
  if (!trimmed) {
    return null;
  }
  return { currentMantra: trimmed };
}

export function validateDailyData(
  parsed: unknown,
  todayKey: string = getLocalDateKey(),
): DailyProgressState | null {
  if (typeof parsed !== 'object' || parsed === null) {
    return null;
  }
  const candidate = parsed as Record<string, unknown>;
  if (typeof candidate.date !== 'string') {
    return null;
  }
  if (
    typeof candidate.count !== 'number' ||
    !Number.isFinite(candidate.count) ||
    candidate.count < 0
  ) {
    return null;
  }
  // Automatically start a new daily count when the local date has changed
  if (candidate.date !== todayKey) {
    return { date: todayKey, count: 0 };
  }
  return { date: todayKey, count: Math.floor(candidate.count) };
}

export function validatePreferencesData(parsed: unknown): UserPreferences | null {
  if (typeof parsed !== 'object' || parsed === null) {
    return null;
  }
  const candidate = parsed as Record<string, unknown>;
  const hapticsEnabled =
    typeof candidate.hapticsEnabled === 'boolean'
      ? candidate.hapticsEnabled
      : DEFAULT_PREFERENCES.hapticsEnabled;
  const dailyTargetEnabled =
    typeof candidate.dailyTargetEnabled === 'boolean'
      ? candidate.dailyTargetEnabled
      : DEFAULT_PREFERENCES.dailyTargetEnabled;
  const dailyTarget =
    typeof candidate.dailyTarget === 'number' &&
    Number.isFinite(candidate.dailyTarget) &&
    candidate.dailyTarget >= 1 &&
    candidate.dailyTarget <= 100000
      ? Math.floor(candidate.dailyTarget)
      : DEFAULT_PREFERENCES.dailyTarget;

  return {
    hapticsEnabled,
    dailyTargetEnabled,
    dailyTarget,
  };
}
