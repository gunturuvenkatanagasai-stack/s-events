import React, { useState, useRef } from 'react';
import { Sparkles, SlidersHorizontal, MapPin } from 'lucide-react';
import { BEFORE_AFTER_DATA } from '../../data/gallery';

export const BeforeAfterSlider: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50); // percentage
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentItem = BEFORE_AFTER_DATA[selectedIndex];

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    if (percentage < 0) percentage = 0;
    if (percentage > 100) percentage = 100;
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      handleMove(e.clientX);
    }
  };

  return (
    <div className="bg-obsidian-900/60 border border-gold-500/20 rounded-3xl p-6 md:p-8 my-12 shadow-luxury backdrop-blur-md">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-400 text-xs font-semibold uppercase tracking-wider mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Transformation Showcase</span>
        </div>
        <h2 className="font-serif font-bold text-2xl md:text-3xl text-ivory-100">
          Before & After Venue Transformation
        </h2>
        <p className="text-xs md:text-sm text-ivory-100/70 max-w-2xl mx-auto mt-2">
          Drag the slider handle left and right to experience how S EVENTS turns raw open spaces into breathtaking luxury Kalyan Mandapams.
        </p>
      </div>

      {/* Select buttons for different venues */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
        {BEFORE_AFTER_DATA.map((item, idx) => (
          <button
            key={item.id}
            onClick={() => {
              setSelectedIndex(idx);
              setSliderPosition(50);
            }}
            className={`px-4 py-2 rounded-xl text-xs font-semibold border transition ${
              selectedIndex === idx
                ? 'border-gold-500 bg-gold-500 text-obsidian-950 font-bold shadow-gold-glow'
                : 'border-gold-500/20 bg-obsidian-950/60 text-ivory-100/70 hover:border-gold-500/40'
            }`}
          >
            {item.title.split('—')[0]}
          </button>
        ))}
      </div>

      {/* Interactive Slider Container */}
      <div className="max-w-4xl mx-auto">
        <div 
          ref={containerRef}
          onMouseDown={() => setIsDragging(true)}
          onMouseUp={() => setIsDragging(false)}
          onMouseLeave={() => setIsDragging(false)}
          onMouseMove={handleMouseMove}
          onTouchMove={handleTouchMove}
          className="relative w-full h-[320px] md:h-[480px] rounded-2xl overflow-hidden cursor-ew-resize select-none border border-gold-500/30 shadow-2xl"
        >
          {/* AFTER IMAGE (Background) */}
          <img 
            src={currentItem.afterImage} 
            alt={`After decoration - ${currentItem.title}`}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute top-4 right-4 bg-gold-500 text-obsidian-950 font-bold text-xs px-3 py-1 rounded-full shadow-lg z-10 uppercase tracking-wider">
            AFTER DECORATION
          </div>

          {/* BEFORE IMAGE (Clipped Foreground) */}
          <div 
            className="absolute inset-y-0 left-0 overflow-hidden"
            style={{ width: `${sliderPosition}%` }}
          >
            <img 
              src={currentItem.beforeImage} 
              alt={`Before decoration - ${currentItem.title}`}
              className="absolute inset-0 w-full h-full object-cover max-w-none"
              style={{ width: containerRef.current ? `${containerRef.current.clientWidth}px` : '100%' }}
            />
            <div className="absolute top-4 left-4 bg-obsidian-950/90 text-ivory-100 border border-ivory-100/30 font-bold text-xs px-3 py-1 rounded-full shadow-lg uppercase tracking-wider">
              BEFORE DECORATION
            </div>
          </div>

          {/* DRAGGABLE DIVIDER LINE */}
          <div 
            className="absolute inset-y-0 w-1 bg-gold-400 shadow-gold-glow z-20 flex items-center justify-center pointer-events-none"
            style={{ left: `${sliderPosition}%` }}
          >
            <div className="w-9 h-9 rounded-full bg-gold-500 text-obsidian-950 flex items-center justify-center shadow-luxury border-2 border-obsidian-950">
              <SlidersHorizontal className="w-4 h-4" />
            </div>
          </div>
        </div>

        {/* Caption details */}
        <div className="mt-4 p-4 rounded-xl bg-obsidian-950/80 border border-gold-500/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-xs">
          <div>
            <div className="font-serif font-bold text-sm text-gold-300">{currentItem.title}</div>
            <p className="text-ivory-100/70 mt-1">{currentItem.description}</p>
          </div>
          <div className="flex items-center gap-1.5 text-gold-400 font-mono text-[11px] whitespace-nowrap bg-gold-500/10 px-3 py-1.5 rounded-lg border border-gold-500/20">
            <MapPin className="w-3.5 h-3.5" />
            <span>{currentItem.location}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
