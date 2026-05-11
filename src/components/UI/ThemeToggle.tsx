import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="p-2.5 rounded-xl border border-surface-border bg-surface-card text-main hover:border-accent hover:text-accent transition-all duration-300"
      aria-label="Toggle theme"
    >
      {theme === 'light' ? (
        <Moon size={20} className="animate-in fade-in zoom-in duration-300" />
      ) : (
        <Sun size={20} className="animate-in fade-in zoom-in duration-300" />
      )}
    </button>
  );
}
