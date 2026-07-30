'use client';

import { Moon, Sun } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const theme = localStorage.getItem('theme');
    if (theme === 'dark') {
      setDark(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleTheme = () => {
    const isDark = !dark;
    setDark(isDark);
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle dark mode"
      className="fixed bottom-6 right-6 z-50"
      style={{ outline: 'none' }}>
      <div className="relative flex h-16 w-8 flex-col items-center justify-between rounded-full border border-zinc-300 bg-background shadow-lg transition-colors dark:border-zinc-700 dark:bg-zinc-900">
        {/* Switch Handle */}
        <span
          className={`absolute flex h-5 w-5 items-center justify-center rounded-full bg-white shadow transition-transform duration-300 dark:bg-zinc-800 ${dark ? 'translate-y-10' : 'translate-y-1'}`}>
          {dark ? (
            <Moon color="white" size={16} />
          ) : (
            <Sun color="black" size={16} />
          )}
        </span>
      </div>
    </button>
  );
}
