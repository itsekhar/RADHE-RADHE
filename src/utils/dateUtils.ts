/**
 * Returns the device's current local calendar date as YYYY-MM-DD.
 * Uses local year/month/day rather than UTC so day boundaries match the user's clock.
 */
export function getLocalDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Formats a YYYY-MM-DD local date key into a calm, readable label (e.g., "Today" or "Dec 4").
 */
export function formatDisplayDate(dateKey: string, now: Date = new Date()): string {
  if (dateKey === getLocalDateKey(now)) {
    return 'Today';
  }
  const [year, month, day] = dateKey.split('-').map(Number);
  if (!year || !month || !day) {
    return dateKey;
  }
  const parsed = new Date(year, month - 1, day);
  return parsed.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
  });
}
