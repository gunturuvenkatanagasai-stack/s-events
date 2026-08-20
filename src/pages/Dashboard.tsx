import React from 'react';
import { CustomerDashboardModule } from '../components/dashboard/CustomerDashboardModule';
import { AnalyticsDashboardModule } from '../components/dashboard/AnalyticsDashboardModule';

export const Dashboard: React.FC = () => {
  return (
    <div className="py-16 bg-obsidian-950 text-ivory-100 font-sans">
      <div className="max-w-7xl mx-auto px-4 md:px-6 space-y-12">
        <CustomerDashboardModule />
        <AnalyticsDashboardModule />
      </div>
    </div>
  );
};
