import { useState } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';
import { useTheme } from '../../context/ThemeContext.jsx';

export function Topbar({ onMenuClick, title }) {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-border bg-surface/95 px-4 backdrop-blur dark:border-dark-border dark:bg-dark-surface/95 sm:px-8">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="rounded-md p-2 text-ink-soft hover:bg-canvas dark:text-white/60 dark:hover:bg-white/5 lg:hidden"
          aria-label="Toggle navigation"
        >
          ☰
        </button>
        <h1 className="text-lg font-semibold">{title}</h1>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={toggleTheme}
          className="rounded-md p-2 text-ink-soft hover:bg-canvas dark:text-white/60 dark:hover:bg-white/5"
          aria-label="Toggle dark mode"
        >
          {theme === 'light' ? '🌙' : '☀️'}
        </button>

        <div className="relative">
          <button
            onClick={() => setIsMenuOpen((open) => !open)}
            className="flex items-center gap-2 rounded-md px-2 py-1.5 hover:bg-canvas dark:hover:bg-white/5"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo text-sm font-medium text-white">
              {user?.name?.[0] ?? 'U'}
            </div>
            <span className="hidden text-sm font-medium sm:inline">{user?.name}</span>
          </button>

          {isMenuOpen && (
            <div className="absolute right-0 mt-2 w-44 rounded-md border border-border bg-surface py-1 shadow-lg dark:border-dark-border dark:bg-dark-surface">
              <button
                onClick={logout}
                className="block w-full px-4 py-2 text-left text-sm text-danger hover:bg-danger/5"
              >
                Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
