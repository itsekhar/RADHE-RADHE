import { motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { CounterControls } from '../components/CounterControls';
import { CounterDisplay } from '../components/CounterDisplay';
import { DailyProgress } from '../components/DailyProgress';
import { Header } from '../components/Header';
import { MantraInput } from '../components/MantraInput';
import { SettingsPanel } from '../components/SettingsPanel';
import { useCounter } from '../hooks/useCounter';
import { useMantra } from '../hooks/useMantra';

export function Home() {
  const prefersReducedMotion = useReducedMotion();
  const {
    totalCount,
    todayCount,
    todayDate,
    preferences,
    increment,
    decrement,
    resetTotal,
    updatePreferences,
  } = useCounter();
  const { mantra, saveMantra } = useMantra();

  const [isMantraOpen, setIsMantraOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isResetDialogOpen, setIsResetDialogOpen] = useState(false);

  const handleConfirmReset = () => {
    resetTotal();
    setIsResetDialogOpen(false);
  };

  return (
    <div className="relative min-h-[100dvh] w-full flex flex-col items-center bg-[var(--bg-ivory)] overflow-x-hidden">
      {/* Subtle warm ambient glow at the top & center */}
      <div
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_50%_28%,rgba(217,119,36,0.06),transparent_62%)]"
        aria-hidden="true"
      />

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="relative z-10 w-full max-w-[430px] min-h-[100dvh] flex flex-col justify-between"
      >
        <Header onOpenSettings={() => setIsSettingsOpen(true)} />

        <main className="flex-1 flex flex-col items-center justify-evenly py-3 gap-4">
          <CounterDisplay
            mantra={mantra}
            totalCount={totalCount}
            onEditMantra={() => setIsMantraOpen(true)}
          />

          <CounterControls
            totalCount={totalCount}
            onIncrement={increment}
            onDecrement={decrement}
            onRequestReset={() => setIsResetDialogOpen(true)}
          />
        </main>

        <DailyProgress
          todayCount={todayCount}
          todayDate={todayDate}
          targetEnabled={preferences.dailyTargetEnabled}
          dailyTarget={preferences.dailyTarget}
          onOpenSettings={() => setIsSettingsOpen(true)}
        />
      </motion.div>

      <MantraInput
        isOpen={isMantraOpen}
        currentMantra={mantra}
        onSave={saveMantra}
        onClose={() => setIsMantraOpen(false)}
      />

      <SettingsPanel
        isOpen={isSettingsOpen}
        mantra={mantra}
        totalCount={totalCount}
        preferences={preferences}
        onUpdatePreferences={updatePreferences}
        onOpenMantraEditor={() => setIsMantraOpen(true)}
        onRequestReset={() => setIsResetDialogOpen(true)}
        onClose={() => setIsSettingsOpen(false)}
      />

      <ConfirmDialog
        isOpen={isResetDialogOpen}
        title="Reset Total Chants?"
        description={`This will reset your total counter (${totalCount.toLocaleString()}) back to 0. Your daily Jaap count for today will remain intact.`}
        confirmLabel="Reset to 0"
        cancelLabel="Keep Counting"
        onConfirm={handleConfirmReset}
        onCancel={() => setIsResetDialogOpen(false)}
      />
    </div>
  );
}
