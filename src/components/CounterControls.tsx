import { motion, useReducedMotion } from 'framer-motion';
import { Minus, RotateCcw } from 'lucide-react';
import { useState } from 'react';

interface CounterControlsProps {
  totalCount: number;
  onIncrement: () => void;
  onDecrement: () => void;
  onRequestReset: () => void;
}

export function CounterControls({
  totalCount,
  onIncrement,
  onDecrement,
  onRequestReset,
}: CounterControlsProps) {
  const prefersReducedMotion = useReducedMotion();
  const [pulseKey, setPulseKey] = useState(0);

  const handleTap = () => {
    setPulseKey((prev) => prev + 1);
    onIncrement();
  };

  return (
    <section
      aria-label="Counter controls"
      className="w-full flex flex-col items-center gap-6 px-5"
    >
      {/* Primary Increment (+1) Circular Button */}
      <div className="relative flex items-center justify-center">
        {/* Subtle Antique Gold Outer Halo */}
        <div
          className="absolute -inset-3 rounded-full border border-[var(--accent-gold)]/28 pointer-events-none"
          aria-hidden="true"
        />

        {/* Gentle Ripple Pulse on Tap */}
        {!prefersReducedMotion && pulseKey > 0 && (
          <motion.span
            key={pulseKey}
            initial={{ scale: 0.96, opacity: 0.38 }}
            animate={{ scale: 1.22, opacity: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="absolute inset-0 rounded-full border-2 border-[var(--accent-saffron)]/50 pointer-events-none"
            aria-hidden="true"
          />
        )}

        <motion.button
          type="button"
          onClick={handleTap}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
          transition={{ type: 'spring', stiffness: 520, damping: 28 }}
          aria-label="Increment chant count by one"
          className="relative w-40 h-40 sm:w-44 sm:h-44 rounded-full bg-[var(--accent-saffron)] hover:bg-[var(--accent-saffron-deep)] text-[#FFFDF8] shadow-[0_12px_30px_rgba(217,119,36,0.28),inset_0_2px_4px_rgba(255,255,255,0.24)] border-2 border-[#E69850]/60 flex flex-col items-center justify-center gap-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-saffron)]"
        >
          <span className="font-counter text-[38px] font-semibold leading-none tracking-tight">
            +1
          </span>
          <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#FFFDF8]/90">
            CHANT
          </span>
        </motion.button>
      </div>

      {/* Secondary Controls: Decrement (-1) and Reset */}
      <div className="flex items-center justify-center gap-4 w-full max-w-[280px]">
        <motion.button
          type="button"
          onClick={onDecrement}
          disabled={totalCount <= 0}
          whileTap={
            prefersReducedMotion || totalCount <= 0 ? undefined : { scale: 0.96 }
          }
          aria-label="Decrement chant count by one"
          className="flex-1 min-h-[48px] px-4 rounded-full bg-[var(--surface-beige)] border border-[var(--border-warm)] text-[var(--text-brown)] hover:bg-[var(--surface-beige-hover)] disabled:opacity-40 disabled:pointer-events-none flex items-center justify-center gap-1.5 text-[14px] font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-saffron)]"
        >
          <Minus className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
          <span>1</span>
        </motion.button>

        <motion.button
          type="button"
          onClick={onRequestReset}
          disabled={totalCount <= 0}
          whileTap={
            prefersReducedMotion || totalCount <= 0 ? undefined : { scale: 0.96 }
          }
          aria-label="Reset total chant count"
          className="flex-1 min-h-[48px] px-4 rounded-full bg-[var(--surface-beige)] border border-[var(--border-warm)] text-[var(--text-brown-muted)] hover:text-[var(--text-brown)] hover:bg-[var(--surface-beige-hover)] disabled:opacity-40 disabled:pointer-events-none flex items-center justify-center gap-1.5 text-[14px] font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-saffron)]"
        >
          <RotateCcw className="w-4 h-4" strokeWidth={1.85} aria-hidden="true" />
          <span>Reset</span>
        </motion.button>
      </div>
    </section>
  );
}
