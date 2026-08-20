import React from 'react';
import { WeddingPlannerModule } from '../components/planners/WeddingPlannerModule';

export const Planner: React.FC = () => {
  return (
    <div className="py-16 bg-obsidian-950 text-ivory-100 font-sans">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <WeddingPlannerModule />
      </div>
    </div>
  );
};
