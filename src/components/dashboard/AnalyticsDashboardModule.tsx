import React from 'react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  PieChart, 
  Pie, 
  Cell, 
  LineChart, 
  Line 
} from 'recharts';
import { BarChart3, TrendingUp, PieChart as PieIcon, Building2, ShieldAlert } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';

const branchPerformanceData = [
  { branch: 'Gachibowli (Hyd)', events: 320, revenueInLakhs: 480 },
  { branch: 'Marathahalli (Blr)', events: 240, revenueInLakhs: 360 },
  { branch: 'Chilakaluripet (AP)', events: 190, revenueInLakhs: 280 },
];

const categoryDistribution = [
  { name: 'Royal Weddings', value: 45, color: '#D4AF37' },
  { name: 'Receptions', value: 25, color: '#E8C766' },
  { name: 'Sangeet & Pre-Wedding', value: 15, color: '#A88932' },
  { name: 'Corporate Galas', value: 15, color: '#8A6D1C' },
];

const monthlyEventsData = [
  { month: 'Jan', count: 42 },
  { month: 'Feb', count: 58 },
  { month: 'Mar', count: 65 },
  { month: 'Apr', count: 50 },
  { month: 'May', count: 72 },
  { month: 'Jun', count: 48 },
  { month: 'Jul', count: 54 },
  { month: 'Aug', count: 62 },
  { month: 'Sep', count: 70 },
  { month: 'Oct', count: 85 },
  { month: 'Nov', count: 98 },
  { month: 'Dec', count: 110 },
];

export const AnalyticsDashboardModule: React.FC = () => {
  return (
    <div className="py-12 px-4 md:px-6 bg-obsidian-900 rounded-3xl border border-gold-500/30 shadow-luxury my-12 font-sans text-xs">
      
      <SectionHeading
        badge="DEMO ANALYTICS DASHBOARD"
        title="Business Performance & Branch Insights"
        subtitle="Frontend interactive analytical charts tracking event distributions, branch performance, and monthly booking growth."
      />

      {/* Demo Disclaimer */}
      <div className="mb-8 p-3 rounded-xl bg-gold-500/10 border border-gold-500/30 text-center text-gold-400 text-[11px] flex items-center justify-center gap-2">
        <ShieldAlert className="w-4 h-4 shrink-0" />
        <span>FRONTEND DEMO ANALYTICS: Visual representations powered by Recharts using client-configured local data.</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Branch Performance Bar Chart */}
        <div className="p-6 rounded-2xl bg-obsidian-950 border border-gold-500/20 space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-serif text-lg font-bold text-ivory-100 flex items-center gap-2">
              <Building2 className="w-4 h-4 text-gold-400" />
              <span>Events & Revenue by Branch</span>
            </h4>
            <span className="text-[10px] text-gold-400 font-mono">₹ in Lakhs</span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={branchPerformanceData}>
                <XAxis dataKey="branch" stroke="#888888" fontSize={11} />
                <YAxis stroke="#888888" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#121212', borderColor: '#D4AF37', borderRadius: '8px' }} />
                <Bar dataKey="revenueInLakhs" fill="#D4AF37" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Pie Chart */}
        <div className="p-6 rounded-2xl bg-obsidian-950 border border-gold-500/20 space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-serif text-lg font-bold text-ivory-100 flex items-center gap-2">
              <PieIcon className="w-4 h-4 text-gold-400" />
              <span>Event Category Share</span>
            </h4>
            <span className="text-[10px] text-gold-400 font-mono">% Share</span>
          </div>

          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#121212', borderColor: '#D4AF37', borderRadius: '8px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Monthly Growth Line Chart */}
      <div className="mt-8 p-6 rounded-2xl bg-obsidian-950 border border-gold-500/20 space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="font-serif text-lg font-bold text-ivory-100 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-gold-400" />
            <span>Monthly Booking Growth (12 Months Trend)</span>
          </h4>
          <span className="text-[10px] text-gold-400 font-mono">Events Conducted</span>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={monthlyEventsData}>
              <XAxis dataKey="month" stroke="#888888" fontSize={11} />
              <YAxis stroke="#888888" fontSize={11} />
              <Tooltip contentStyle={{ backgroundColor: '#121212', borderColor: '#D4AF37', borderRadius: '8px' }} />
              <Line type="monotone" dataKey="count" stroke="#D4AF37" strokeWidth={3} dot={{ fill: '#D4AF37' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
};
