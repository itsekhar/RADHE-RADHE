export type HapticPattern = 'increment' | 'decrement' | 'milestone' | 'reset';

const HAPTIC_PATTERNS: Record<HapticPattern, number | number[]> = {
  increment: 12,
  decrement: 8,
  milestone: [15, 45, 22],
  reset: [10, 30, 15],
};

/**
 * Checks whether the browser supports the Web Vibration API.
 */
export function isVibrationSupported(): boolean {
  return (
    typeof navigator !== 'undefined' &&
    typeof navigator.vibrate === 'function'
  );
}

/**
 * Triggers subtle haptic feedback when enabled and supported by the device/browser.
 */
export function triggerHaptic(pattern: HapticPattern, enabled: boolean): void {
  if (!enabled || !isVibrationSupported()) {
    return;
  }

  try {
    navigator.vibrate(HAPTIC_PATTERNS[pattern]);
  } catch {
    // Ignore environments where vibration is blocked
  }
}
