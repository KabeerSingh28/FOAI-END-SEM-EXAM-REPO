import React, { useMemo } from 'react';
import { useStore } from '../store';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const COLORS = ['#3b82f6', '#8b5cf6', '#0ea5e9', '#ec4899', '#10b981'];

export const NewsChart: React.FC = () => {
  const { articles, theme } = useStore();

  const data = useMemo(() => {
    const counts: Record<string, number> = {};
    articles.forEach(a => {
      const cat = a.category || 'unknown';
      counts[cat] = (counts[cat] || 0) + 1;
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [articles]);

  if (data.length === 0) {
    return (
      <div className="glass-panel p-6 rounded-xl h-[300px] flex items-center justify-center text-gray-500">
        No news data available.
      </div>
    );
  }

  return (
    <div className="glass-panel p-6 rounded-xl h-[300px] flex flex-col">
      <h3 className="text-lg font-bold mb-2">Intelligence Distribution</h3>
      <div className="flex-1 min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
            >
              {data.map((_, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ backgroundColor: theme === 'dark' ? '#1f2937' : '#ffffff', border: 'none', borderRadius: '8px', color: theme === 'dark' ? '#fff' : '#000' }}
              itemStyle={{ color: '#fff' }}
            />
            <Legend verticalAlign="bottom" height={36} wrapperStyle={{ fontSize: '12px', color: theme === 'dark' ? '#9ca3af' : '#4b5563', textTransform: 'capitalize' }} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
