import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Pencil } from 'lucide-react';

interface CounterDisplayProps {
  mantra: string;
  totalCount: number;
  onEditMantra: () => void;
}

function getMantraSizeClass(text: string): string {
  const len = Array.from(text).length;
  if (len <= 14) return 'text-[32px] sm:text-[36px] leading-[1.35]';
  if (len <= 26) return 'text-[26px] sm:text-[30px] leading-[1.38]';
  return 'text-[22px] sm:text-[25px] leading-[1.42]';
}

export function CounterDisplay({
  mantra,
  totalCount,
  onEditMantra,
}: CounterDisplayProps) {
  const prefersReducedMotion = useReducedMotion();
  const completedMalas = Math.floor(totalCount / 108);

  return (
    <section
      aria-label="Current mantra and chant count"
      className="w-full flex flex-col items-center text-center px-5"
    >
      {/* Mantra Display */}
      <button
        type="button"
        onClick={onEditMantra}
        aria-label={`Current mantra: ${mantra}. Tap to change mantra`}
        className="group max-w-full px-5 py-3 rounded-2xl bg-[var(--surface-card)]/75 border border-[var(--border-warm)] shadow-[0_2px_14px_rgba(58,38,24,0.04)] hover:border-[var(--accent-gold)]/50 active:scale-[0.99] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-saffron)]"
      >
        <div className="flex items-center justify-center gap-2">
          <span
            dir="auto"
            className={`font-mantra font-medium text-[var(--text-brown)] break-words ${getMantraSizeClass(mantra)}`}
          >
            {mantra}
          </span>
          <Pencil
            className="w-3.5 h-3.5 text-[var(--text-brown-subtle)] group-hover:text-[var(--accent-saffron)] transition-colors shrink-0 mt-0.5"
            strokeWidth={1.8}
            aria-hidden="true"
          />
        </div>
      </button>

      {/* Ornamental Divider */}
      <div
        className="my-5 flex items-center gap-3 w-36"
        aria-hidden="true"
      >
        <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[var(--accent-gold)]/45" />
        <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-gold)]/70" />
        <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[var(--accent-gold)]/45" />
      </div>

      {/* Counter Display */}
      <div className="relative flex flex-col items-center justify-center py-2">
        <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--text-brown-muted)] mb-1.5">
          TOTAL CHANTS
        </span>

        <div
          className="relative min-h-[82px] flex items-center justify-center"
          aria-live="polite"
          aria-atomic="true"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={totalCount}
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0.45, y: 6, scale: 0.97 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? undefined
                  : { opacity: 0, y: -6, scale: 0.98 }
              }
              transition={{ duration: 0.16, ease: 'easeOut' }}
              className="font-counter text-[68px] sm:text-[76px] font-semibold tracking-tight leading-none text-[var(--text-brown)] select-none"
            >
              {totalCount.toLocaleString()}
            </motion.span>
          </AnimatePresence>
        </div>

        {/* Subtle Mala Milestone Info */}
        <div className="h-6 mt-2 flex items-center justify-center">
          {completedMalas > 0 && (
            <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[12px] font-medium text-[var(--accent-saffron-deep)] bg-[var(--accent-saffron-soft)] border border-[var(--accent-saffron)]/15">
              {completedMalas} {completedMalas === 1 ? 'Mala' : 'Malas'} (108)
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
