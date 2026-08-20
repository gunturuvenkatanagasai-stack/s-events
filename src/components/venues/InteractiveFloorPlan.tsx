import React, { useState } from 'react';
import { Layers, Users, Armchair, Shield, Sparkles, Building2 } from 'lucide-react';
import { Venue } from '../../types';
import { SectionHeading } from '../ui/SectionHeading';

interface InteractiveFloorPlanProps {
  venue: Venue;
}

export const InteractiveFloorPlan: React.FC<InteractiveFloorPlanProps> = ({ venue }) => {
  const [activeZone, setActiveZone] = useState<'all' | 'stage' | 'dining' | 'hall' | 'rooms'>('all');

  return (
    <div className="p-8 rounded-3xl bg-obsidian-900 border border-gold-500/30 shadow-luxury my-12">
      
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-6 border-b border-gold-500/20">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold text-gold-400 bg-gold-500/10 border border-gold-500/30 mb-2">
            <Layers className="w-3.5 h-3.5" />
            <span>INTERACTIVE LAYOUT BUILDER</span>
          </div>
          <h3 className="font-serif text-2xl md:text-3xl font-bold text-ivory-100">
            2D Venue Floor Plan — {venue.name}
          </h3>
          <p className="text-xs text-ivory-100/70">
            Explore stage elevation, guest seating zones, multi-batch dining hall & VIP suites.
          </p>
        </div>

        {/* Zone Toggles */}
        <div className="flex flex-wrap gap-2 text-xs">
          {[
            { id: 'all', label: 'All Zones' },
            { id: 'stage', label: 'Mandap & Stage' },
            { id: 'dining', label: 'Dining Hall' },
            { id: 'hall', label: 'Seating Area' },
            { id: 'rooms', label: 'VIP Suites' },
          ].map(z => (
            <button
              key={z.id}
              onClick={() => setActiveZone(z.id as any)}
              className={`px-3 py-1.5 rounded-lg border font-semibold transition ${
                activeZone === z.id ? 'border-gold-500 bg-gold-500/20 text-gold-300' : 'border-gold-500/10 bg-obsidian-800 text-ivory-100/70'
              }`}
            >
              {z.label}
            </button>
          ))}
        </div>
      </div>

      {/* 2D Visual Architectural Diagram Box */}
      <div className="w-full h-80 rounded-2xl bg-obsidian-950 border-2 border-gold-500/20 p-6 relative overflow-hidden flex flex-col justify-between">
        
        {/* Background Grid Lines */}
        <div className="absolute inset-0 bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />

        {/* Stage Elevation Box */}
        <div className={`p-4 rounded-xl border-2 transition-all duration-300 ${
          activeZone === 'all' || activeZone === 'stage'
            ? 'bg-gold-500/15 border-gold-400 text-gold-300 shadow-gold-glow'
            : 'bg-obsidian-900/40 border-gold-500/10 opacity-30'
        }`}>
          <div className="flex items-center justify-between">
            <span className="font-serif font-bold text-sm uppercase tracking-wider">ELEVATED STAGE & MANDAP PAVILION</span>
            <span className="font-mono text-xs">{venue.specifications.stageDimensions}</span>
          </div>
        </div>

        {/* Central Seating Hall */}
        <div className={`p-6 rounded-xl border-2 transition-all duration-300 my-4 flex-1 flex flex-col justify-center ${
          activeZone === 'all' || activeZone === 'hall'
            ? 'bg-obsidian-800/80 border-gold-500/30 text-ivory-100'
            : 'bg-obsidian-900/40 border-gold-500/10 opacity-30'
        }`}>
          <div className="flex items-center justify-between mb-2">
            <span className="font-serif font-bold text-sm text-gold-400">MAIN PILLARLESS BALLROOM SEATING</span>
            <span className="font-mono text-xs text-gold-400">{venue.capacity.max} Max Seating</span>
          </div>
          {/* Representative Round Tables */}
          <div className="grid grid-cols-6 sm:grid-cols-12 gap-2 my-2">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="w-6 h-6 rounded-full border border-gold-500/40 bg-gold-500/10 flex items-center justify-center text-[8px] font-mono text-gold-400">
                T{i+1}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Split: Dining & VIP Rooms */}
        <div className="grid grid-cols-2 gap-4">
          <div className={`p-3 rounded-xl border-2 transition-all duration-300 ${
            activeZone === 'all' || activeZone === 'dining'
              ? 'bg-amber-600/10 border-amber-500/40 text-amber-300'
              : 'bg-obsidian-900/40 border-gold-500/10 opacity-30'
          }`}>
            <div className="font-serif font-bold text-xs">MULTI-BATCH DINING HALL</div>
            <div className="text-[10px] text-ivory-100/70">{venue.capacity.dining} Capacity per Batch</div>
          </div>

          <div className={`p-3 rounded-xl border-2 transition-all duration-300 ${
            activeZone === 'all' || activeZone === 'rooms'
              ? 'bg-purple-600/10 border-purple-500/40 text-purple-300'
              : 'bg-obsidian-900/40 border-gold-500/10 opacity-30'
          }`}>
            <div className="font-serif font-bold text-xs">VIP BRIDAL SUITES & GUEST ROOMS</div>
            <div className="text-[10px] text-ivory-100/70">{venue.specifications.bridalRoomsCount} Suites + {venue.specifications.guestRoomsCount} Executive Rooms</div>
          </div>
        </div>

      </div>

      {/* Floor Plan Metrics Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 text-xs">
        <div className="p-3 rounded-xl bg-obsidian-800/60 border border-gold-500/15">
          <div className="text-ivory-100/60">Total Hall Area:</div>
          <div className="font-mono font-bold text-gold-400 text-sm">{venue.specifications.hallAreaSqFt.toLocaleString()} Sq. Ft.</div>
        </div>
        <div className="p-3 rounded-xl bg-obsidian-800/60 border border-gold-500/15">
          <div className="text-ivory-100/60">Parking Capacity:</div>
          <div className="font-mono font-bold text-gold-400 text-sm">{venue.specifications.parkingCarsCount} Cars & Valet</div>
        </div>
        <div className="p-3 rounded-xl bg-obsidian-800/60 border border-gold-500/15">
          <div className="text-ivory-100/60">Power Backup:</div>
          <div className="font-mono font-bold text-gold-400 text-sm">{venue.specifications.generatorBackupKVA} KVA Generator</div>
        </div>
        <div className="p-3 rounded-xl bg-obsidian-800/60 border border-gold-500/15">
          <div className="text-ivory-100/60">AC Air System:</div>
          <div className="font-mono font-bold text-gold-400 text-sm">{venue.specifications.acType}</div>
        </div>
      </div>

    </div>
  );
};
