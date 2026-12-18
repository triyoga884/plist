import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';

interface ThemeToggleProps {
  compact?: boolean;
}

export function ThemeToggle({ compact = false }: ThemeToggleProps) {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={isDark}
      title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[var(--border-default)] bg-[var(--surface-canvas)] text-xs font-bold text-[var(--text-primary)] transition-colors hover:border-[var(--brand-cyan)] hover:text-[var(--brand-cyan)] ${
        compact ? 'h-9 w-9' : 'px-3 py-2'
      }`}
    >
      {isDark ? (
        <Sun className="h-4 w-4 text-[var(--ba-gold-400)]" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4 text-[var(--surface-navy)]" aria-hidden="true" />
      )}
      {!compact && <span>{isDark ? 'Light' : 'Dark'}</span>}
    </button>
  );
}
