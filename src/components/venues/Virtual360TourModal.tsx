import React, { useState } from 'react';
import { X, Eye, ZoomIn, ZoomOut, RotateCw, Sparkles, ShieldAlert } from 'lucide-react';
import { Venue } from '../../types';

interface Virtual360TourModalProps {
  venue: Venue | null;
  isOpen: boolean;
  onClose: () => void;
}

export const Virtual360TourModal: React.FC<Virtual360TourModalProps> = ({ venue, isOpen, onClose }) => {
  const [rotation, setRotation] = useState(0);
  const [zoom, setZoom] = useState(1);

  if (!isOpen || !venue) return null;

  return (
    <div className="fixed inset-0 z-50 bg-obsidian-950/95 backdrop-blur-xl flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
      <div className="w-full max-w-4xl bg-obsidian-900 border border-gold-500/30 rounded-3xl shadow-luxury overflow-hidden flex flex-col h-[650px] max-h-[90vh]">
        
        {/* Header */}
        <div className="p-4 bg-obsidian-950 border-b border-gold-500/20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400">
              <Eye className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-bold text-ivory-100">360° VIRTUAL WALKTHROUGH — {venue.name}</h3>
              <p className="text-[10px] text-gold-400">{venue.branchName} • Interactive Panoramic Component</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 rounded-full text-ivory-100/50 hover:text-ivory-100">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 360 View Area */}
        <div className="flex-1 relative overflow-hidden bg-obsidian-950 flex items-center justify-center">
          
          <div 
            className="w-full h-full transition-transform duration-300 relative flex items-center justify-center"
            style={{ 
              transform: `scale(${zoom}) rotate(${rotation}deg)` 
            }}
          >
            <img 
              src={venue.heroImage} 
              alt={venue.name}
              className="w-full h-full object-cover filter contrast-105"
            />

            {/* 360 Overlay Grid Lines */}
            <div className="absolute inset-0 border-2 border-gold-500/20 pointer-events-none grid grid-cols-4 grid-rows-3">
              <div className="border border-gold-500/10" />
              <div className="border border-gold-500/10" />
              <div className="border border-gold-500/10" />
              <div className="border border-gold-500/10" />
            </div>

            <div className="absolute bottom-6 left-6 px-4 py-2 rounded-xl bg-obsidian-900/90 border border-gold-500/30 backdrop-blur-md text-xs text-ivory-100">
              <div className="font-serif font-bold text-gold-400">{venue.name}</div>
              <div className="text-[10px] text-ivory-100/70">Pillarless Ceiling • {venue.capacity.max} Max Capacity</div>
            </div>
          </div>

          {/* Interactive Controls Overlay */}
          <div className="absolute bottom-6 right-6 flex items-center gap-2 p-2 rounded-2xl bg-obsidian-900/90 border border-gold-500/30 backdrop-blur-md">
            <button
              onClick={() => setRotation(r => r - 45)}
              className="p-2 rounded-lg bg-obsidian-800 text-gold-400 hover:bg-gold-500/20 transition"
              title="Pan Left"
            >
              <RotateCw className="w-4 h-4 -scale-x-100" />
            </button>
            <button
              onClick={() => setRotation(r => r + 45)}
              className="p-2 rounded-lg bg-obsidian-800 text-gold-400 hover:bg-gold-500/20 transition"
              title="Pan Right"
            >
              <RotateCw className="w-4 h-4" />
            </button>
            <button
              onClick={() => setZoom(z => Math.min(z + 0.2, 2))}
              className="p-2 rounded-lg bg-obsidian-800 text-gold-400 hover:bg-gold-500/20 transition"
              title="Zoom In"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              onClick={() => setZoom(z => Math.max(z - 0.2, 0.8))}
              className="p-2 rounded-lg bg-obsidian-800 text-gold-400 hover:bg-gold-500/20 transition"
              title="Zoom Out"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Footer Disclaimer */}
        <div className="p-3 bg-obsidian-950 border-t border-gold-500/20 text-center text-[10px] text-ivory-100/60 flex items-center justify-center gap-1.5">
          <ShieldAlert className="w-3.5 h-3.5 text-gold-400" />
          <span>This is an interactive 360° virtual walkthrough placeholder component until full spherical client media is attached.</span>
        </div>

      </div>
    </div>
  );
};
