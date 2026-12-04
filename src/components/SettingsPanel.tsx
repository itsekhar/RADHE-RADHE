import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ChevronRight,
  Info,
  RotateCcw,
  Share,
  Sparkles,
  Target,
  Vibrate,
  Volume2,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type { UserPreferences } from '../types';
import { isVibrationSupported } from '../utils/haptics';
import { LotusIcon } from './LotusIcon';

interface SettingsPanelProps {
  isOpen: boolean;
  mantra: string;
  totalCount: number;
  preferences: UserPreferences;
  onUpdatePreferences: (patch: Partial<UserPreferences>) => void;
  onOpenMantraEditor: () => void;
  onRequestReset: () => void;
  onClose: () => void;
}

const TARGET_PRESETS = [54, 108, 216, 1008];

export function SettingsPanel({
  isOpen,
  mantra,
  totalCount,
  preferences,
  onUpdatePreferences,
  onOpenMantraEditor,
  onRequestReset,
  onClose,
}: SettingsPanelProps) {
  const prefersReducedMotion = useReducedMotion();
  const [customTargetInput, setCustomTargetInput] = useState(
    String(preferences.dailyTarget),
  );
  const vibrationSupported = isVibrationSupported();

  useEffect(() => {
    if (isOpen) {
      setCustomTargetInput(String(preferences.dailyTarget));
    }
  }, [isOpen, preferences.dailyTarget]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleCustomTargetChange = (raw: string) => {
    setCustomTargetInput(raw);
    const parsed = Number.parseInt(raw, 10);
    if (Number.isFinite(parsed) && parsed >= 1 && parsed <= 100000) {
      onUpdatePreferences({ dailyTarget: parsed });
    }
  };

  const handleTargetBlur = () => {
    const parsed = Number.parseInt(customTargetInput, 10);
    if (!Number.isFinite(parsed) || parsed < 1) {
      setCustomTargetInput(String(preferences.dailyTarget));
    } else {
      const clamped = Math.min(100000, Math.floor(parsed));
      setCustomTargetInput(String(clamped));
      onUpdatePreferences({ dailyTarget: clamped });
    }
  };

  const isStandalone =
    typeof window !== 'undefined' &&
    (window.matchMedia?.('(display-mode: standalone)').matches ||
      (window.navigator as (Navigator & { standalone?: boolean }) | undefined)
        ?.standalone === true);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 flex items-end sm:items-center justify-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby="settings-dialog-title"
        >
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#2C1B0E]/40 backdrop-blur-[2px]"
          />

          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 36 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 28 }
            }
            transition={{ duration: 0.24, ease: 'easeOut' }}
            className="relative z-10 w-full max-w-[440px] max-h-[90dvh] rounded-t-3xl sm:rounded-3xl bg-[var(--bg-ivory)] border border-[var(--border-warm)] shadow-[0_-12px_40px_rgba(44,27,14,0.16)] flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="px-5 pt-5 pb-3.5 border-b border-[var(--border-warm)] flex items-center justify-between bg-[var(--surface-card)]">
              <h2
                id="settings-dialog-title"
                className="font-display text-[20px] font-semibold text-[var(--text-brown)]"
              >
                Settings
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close settings"
                className="w-10 h-10 rounded-full flex items-center justify-center text-[var(--text-brown-muted)] hover:bg-[var(--surface-beige)] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-saffron)]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto spiritual-scroll px-5 py-4 space-y-4">
              {/* Edit Mantra */}
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenMantraEditor();
                }}
                className="w-full rounded-2xl bg-[var(--surface-card)] border border-[var(--border-warm)] p-4 flex items-center justify-between gap-3 hover:border-[var(--accent-gold)]/50 transition-colors cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-saffron)]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[var(--accent-saffron-soft)] text-[var(--accent-saffron-deep)] flex items-center justify-center shrink-0">
                    <Sparkles className="w-5 h-5" strokeWidth={1.8} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[14px] font-semibold text-[var(--text-brown)]">
                      Edit Mantra
                    </div>
                    <div
                      dir="auto"
                      className="font-mantra text-[14px] text-[var(--text-brown-muted)] truncate mt-0.5"
                    >
                      {mantra}
                    </div>
                  </div>
                </div>
                <ChevronRight
                  className="w-4 h-4 text-[var(--text-brown-subtle)] shrink-0"
                  aria-hidden="true"
                />
              </button>

              {/* Daily Target */}
              <div className="rounded-2xl bg-[var(--surface-card)] border border-[var(--border-warm)] p-4 space-y-3.5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[var(--surface-beige)] text-[var(--text-brown)] flex items-center justify-center shrink-0">
                      <Target className="w-5 h-5" strokeWidth={1.8} />
                    </div>
                    <div>
                      <div className="text-[14px] font-semibold text-[var(--text-brown)]">
                        Daily Target
                      </div>
                      <div className="text-[12px] text-[var(--text-brown-muted)]">
                        Track your daily Jaap sankalpa
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={preferences.dailyTargetEnabled}
                    aria-label="Toggle daily target"
                    onClick={() =>
                      onUpdatePreferences({
                        dailyTargetEnabled: !preferences.dailyTargetEnabled,
                      })
                    }
                    className={`relative w-12 h-7 rounded-full transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-saffron)] ${
                      preferences.dailyTargetEnabled
                        ? 'bg-[var(--accent-saffron)]'
                        : 'bg-[var(--surface-beige-hover)]'
                    }`}
                  >
                    <span
                      className={`block w-5 h-5 rounded-full bg-[#FFFDF8] shadow-sm transition-transform ${
                        preferences.dailyTargetEnabled
                          ? 'translate-x-6'
                          : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                {preferences.dailyTargetEnabled && (
                  <div className="pt-2 border-t border-[var(--border-warm)] space-y-3">
                    <div className="flex flex-wrap gap-2">
                      {TARGET_PRESETS.map((preset) => {
                        const active = preferences.dailyTarget === preset;
                        return (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => {
                              setCustomTargetInput(String(preset));
                              onUpdatePreferences({ dailyTarget: preset });
                            }}
                            className={`min-h-[38px] px-3.5 rounded-xl font-counter text-[13px] font-medium border transition-colors cursor-pointer ${
                              active
                                ? 'bg-[var(--accent-saffron-soft)] border-[var(--accent-saffron)] text-[var(--accent-saffron-deep)]'
                                : 'bg-[var(--bg-ivory)] border-[var(--border-warm)] text-[var(--text-brown-muted)] hover:text-[var(--text-brown)]'
                            }`}
                          >
                            {preset}
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <label
                        htmlFor="daily-target-custom"
                        className="text-[13px] text-[var(--text-brown-muted)]"
                      >
                        Custom target
                      </label>
                      <input
                        id="daily-target-custom"
                        type="number"
                        inputMode="numeric"
                        min={1}
                        max={100000}
                        value={customTargetInput}
                        onChange={(e) =>
                          handleCustomTargetChange(e.target.value)
                        }
                        onBlur={handleTargetBlur}
                        className="w-28 min-h-[40px] px-3 rounded-xl bg-[var(--bg-ivory)] border border-[var(--border-warm)] focus:border-[var(--accent-saffron)] focus:outline-none text-right font-counter text-[15px] font-medium text-[var(--text-brown)]"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Haptic Feedback */}
              <div className="rounded-2xl bg-[var(--surface-card)] border border-[var(--border-warm)] p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[var(--surface-beige)] text-[var(--text-brown)] flex items-center justify-center shrink-0">
                      <Vibrate className="w-5 h-5" strokeWidth={1.8} />
                    </div>
                    <div>
                      <div className="text-[14px] font-semibold text-[var(--text-brown)]">
                        Haptic Feedback
                      </div>
                      <div className="text-[12px] text-[var(--text-brown-muted)]">
                        {vibrationSupported
                          ? 'Gentle vibration on each chant'
                          : 'Not supported by this browser'}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={preferences.hapticsEnabled}
                    aria-label="Toggle haptic feedback"
                    onClick={() =>
                      onUpdatePreferences({
                        hapticsEnabled: !preferences.hapticsEnabled,
                      })
                    }
                    className={`relative w-12 h-7 rounded-full transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-saffron)] ${
                      preferences.hapticsEnabled
                        ? 'bg-[var(--accent-saffron)]'
                        : 'bg-[var(--surface-beige-hover)]'
                    }`}
                  >
                    <span
                      className={`block w-5 h-5 rounded-full bg-[#FFFDF8] shadow-sm transition-transform ${
                        preferences.hapticsEnabled
                          ? 'translate-x-6'
                          : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </div>

              {/* Volume Button Mode (Informational) */}
              <div className="rounded-2xl bg-[var(--surface-card)] border border-[var(--border-warm)] p-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[var(--surface-beige)] text-[var(--text-brown-muted)] flex items-center justify-center shrink-0">
                    <Volume2 className="w-5 h-5" strokeWidth={1.8} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[14px] font-semibold text-[var(--text-brown)]">
                        Volume Button Mode
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-medium uppercase tracking-wider bg-[var(--surface-beige)] text-[var(--text-brown-muted)]">
                        Browser Info
                      </span>
                    </div>
                    <p className="mt-1 text-[12px] leading-relaxed text-[var(--text-brown-muted)]">
                      iPhone browsers and PWAs cannot access physical volume
                      buttons directly. Use the large center button for
                      comfortable eyes-free chanting.
                    </p>
                  </div>
                </div>
              </div>

              {/* Reset Counter */}
              <button
                type="button"
                disabled={totalCount <= 0}
                onClick={() => {
                  onClose();
                  onRequestReset();
                }}
                className="w-full rounded-2xl bg-[var(--surface-card)] border border-[var(--border-warm)] p-4 flex items-center justify-between gap-3 hover:border-[#B34321]/35 disabled:opacity-45 disabled:pointer-events-none transition-colors cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-saffron)]"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#B34321]/10 text-[#A13818] flex items-center justify-center shrink-0">
                    <RotateCcw className="w-5 h-5" strokeWidth={1.8} />
                  </div>
                  <div>
                    <div className="text-[14px] font-semibold text-[#A13818]">
                      Reset Counter
                    </div>
                    <div className="text-[12px] text-[var(--text-brown-muted)]">
                      Reset total chants ({totalCount.toLocaleString()}) to 0
                    </div>
                  </div>
                </div>
              </button>

              {/* About RADHE RADHE */}
              <div className="rounded-2xl bg-[var(--surface-beige)]/65 border border-[var(--border-warm)] p-4 space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <LotusIcon className="w-5 h-5 shrink-0" />
                  <h3 className="font-display text-[15px] font-semibold tracking-[0.08em] text-[var(--text-brown)]">
                    About RADHE RADHE
                  </h3>
                </div>
                <p className="text-[13px] leading-relaxed text-[var(--text-brown-muted)]">
                  “A peaceful way to count your devotion.” All counts, mantras,
                  and daily progress stay privately on your device and work
                  completely offline.
                </p>

                {!isStandalone && (
                  <div className="pt-2 border-t border-[var(--border-warm)] flex items-start gap-2 text-[12px] text-[var(--text-brown-muted)]">
                    <Share
                      className="w-4 h-4 text-[var(--accent-saffron-deep)] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>
                      On iPhone, tap <strong>Share</strong> →{' '}
                      <strong>Add to Home Screen</strong> in Safari to install
                      RADHE RADHE as a full-screen app.
                    </span>
                  </div>
                )}

                <div className="flex items-center gap-1.5 text-[11px] text-[var(--text-brown-subtle)]">
                  <Info className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>100% private · Local storage only · Offline ready</span>
                </div>
              </div>

              <div className="safe-bottom h-2" />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
