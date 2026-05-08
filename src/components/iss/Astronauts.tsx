import React from 'react';
import { useStore } from '../../store';
import { Users } from 'lucide-react';

export const Astronauts: React.FC = () => {
  const { astronauts } = useStore();

  return (
    <div className="glass-panel rounded-xl p-6 h-full">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <Users className="text-brand-purple" />
          Crew Aboard
        </h2>
        <span className="bg-brand-purple/20 text-brand-purple px-3 py-1 rounded-full text-sm font-bold">
          {astronauts.length}
        </span>
      </div>

      <div className="space-y-4">
        {astronauts.length === 0 ? (
          <div className="text-center text-gray-500 py-4">Loading crew data...</div>
        ) : (
          astronauts.map((astro, idx) => (
            <div key={idx} className="flex items-center gap-4 p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors border border-transparent hover:border-gray-200 dark:hover:border-gray-700">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-blue to-brand-purple flex items-center justify-center text-white font-bold text-lg shadow-inner">
                {astro.name.charAt(0)}
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 dark:text-gray-100">{astro.name}</h3>
                <p className="text-xs text-gray-500 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block animate-pulse"></span>
                  Active on {astro.craft}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
