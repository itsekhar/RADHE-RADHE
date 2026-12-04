import { useCallback } from 'react';
import type { MantraStorageData } from '../types';
import {
  DEFAULT_MANTRA,
  STORAGE_KEYS,
  validateMantraData,
} from '../utils/storage';
import { useLocalStorage } from './useLocalStorage';

const INITIAL_MANTRA: MantraStorageData = {
  currentMantra: DEFAULT_MANTRA,
};

export function useMantra() {
  const [mantraData, setMantraData] = useLocalStorage<MantraStorageData>(
    STORAGE_KEYS.MANTRA,
    INITIAL_MANTRA,
    validateMantraData,
  );

  const saveMantra = useCallback(
    (rawText: string): boolean => {
      const trimmed = rawText.trim();
      if (!trimmed) {
        return false;
      }
      setMantraData({ currentMantra: trimmed });
      return true;
    },
    [setMantraData],
  );

  const resetMantra = useCallback(() => {
    setMantraData({ currentMantra: DEFAULT_MANTRA });
  }, [setMantraData]);

  return {
    mantra: mantraData.currentMantra,
    saveMantra,
    resetMantra,
  };
}
