import { useCallback, useEffect, useRef, useState } from 'react';
import { safeReadStorage, safeWriteStorage } from '../utils/storage';

/**
 * Persists a validated value in localStorage with immediate writes,
 * safe fallback on invalid/missing data, and cross-tab synchronization.
 */
export function useLocalStorage<T>(
  key: string,
  defaultValue: T,
  validate: (parsed: unknown) => T | null,
): [T, (value: T | ((prev: T) => T)) => void] {
  const validateRef = useRef(validate);
  validateRef.current = validate;

  const [storedValue, setStoredValue] = useState<T>(() =>
    safeReadStorage(key, defaultValue, validate),
  );

  const latestRef = useRef<T>(storedValue);
  latestRef.current = storedValue;

  const setValue = useCallback(
    (valueOrUpdater: T | ((prev: T) => T)) => {
      const next =
        typeof valueOrUpdater === 'function'
          ? (valueOrUpdater as (prev: T) => T)(latestRef.current)
          : valueOrUpdater;

      latestRef.current = next;
      safeWriteStorage(key, next);
      setStoredValue(next);
    },
    [key],
  );

  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key !== key) {
        return;
      }
      if (event.newValue === null) {
        latestRef.current = defaultValue;
        setStoredValue(defaultValue);
        return;
      }
      try {
        const parsed: unknown = JSON.parse(event.newValue);
        const validated = validateRef.current(parsed);
        if (validated !== null) {
          latestRef.current = validated;
          setStoredValue(validated);
        }
      } catch {
        // Ignore malformed external updates
      }
    };

    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, [key, defaultValue]);

  return [storedValue, setValue];
}
