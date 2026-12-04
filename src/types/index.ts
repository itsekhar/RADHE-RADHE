export interface MantraPreset {
  id: string;
  text: string;
  language: 'Hindi' | 'English' | 'Odia';
}

export interface DailyProgressState {
  /** Local calendar date in YYYY-MM-DD format */
  date: string;
  /** Number of chants completed on `date` */
  count: number;
}

export interface UserPreferences {
  hapticsEnabled: boolean;
  dailyTargetEnabled: boolean;
  dailyTarget: number;
}

export interface CounterStorageData {
  totalCount: number;
}

export interface MantraStorageData {
  currentMantra: string;
}
