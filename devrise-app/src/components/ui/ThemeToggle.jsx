import { useState } from 'react';
import { Sun, Moon } from 'lucide-react';

// Day / night switch. Night (black) is the default; the choice is saved per
// visitor. index.html applies the saved choice before the first paint.
const THEME_COLORS = { light: '#f5f6fb', dark: '#0c121e' };

export const ThemeToggle = () => {
  const [light, setLight] = useState(
    () => typeof document !== 'undefined' && document.documentElement.classList.contains('light'),
  );

  const toggle = () => {
    const next = !light;
    document.documentElement.classList.toggle('light', next);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next ? THEME_COLORS.light : THEME_COLORS.dark);
    try { localStorage.setItem('theme', next ? 'light' : 'dark'); } catch { /* private mode: not saved */ }
    setLight(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={light}
      aria-label={light ? 'Switch to night mode' : 'Switch to day mode'}
      title={light ? 'Night mode' : 'Day mode'}
      className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-gray-400 transition-colors hover:border-white/25 hover:text-white"
    >
      {light ? <Moon size={14} aria-hidden="true" /> : <Sun size={14} aria-hidden="true" />}
      {light ? 'Night' : 'Day'}
    </button>
  );
};
