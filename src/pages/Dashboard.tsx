import React from 'react';
import { ISSMap } from '../components/iss/ISSMap';
import { ISSMetrics } from '../components/iss/ISSMetrics';
import { Astronauts } from '../components/iss/Astronauts';
import { NewsDashboard } from '../components/news/NewsDashboard';
import { SpeedChart } from '../charts/SpeedChart';
import { NewsChart } from '../charts/NewsChart';

export const Dashboard: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-6">
        <ISSMetrics />
        <ISSMap />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <SpeedChart />
          <NewsChart />
        </div>
      </div>
      
      <div className="space-y-6">
        <Astronauts />
      </div>
      
      <div className="lg:col-span-3 h-[600px] mt-6">
        <NewsDashboard />
      </div>
    </div>
  );
};
