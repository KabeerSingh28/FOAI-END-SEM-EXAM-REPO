import React from 'react';
import { useStore } from '../../store';
import { Navigation, Zap, MapPin, Activity } from 'lucide-react';
import { useISSData } from '../../hooks/useISSData';

export const ISSMetrics: React.FC = () => {
  const { positions, speedHistory, nearestPlace } = useStore();
  const { forceRefresh } = useISSData(15000, true);

  const currentPos = positions[positions.length - 1];
  const currentSpeed = speedHistory[speedHistory.length - 1]?.speed || 0;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <Activity className="text-brand-neon" />
          Live Telemetry
        </h2>
        <button 
          onClick={() => forceRefresh()}
          className="px-4 py-2 bg-brand-blue/10 text-brand-blue rounded-lg text-sm font-medium hover:bg-brand-blue/20 transition-colors"
        >
          Refresh Now
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard 
          title="Coordinates" 
          value={currentPos ? `${currentPos.lat.toFixed(4)}, ${currentPos.lng.toFixed(4)}` : 'Loading...'}
          icon={<Navigation size={20} className="text-brand-blue" />}
        />
        <MetricCard 
          title="Current Speed" 
          value={`${currentSpeed.toFixed(0)} km/h`}
          icon={<Zap size={20} className="text-brand-neon" />}
        />
        <MetricCard 
          title="Location" 
          value={nearestPlace || 'Loading...'}
          icon={<MapPin size={20} className="text-brand-purple" />}
        />
        <MetricCard 
          title="Tracked Points" 
          value={positions.length.toString()}
          icon={<Activity size={20} className="text-brand-blue" />}
        />
      </div>
    </div>
  );
};

const MetricCard: React.FC<{ title: string; value: string; icon: React.ReactNode }> = ({ title, value, icon }) => (
  <div className="glass-panel p-4 rounded-xl flex items-start gap-4 hover:scale-[1.02] transition-transform duration-300">
    <div className="p-3 bg-gray-100 dark:bg-gray-800 rounded-lg">
      {icon}
    </div>
    <div>
      <h3 className="text-sm text-gray-500 dark:text-gray-400 font-medium mb-1">{title}</h3>
      <p className="text-lg font-bold text-gray-900 dark:text-gray-100">{value}</p>
    </div>
  </div>
);
