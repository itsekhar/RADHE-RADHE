import { useCallback, useEffect } from 'react';
import type {
  CounterStorageData,
  DailyProgressState,
  UserPreferences,
} from '../types';
import { getLocalDateKey } from '../utils/dateUtils';
import { triggerHaptic } from '../utils/haptics';
import {
  DEFAULT_PREFERENCES,
  STORAGE_KEYS,
  validateCounterData,
  validateDailyData,
  validatePreferencesData,
} from '../utils/storage';
import { useLocalStorage } from './useLocalStorage';

const INITIAL_COUNTER: CounterStorageData = { totalCount: 0 };

function getInitialDaily(): DailyProgressState {
  return { date: getLocalDateKey(), count: 0 };
}

export function useCounter() {
  const [counterData, setCounterData] = useLocalStorage<CounterStorageData>(
    STORAGE_KEYS.COUNTER,
    INITIAL_COUNTER,
    validateCounterData,
  );

  const [dailyData, setDailyData] = useLocalStorage<DailyProgressState>(
    STORAGE_KEYS.DAILY,
    getInitialDaily(),
    (parsed) => validateDailyData(parsed, getLocalDateKey()),
  );

  const [preferences, setPreferences] = useLocalStorage<UserPreferences>(
    STORAGE_KEYS.PREFERENCES,
    DEFAULT_PREFERENCES,
    validatePreferencesData,
  );

  // Sync daily count automatically if the local calendar date changes while app is open
  const syncDailyDate = useCallback(() => {
    const todayKey = getLocalDateKey();
    if (dailyData.date !== todayKey) {
      setDailyData({ date: todayKey, count: 0 });
    }
  }, [dailyData.date, setDailyData]);

  useEffect(() => {
    syncDailyDate();

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        syncDailyDate();
      }
    };

    window.addEventListener('focus', syncDailyDate);
    document.addEventListener('visibilitychange', handleVisibility);
    const intervalId = window.setInterval(syncDailyDate, 30_000);

    return () => {
      window.removeEventListener('focus', syncDailyDate);
      document.removeEventListener('visibilitychange', handleVisibility);
      window.clearInterval(intervalId);
    };
  }, [syncDailyDate]);

  const todayKey = getLocalDateKey();
  const todayCount = dailyData.date === todayKey ? dailyData.count : 0;

  const increment = useCallback(() => {
    const currentDate = getLocalDateKey();
    const nextTotal = counterData.totalCount + 1;
    const currentTodayCount =
      dailyData.date === currentDate ? dailyData.count : 0;
    const nextTodayCount = currentTodayCount + 1;

    setCounterData({ totalCount: nextTotal });
    setDailyData({ date: currentDate, count: nextTodayCount });

    const hitMala = nextTotal > 0 && nextTotal % 108 === 0;
    const hitDailyTarget =
      preferences.dailyTargetEnabled &&
      nextTodayCount === preferences.dailyTarget;

    triggerHaptic(
      hitMala || hitDailyTarget ? 'milestone' : 'increment',
      preferences.hapticsEnabled,
    );
  }, [
    counterData.totalCount,
    dailyData.count,
    dailyData.date,
    preferences.dailyTarget,
    preferences.dailyTargetEnabled,
    preferences.hapticsEnabled,
    setCounterData,
    setDailyData,
  ]);

  const decrement = useCallback(() => {
    if (counterData.totalCount <= 0) {
      return;
    }

    const currentDate = getLocalDateKey();
    const nextTotal = Math.max(0, counterData.totalCount - 1);
    const nextTodayCount =
      dailyData.date === currentDate ? Math.max(0, dailyData.count - 1) : 0;

    setCounterData({ totalCount: nextTotal });
    setDailyData({ date: currentDate, count: nextTodayCount });

    triggerHaptic('decrement', preferences.hapticsEnabled);
  }, [
    counterData.totalCount,
    dailyData.count,
    dailyData.date,
    preferences.hapticsEnabled,
    setCounterData,
    setDailyData,
  ]);

  const resetTotal = useCallback(() => {
    setCounterData({ totalCount: 0 });
    triggerHaptic('reset', preferences.hapticsEnabled);
  }, [preferences.hapticsEnabled, setCounterData]);

  const updatePreferences = useCallback(
    (patch: Partial<UserPreferences>) => {
      setPreferences((prev) => ({
        ...prev,
        ...patch,
      }));
    },
    [setPreferences],
  );

  return {
    totalCount: counterData.totalCount,
    todayCount,
    todayDate: todayKey,
    preferences,
    increment,
    decrement,
    resetTotal,
    updatePreferences,
  };
}
