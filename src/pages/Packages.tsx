import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SectionHeading } from '../components/ui/SectionHeading';
import { packagesData } from '../data/packages';
import { Check, Sparkles, SlidersHorizontal } from 'lucide-react';
import { PackageComparisonModal } from '../components/packages/PackageComparisonModal';

export const Packages: React.FC = () => {
  const [isCompareOpen, setIsCompareOpen] = useState(false);

  return (
    <div className="py-16 bg-obsidian-950 text-ivory-100 font-sans">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        
        <SectionHeading
          badge="PACKAGE OPTIONS"
          title="Silver, Gold, Diamond & Platinum Tiers"
          subtitle="All-inclusive pricing packages incorporating venue, catering, 3D decor, photography & accommodation."
        />

        <div className="text-center mb-10">
          <button
            onClick={() => setIsCompareOpen(true)}
            className="px-6 py-3 rounded-full bg-obsidian-900 border border-gold-500/40 text-gold-400 font-semibold text-xs uppercase tracking-widest hover:bg-gold-500/10 transition inline-flex items-center gap-2"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Open Side-by-Side Comparison Matrix</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {packagesData.map(pkg => (
            <div 
              key={pkg.id} 
              className={`p-6 rounded-3xl bg-obsidian-900 border flex flex-col justify-between ${
                pkg.featured ? 'border-gold-500 shadow-gold-glow' : 'border-gold-500/20'
              }`}
            >
              <div>
                <h3 className="font-serif text-xl font-bold text-ivory-100 mb-1">{pkg.name}</h3>
                <p className="text-[11px] text-ivory-100/70 mb-4">{pkg.tagline}</p>
                <div className="font-mono text-2xl font-bold text-gold-400 mb-4">
                  Starting ₹{pkg.startingPrice.toLocaleString()}
                </div>
                <div className="space-y-2 text-[11px] text-ivory-100/80 mb-6 border-t border-gold-500/10 pt-4">
                  <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-gold-400 shrink-0" /><span>{pkg.inclusions.guestCapacity}</span></div>
                  <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-gold-400 shrink-0" /><span>{pkg.inclusions.venue}</span></div>
                  <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-gold-400 shrink-0" /><span>{pkg.inclusions.catering}</span></div>
                </div>
              </div>
              <Link
                to="/book"
                className="w-full py-3 rounded-xl bg-gold-500 text-obsidian-900 font-bold text-xs uppercase text-center block hover:bg-gold-400 transition"
              >
                Select Package
              </Link>
            </div>
          ))}
        </div>

        <PackageComparisonModal isOpen={isCompareOpen} onClose={() => setIsCompareOpen(false)} />

      </div>
    </div>
  );
};
