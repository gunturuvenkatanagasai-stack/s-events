import React, { useState } from 'react';
import { Palette, Sparkles, Check, DollarSign, Eye, Layers } from 'lucide-react';
import { decorationThemesData } from '../../data/decorations';
import { SectionHeading } from '../ui/SectionHeading';

export const DecorationStudio: React.FC = () => {
  const [selectedThemeId, setSelectedThemeId] = useState(decorationThemesData[0].id);
  const [stageSize, setStageSize] = useState<'standard' | 'large' | 'royal'>('large');
  const [hasLedWall, setHasLedWall] = useState(true);
  const [hasFogEntry, setHasFogEntry] = useState(true);
  const [hasPhotoBooth, setHasPhotoBooth] = useState(true);
  const [flowerType, setFlowerType] = useState<'fresh-exotic' | 'traditional-marigold' | 'hybrid'>('fresh-exotic');

  const selectedTheme = decorationThemesData.find(t => t.id === selectedThemeId) || decorationThemesData[0];

  // Price Calculation Formula
  let estPrice = selectedTheme.startingPrice;
  if (stageSize === 'large') estPrice += 30000;
  if (stageSize === 'royal') estPrice += 65000;
  if (hasLedWall) estPrice += 40000;
  if (hasFogEntry) estPrice += 25000;
  if (hasPhotoBooth) estPrice += 15000;
  if (flowerType === 'fresh-exotic') estPrice += 35000;

  return (
    <div className="py-12 px-4 md:px-6 bg-obsidian-900 rounded-3xl border border-gold-500/30 shadow-luxury my-12">
      
      <SectionHeading
        badge="DECORATION STUDIO"
        title="Interactive Stage & Scenography Builder"
        subtitle="Customize themes, flower canopy styling, LED wall rigs, and bride/groom entry effects with live price estimation."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Interactive Options Controls */}
        <div className="lg:col-span-6 space-y-6 font-sans text-xs">
          
          {/* Theme Selector */}
          <div>
            <label className="block text-gold-400 font-bold uppercase tracking-wider mb-2">
              1. Select Scenography Theme
            </label>
            <div className="grid grid-cols-2 gap-3">
              {decorationThemesData.map(theme => (
                <button
                  key={theme.id}
                  onClick={() => setSelectedThemeId(theme.id)}
                  className={`p-3 rounded-2xl border text-left transition ${
                    selectedThemeId === theme.id 
                      ? 'border-gold-500 bg-gold-500/15 text-gold-300 shadow-gold-glow' 
                      : 'border-gold-500/10 bg-obsidian-800 text-ivory-100/70 hover:border-gold-500/30'
                  }`}
                >
                  <div className="font-serif font-bold text-sm text-ivory-100">{theme.name}</div>
                  <div className="text-[11px] text-ivory-100/60 mt-1 font-mono">From ₹{theme.startingPrice.toLocaleString()}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Stage Elevation */}
          <div>
            <label className="block text-gold-400 font-bold uppercase tracking-wider mb-2">
              2. Stage Size & Elevation
            </label>
            <div className="grid grid-cols-3 gap-3">
              {[
                { id: 'standard', label: 'Standard (30ft x 18ft)' },
                { id: 'large', label: 'Large (45ft x 25ft)' },
                { id: 'royal', label: 'Royal Palace (60ft x 30ft)' },
              ].map(s => (
                <button
                  key={s.id}
                  onClick={() => setStageSize(s.id as any)}
                  className={`p-3 rounded-xl border text-center font-semibold transition ${
                    stageSize === s.id 
                      ? 'border-gold-500 bg-gold-500/20 text-gold-300' 
                      : 'border-gold-500/10 bg-obsidian-800 text-ivory-100/70'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* Additional Features Toggle */}
          <div>
            <label className="block text-gold-400 font-bold uppercase tracking-wider mb-2">
              3. Production Rigs & Entry Special Effects
            </label>
            <div className="space-y-2">
              
              <label className="flex items-center justify-between p-3 rounded-xl bg-obsidian-800 border border-gold-500/10 cursor-pointer">
                <div>
                  <div className="font-semibold text-ivory-100">4K LED Wall Screen Backdrop (+₹40,000)</div>
                  <div className="text-[11px] text-ivory-100/60">High definition visual motion backdrops</div>
                </div>
                <input 
                  type="checkbox" 
                  checked={hasLedWall} 
                  onChange={(e) => setHasLedWall(e.target.checked)}
                  className="w-4 h-4 accent-gold-500 cursor-pointer"
                />
              </label>

              <label className="flex items-center justify-between p-3 rounded-xl bg-obsidian-800 border border-gold-500/10 cursor-pointer">
                <div>
                  <div className="font-semibold text-ivory-100">Bride & Groom Heavy Fog Entry (+₹25,000)</div>
                  <div className="text-[11px] text-ivory-100/60">Cloud fog machine with cold pyro sparks</div>
                </div>
                <input 
                  type="checkbox" 
                  checked={hasFogEntry} 
                  onChange={(e) => setHasFogEntry(e.target.checked)}
                  className="w-4 h-4 accent-gold-500 cursor-pointer"
                />
              </label>

              <label className="flex items-center justify-between p-3 rounded-xl bg-obsidian-800 border border-gold-500/10 cursor-pointer">
                <div>
                  <div className="font-semibold text-ivory-100">Interactive Photo Booth & Selfie Station (+₹15,000)</div>
                  <div className="text-[11px] text-ivory-100/60">Custom hashtag neon sign & floral frames</div>
                </div>
                <input 
                  type="checkbox" 
                  checked={hasPhotoBooth} 
                  onChange={(e) => setHasPhotoBooth(e.target.checked)}
                  className="w-4 h-4 accent-gold-500 cursor-pointer"
                />
              </label>

            </div>
          </div>

        </div>

        {/* Right Live Theme Visual & Price Breakdown Card */}
        <div className="lg:col-span-6 space-y-6">
          
          <div className="relative rounded-3xl overflow-hidden border-2 border-gold-500/30 shadow-luxury group">
            <img 
              src={selectedTheme.heroImage} 
              alt={selectedTheme.name}
              className="w-full h-[320px] object-cover group-hover:scale-105 transition duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-obsidian-950/40 to-transparent" />
            
            <div className="absolute bottom-6 left-6 right-6">
              <span className="text-[10px] font-bold px-2.5 py-1 rounded bg-gold-500 text-obsidian-900 uppercase tracking-widest">
                {selectedTheme.style} STYLE
              </span>
              <h4 className="font-serif text-2xl font-bold text-ivory-100 mt-2">{selectedTheme.name}</h4>
              <p className="text-xs text-ivory-100/80 mt-1">{selectedTheme.description}</p>
            </div>
          </div>

          {/* Live Price Summary Box */}
          <div className="p-6 rounded-2xl bg-gradient-to-r from-obsidian-950 via-obsidian-900 to-obsidian-950 border border-gold-500/40 shadow-gold-glow flex flex-col sm:flex-row items-center justify-between gap-4 font-sans">
            <div>
              <div className="text-[10px] font-bold text-gold-400 uppercase tracking-widest">
                ESTIMATED DECORATION BUDGET
              </div>
              <div className="font-serif text-3xl font-bold text-ivory-100 mt-1">
                ₹{estPrice.toLocaleString('en-IN')}
              </div>
              <p className="text-[11px] text-ivory-100/60 mt-0.5">Includes setup, transport, crew & dismantling</p>
            </div>
            
            <a
              href="/book"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-gold-600 to-gold-400 text-obsidian-900 font-bold text-xs uppercase tracking-wider shadow-gold-glow hover:brightness-110 transition shrink-0"
            >
              Lock Decor Theme
            </a>
          </div>

        </div>

      </div>
    </div>
  );
};
