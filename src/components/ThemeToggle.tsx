import React, { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

const THEME_STORAGE_KEY = 'zheye-theme';
const THEME_CHANGE_EVENT = 'zheye-theme-change';

const getIsDark = () => document.documentElement.classList.contains('dark');

export const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(getIsDark);

  useEffect(() => {
    const syncTheme = () => setIsDark(getIsDark());
    window.addEventListener(THEME_CHANGE_EVENT, syncTheme);
    return () => window.removeEventListener(THEME_CHANGE_EVENT, syncTheme);
  }, []);

  const applyTheme = (nextDark: boolean) => {
    document.documentElement.classList.toggle('dark', nextDark);
    localStorage.setItem(THEME_STORAGE_KEY, nextDark ? 'dark' : 'light');
    setIsDark(nextDark);
    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
  };

  return (
    <div
      className="inline-flex items-center rounded-full border border-gray-200 bg-gray-100/90 p-1 shadow-inner dark:border-white/15 dark:bg-zinc-800/90"
      role="group"
      aria-label="切换白天或夜间模式"
    >
      <button
        type="button"
        onClick={() => applyTheme(false)}
        aria-pressed={!isDark}
        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold transition-all sm:px-3 ${
          !isDark
            ? 'bg-[#c82e29] text-white shadow-sm'
            : 'text-gray-600 hover:text-gray-900 dark:text-zinc-400 dark:hover:text-zinc-100'
        }`}
      >
        <Sun size={13} />
        <span>白天</span>
      </button>
      <button
        type="button"
        onClick={() => applyTheme(true)}
        aria-pressed={isDark}
        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold transition-all sm:px-3 ${
          isDark
            ? 'bg-[#dc3a35] text-white shadow-sm'
            : 'text-gray-600 hover:text-gray-900 dark:text-zinc-400 dark:hover:text-zinc-100'
        }`}
      >
        <Moon size={13} />
        <span>夜间</span>
      </button>
    </div>
  );
};
