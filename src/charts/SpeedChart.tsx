import React from 'react';
import { useStore } from '../store';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { format } from 'date-fns';

export const SpeedChart: React.FC = () => {
  const { speedHistory, theme } = useStore();

  if (speedHistory.length < 2) {
    return (
      <div className="glass-panel p-6 rounded-xl h-[300px] flex items-center justify-center text-gray-500">
        Gathering telemetry data...
      </div>
    );
  }

  const data = speedHistory.map(item => ({
    time: format(item.timestamp, 'HH:mm:ss'),
    speed: Math.round(item.speed)
  }));

  const textColor = theme === 'dark' ? '#9ca3af' : '#4b5563';
  const gridColor = theme === 'dark' ? '#374151' : '#e5e7eb';

  return (
    <div className="glass-panel p-6 rounded-xl h-[300px]">
      <h3 className="text-lg font-bold mb-4">Orbital Velocity Trend</h3>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="colorSpeed" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
          <XAxis dataKey="time" stroke={textColor} fontSize={12} tickMargin={10} />
          <YAxis stroke={textColor} fontSize={12} tickFormatter={(val) => `${val}`} domain={['auto', 'auto']} />
          <Tooltip 
            contentStyle={{ backgroundColor: theme === 'dark' ? '#1f2937' : '#ffffff', border: 'none', borderRadius: '8px', color: theme === 'dark' ? '#fff' : '#000' }}
            itemStyle={{ color: '#0ea5e9' }}
            formatter={(value: any) => [`${value} km/h`, 'Velocity']}
          />
          <Area type="monotone" dataKey="speed" stroke="#0ea5e9" strokeWidth={3} fillOpacity={1} fill="url(#colorSpeed)" animationDuration={1000} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};
