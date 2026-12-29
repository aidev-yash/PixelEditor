'use client';

import { useEffect, useState } from 'react';

const storageKey = 'pixeleditor.theme';
type Theme = 'light' | 'dark';

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.classList.toggle('dark', theme === 'dark');
  const color = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (color) color.content = theme === 'dark' ? '#0b0f15' : '#f5f6f7';
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const sync = () => {
      let next: Theme = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
      try {
        next = localStorage.getItem(storageKey) === 'dark' ? 'dark' : 'light';
      } catch {
        // Keep the current page usable when browser storage is blocked.
      }
      applyTheme(next);
      setTheme(next);
    };
    const onStorage = (event: StorageEvent) => {
      if (event.key === storageKey || event.key === null) sync();
    };
    sync();
    window.addEventListener('storage', onStorage);
    window.addEventListener('pageshow', sync);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('pageshow', sync);
    };
  }, []);

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    applyTheme(next);
    setTheme(next);
    try {
      localStorage.setItem(storageKey, next);
    } catch {
      // Private browsing may allow reads but reject writes.
    }
  };

  // Prevent hydration mismatch
  if (!mounted) {
    return (
      <button
        type="button"
        aria-label="Toggle theme"
        className="theme-toggle flex h-9 w-9 items-center justify-center rounded-full p-1.5 text-ink-muted transition-colors hover:text-ink"
      >
        <span className="h-4 w-4" />
      </button>
    );
  }

  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="theme-toggle flex h-9 w-9 items-center justify-center rounded-full p-1.5 text-ink-muted transition-colors hover:text-ink"
    >
      {isDark ? (
        // Sun icon for switching back to light mode
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4 transition-transform duration-200 hover:rotate-45"
        >
          <circle cx="10" cy="10" r="4" />
          <line x1="10" y1="2" x2="10" y2="4" />
          <line x1="10" y1="16" x2="10" y2="18" />
          <line x1="2" y1="10" x2="4" y2="10" />
          <line x1="16" y1="10" x2="18" y2="10" />
          <line x1="4.34" y1="4.34" x2="5.76" y2="5.76" />
          <line x1="14.24" y1="14.24" x2="15.66" y2="15.66" />
          <line x1="4.34" y1="15.66" x2="5.76" y2="14.24" />
          <line x1="14.24" y1="5.76" x2="15.66" y2="4.34" />
        </svg>
      ) : (
        // Moon icon for switching to dark mode
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4 transition-transform duration-200 hover:-rotate-12"
        >
          <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
        </svg>
      )}
    </button>
  );
}
