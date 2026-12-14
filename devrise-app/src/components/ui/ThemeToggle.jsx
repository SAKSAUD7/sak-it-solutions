import { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';

// Day / night switch. Night (black) is the default; the choice is saved per
// visitor. index.html applies the saved choice before the first paint.
// Several toggles (header, footer) stay in sync through a window event.
const THEME_COLORS = { light: '#f5f6fb', dark: '#0c121e' };
const EVENT = 'devrise-theme';
const isLight = () => typeof document !== 'undefined' && document.documentElement.classList.contains('light');

export const ThemeToggle = ({ compact = false }) => {
  const [light, setLight] = useState(isLight);

  useEffect(() => {
    const sync = () => setLight(isLight());
    window.addEventListener(EVENT, sync);
    return () => window.removeEventListener(EVENT, sync);
  }, []);

  const toggle = () => {
    const next = !isLight();
    document.documentElement.classList.toggle('light', next);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next ? THEME_COLORS.light : THEME_COLORS.dark);
    try { localStorage.setItem('theme', next ? 'light' : 'dark'); } catch { /* private mode: not saved */ }
    window.dispatchEvent(new Event(EVENT));
  };

  const label = light ? 'Switch to night mode' : 'Switch to day mode';
  const Icon = light ? Moon : Sun;

  if (compact) {
    return (
      <button
        type="button"
        onClick={toggle}
        aria-pressed={light}
        aria-label={label}
        title={label}
        className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/10 text-gray-300 transition-colors hover:border-white/30 hover:text-white"
      >
        <Icon size={18} aria-hidden="true" />
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={light}
      aria-label={label}
      title={label}
      className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-gray-400 transition-colors hover:border-white/25 hover:text-white"
    >
      <Icon size={14} aria-hidden="true" />
      {light ? 'Night' : 'Day'}
    </button>
  );
};
