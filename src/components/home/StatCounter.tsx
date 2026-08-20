import React from 'react';
import { siteConfig } from '../../data/site';

export const StatCounter: React.FC = () => {
  return (
    <section className="py-16 bg-obsidian-950 border-y border-gold-500/20 relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 text-center">
          {siteConfig.stats.map((stat, idx) => (
            <div 
              key={idx}
              className="p-6 rounded-2xl bg-obsidian-900/60 border border-gold-500/15 hover:border-gold-500/40 transition group backdrop-blur-md"
            >
              <div className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-gold-300 via-gold-500 to-gold-600 bg-clip-text text-transparent mb-1 group-hover:scale-105 transition">
                {stat.value}
              </div>
              <div className="font-serif font-semibold text-ivory-100 text-sm mb-1">
                {stat.label}
              </div>
              <div className="text-[11px] text-ivory-100/60 font-sans">
                {stat.subtext}
              </div>
            </div>
          ))}
        </div>

        {/* Client Disclaimer Note */}
        <div className="mt-6 text-center text-[10px] text-ivory-100/40 font-sans">
          * Stat metrics shown represent editable client sample metrics. Update anytime in <code className="text-gold-400 font-mono">src/data/site.ts</code>.
        </div>

      </div>
    </section>
  );
};
