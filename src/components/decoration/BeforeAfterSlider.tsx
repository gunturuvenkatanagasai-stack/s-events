import React, { useState } from 'react';

export const BeforeAfterSlider: React.FC = () => {
  const [sliderPos, setSliderPos] = useState(50);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    const percent = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(percent);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const touch = e.touches[0];
    const x = Math.max(0, Math.min(touch.clientX - rect.left, rect.width));
    const percent = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(percent);
  };

  return (
    <div className="my-12">
      <div className="text-center mb-6">
        <span className="text-xs font-semibold tracking-widest text-gold-400 uppercase">
          INTERACTIVE TRANSFORMATION
        </span>
        <h3 className="font-serif text-2xl md:text-4xl font-bold text-ivory-100 mt-1">
          Before vs. After Decoration
        </h3>
        <p className="text-xs text-ivory-100/70">Drag the slider left or right to see raw venue hall vs. S EVENTS royal transformation</p>
      </div>

      <div 
        className="relative w-full max-w-4xl mx-auto h-[400px] md:h-[500px] rounded-3xl overflow-hidden shadow-luxury border-2 border-gold-500/30 cursor-ew-resize select-none"
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
      >
        {/* After Image (Full background) */}
        <img 
          src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1400&auto=format&fit=crop" 
          alt="After Decoration S EVENTS Royal Telugu Kalyan Mandapam"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute top-4 right-4 px-3 py-1 rounded bg-gold-500 text-obsidian-900 font-bold text-xs uppercase shadow-gold-glow">
          AFTER DECORATION (S EVENTS)
        </div>

        {/* Before Image (Clipped overlay) */}
        <div 
          className="absolute inset-0 overflow-hidden"
          style={{ width: `${sliderPos}%` }}
        >
          <img 
            src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1400&auto=format&fit=crop" 
            alt="Before Raw Venue"
            className="absolute inset-0 w-full h-full object-cover filter grayscale contrast-120"
            style={{ width: '100%', maxWidth: 'none' }}
          />
          <div className="absolute top-4 left-4 px-3 py-1 rounded bg-obsidian-900/90 text-ivory-100 font-bold text-xs uppercase border border-ivory-100/20">
            BEFORE (RAW VENUE HALL)
          </div>
        </div>

        {/* Draggable Divider Handle */}
        <div 
          className="absolute top-0 bottom-0 w-1 bg-gold-400 shadow-gold-glow pointer-events-none"
          style={{ left: `${sliderPos}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-gold-500 border-2 border-obsidian-900 text-obsidian-900 font-bold flex items-center justify-center text-xs shadow-gold-glow">
            ↔
          </div>
        </div>

      </div>
    </div>
  );
};
