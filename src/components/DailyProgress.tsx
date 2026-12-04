import { motion, useReducedMotion } from 'framer-motion';
import { Check } from 'lucide-react';
import { formatDisplayDate } from '../utils/dateUtils';

interface DailyProgressProps {
  todayCount: number;
  todayDate: string;
  targetEnabled: boolean;
  dailyTarget: number;
  onOpenSettings: () => void;
}

export function DailyProgress({
  todayCount,
  todayDate,
  targetEnabled,
  dailyTarget,
  onOpenSettings,
}: DailyProgressProps) {
  const prefersReducedMotion = useReducedMotion();
  const safeTarget = Math.max(1, dailyTarget);
  const progressRatio = targetEnabled
    ? Math.min(1, todayCount / safeTarget)
    : 0;
  const targetReached = targetEnabled && todayCount >= safeTarget;
  const dateLabel = formatDisplayDate(todayDate);

  return (
    <section
      aria-label="Daily Jaap progress"
      className="safe-bottom w-full max-w-[360px] mx-auto px-5"
    >
      <button
        type="button"
        onClick={onOpenSettings}
        aria-label={`Daily Jaap for ${dateLabel}: ${todayCount}${targetEnabled ? ` of ${safeTarget}` : ''}. Tap to customize daily target`}
        className="w-full rounded-2xl bg-[var(--surface-card)]/85 border border-[var(--border-warm)] px-4 py-3 text-left hover:border-[var(--accent-gold)]/50 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-saffron)]"
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-[12px] font-medium uppercase tracking-[0.12em] text-[var(--text-brown-muted)]">
              Daily Jaap
            </span>
            <span className="text-[11px] text-[var(--text-brown-subtle)]">
              • {dateLabel}
            </span>
          </div>

          <div className="flex items-center gap-1.5 font-counter text-[14px] font-semibold text-[var(--text-brown)]">
            <span>{todayCount.toLocaleString()}</span>
            {targetEnabled && (
              <span className="text-[var(--text-brown-subtle)] font-normal">
                / {safeTarget.toLocaleString()}
              </span>
            )}
            {targetReached && (
              <span
                className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[var(--accent-saffron-soft)] text-[var(--accent-saffron-deep)]"
                aria-label="Daily target reached"
              >
                <Check className="w-3 h-3" strokeWidth={2.5} />
              </span>
            )}
          </div>
        </div>

        {targetEnabled && (
          <div
            className="mt-2.5 h-1.5 w-full rounded-full bg-[var(--surface-beige)] overflow-hidden"
            role="progressbar"
            aria-valuenow={Math.min(todayCount, safeTarget)}
            aria-valuemin={0}
            aria-valuemax={safeTarget}
          >
            <motion.div
              className="h-full rounded-full bg-[var(--accent-saffron)]"
              initial={false}
              animate={{ width: `${Math.round(progressRatio * 100)}%` }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.28, ease: 'easeOut' }
              }
            />
          </div>
        )}
      </button>
    </section>
  );
}
