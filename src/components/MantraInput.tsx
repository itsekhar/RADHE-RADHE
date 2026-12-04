import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, Eraser, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { MANTRA_PRESETS } from '../utils/storage';

interface MantraInputProps {
  isOpen: boolean;
  currentMantra: string;
  onSave: (nextMantra: string) => boolean;
  onClose: () => void;
}

const LANGUAGE_GROUPS: Array<{
  label: string;
  key: 'Hindi' | 'English' | 'Odia';
}> = [
  { key: 'Hindi', label: 'हिन्दी · Hindi' },
  { key: 'English', label: 'English' },
  { key: 'Odia', label: 'ଓଡ଼ିଆ · Odia' },
];

export function MantraInput({
  isOpen,
  currentMantra,
  onSave,
  onClose,
}: MantraInputProps) {
  const prefersReducedMotion = useReducedMotion();
  const [draft, setDraft] = useState(currentMantra);
  const [errorMsg, setErrorMsg] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setDraft(currentMantra);
      setErrorMsg('');
    }
  }, [isOpen, currentMantra]);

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

  const handleClear = () => {
    setDraft('');
    setErrorMsg('');
    inputRef.current?.focus();
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!draft.trim()) {
      setErrorMsg('Please enter a mantra before saving.');
      inputRef.current?.focus();
      return;
    }
    const saved = onSave(draft);
    if (saved) {
      onClose();
    }
  };

  const handlePresetClick = (presetText: string) => {
    setDraft(presetText);
    setErrorMsg('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby="mantra-dialog-title"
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
              <div>
                <h2
                  id="mantra-dialog-title"
                  className="font-display text-[20px] font-semibold text-[var(--text-brown)]"
                >
                  Choose Your Mantra
                </h2>
                <p className="text-[12px] text-[var(--text-brown-muted)] mt-0.5">
                  Supports Hindi, English, Odia &amp; mixed scripts
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close mantra editor"
                className="w-10 h-10 rounded-full flex items-center justify-center text-[var(--text-brown-muted)] hover:bg-[var(--surface-beige)] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-saffron)]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <form
              onSubmit={handleSubmit}
              className="flex-1 overflow-y-auto spiritual-scroll px-5 py-4 space-y-5"
            >
              <div>
                <label
                  htmlFor="custom-mantra-input"
                  className="block text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--text-brown-muted)] mb-2"
                >
                  Custom Mantra
                </label>

                <input
                  ref={inputRef}
                  id="custom-mantra-input"
                  type="text"
                  dir="auto"
                  lang="mul"
                  inputMode="text"
                  autoComplete="off"
                  autoCorrect="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  value={draft}
                  onChange={(e) => {
                    setDraft(e.target.value);
                    if (errorMsg) setErrorMsg('');
                  }}
                  placeholder="Enter your mantra..."
                  className="w-full min-h-[52px] px-4 py-3 rounded-2xl bg-[var(--surface-card)] border border-[var(--border-warm)] focus:border-[var(--accent-saffron)] focus:outline-none text-[18px] font-mantra text-[var(--text-brown)] placeholder:text-[var(--text-brown-subtle)] shadow-inner"
                />

                {errorMsg && (
                  <p
                    role="alert"
                    className="mt-1.5 text-[12px] text-[#B34321]"
                  >
                    {errorMsg}
                  </p>
                )}

                {/* Action Buttons */}
                <div className="mt-3 flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleClear}
                    disabled={!draft}
                    className="min-h-[46px] px-4 rounded-full bg-[var(--surface-beige)] hover:bg-[var(--surface-beige-hover)] disabled:opacity-45 disabled:pointer-events-none text-[var(--text-brown)] text-[14px] font-medium inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-saffron)]"
                  >
                    <Eraser className="w-4 h-4" aria-hidden="true" />
                    <span>Clear</span>
                  </button>

                  <button
                    type="submit"
                    className="flex-1 min-h-[46px] px-5 rounded-full bg-[var(--accent-saffron)] hover:bg-[var(--accent-saffron-deep)] text-[#FFFDF8] text-[14px] font-semibold inline-flex items-center justify-center gap-1.5 shadow-[0_4px_14px_rgba(217,119,36,0.24)] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-saffron)]"
                  >
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Save Mantra</span>
                  </button>
                </div>
              </div>

              {/* Predefined Mantras */}
              <div className="pt-2 border-t border-[var(--border-warm)] space-y-4">
                <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--text-brown-muted)]">
                  Sacred Suggestions
                </p>

                {LANGUAGE_GROUPS.map((group) => {
                  const items = MANTRA_PRESETS.filter(
                    (preset) => preset.language === group.key,
                  );
                  return (
                    <div key={group.key} className="space-y-2">
                      <h3 className="text-[12px] font-medium text-[var(--text-brown-muted)]">
                        {group.label}
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {items.map((preset) => {
                          const isSelected = draft.trim() === preset.text;
                          return (
                            <button
                              key={preset.id}
                              type="button"
                              onClick={() => handlePresetClick(preset.text)}
                              className={`min-h-[40px] px-3.5 py-1.5 rounded-xl font-mantra text-[15px] border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-saffron)] ${
                                isSelected
                                  ? 'bg-[var(--accent-saffron-soft)] border-[var(--accent-saffron)] text-[var(--accent-saffron-deep)] font-medium'
                                  : 'bg-[var(--surface-card)] border-[var(--border-warm)] text-[var(--text-brown)] hover:bg-[var(--surface-beige)]'
                              }`}
                            >
                              {preset.text}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="safe-bottom h-2" />
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
