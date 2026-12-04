import { Settings } from 'lucide-react';
import { LotusIcon } from './LotusIcon';

interface HeaderProps {
  onOpenSettings: () => void;
}

export function Header({ onOpenSettings }: HeaderProps) {
  return (
    <header className="safe-top w-full px-5 pb-2 flex items-center justify-between">
      <div className="flex items-center gap-2.5 min-w-0">
        <div className="w-9 h-9 rounded-full bg-[var(--surface-beige)] border border-[var(--border-warm)] flex items-center justify-center shrink-0">
          <LotusIcon className="w-5 h-5" />
        </div>
        <div className="min-w-0">
          <h1 className="font-display text-[19px] font-semibold tracking-[0.14em] text-[var(--text-brown)] leading-tight">
            RADHE RADHE
          </h1>
          <p className="text-[11px] text-[var(--text-brown-muted)] tracking-wide truncate">
            A peaceful way to count your devotion.
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={onOpenSettings}
        aria-label="Open settings"
        className="w-11 h-11 rounded-full flex items-center justify-center text-[var(--text-brown-muted)] hover:text-[var(--text-brown)] hover:bg-[var(--surface-beige)] active:scale-95 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-saffron)] shrink-0"
      >
        <Settings className="w-5 h-5" strokeWidth={1.75} />
      </button>
    </header>
  );
}
