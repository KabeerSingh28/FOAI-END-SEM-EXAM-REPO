import React, { useState, useEffect } from 'react';
import { useStore } from '../../store';
import { format } from 'date-fns';
import { Satellite, Sun, Moon, Wifi, WifiOff } from 'lucide-react';
export const Header: React.FC = () => {
  const { theme, setTheme, issError } = useStore();
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="glass-panel sticky top-0 z-50 px-6 py-4 flex items-center justify-between border-b">
      <div className="flex items-center gap-3">
        <div className="bg-brand-blue/20 p-2 rounded-lg">
          <Satellite className="text-brand-blue animate-pulse-slow" size={24} />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight">ORBITAL PULSE</h1>
          <p className="text-xs text-brand-blue font-medium uppercase tracking-wider">Mission Control</p>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="hidden md:flex items-center gap-4 text-sm font-medium">
          <div className="flex flex-col items-end">
            <span className="text-gray-500 dark:text-gray-400 text-xs uppercase">Current UTC</span>
            <span className="font-mono">{format(time, 'HH:mm:ss')} UTC</span>
          </div>
          
          <div className="h-8 w-px bg-gray-200 dark:bg-gray-800" />
          
          <div className="flex items-center gap-2">
            <span className="text-xs uppercase text-gray-500 dark:text-gray-400">Status</span>
            {issError ? (
              <span className="flex items-center gap-1 text-red-500 bg-red-500/10 px-2 py-1 rounded">
                <WifiOff size={14} /> Offline
              </span>
            ) : (
              <span className="flex items-center gap-1 text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded">
                <Wifi size={14} /> Connected
              </span>
            )}
          </div>
        </div>

        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </div>
    </header>
  );
};
