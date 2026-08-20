import React, { useState, useEffect, useRef } from 'react';
import { GalleryItem } from '../../types';
import { ImageWithFallback } from '../ui/ImageWithFallback';
import { 
  X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut, 
  Share2, Download, Heart, MapPin, Tag, Sparkles, Check 
} from 'lucide-react';
import { useWishlistContext } from '../../context/WishlistContext';

interface GalleryLightboxProps {
  item: GalleryItem;
  itemsList: GalleryItem[];
  onClose: () => void;
  onSelect: (item: GalleryItem) => void;
}

export const GalleryLightbox: React.FC<GalleryLightboxProps> = ({
  item,
  itemsList,
  onClose,
  onSelect
}) => {
  const [isZoomed, setIsZoomed] = useState(false);
  const [copied, setCopied] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const { addToWishlist, isInWishlist } = useWishlistContext();

  const currentIndex = itemsList.findIndex(g => g.id === item.id);
  const isWishlisted = isInWishlist(item.id);

  const handlePrev = () => {
    setIsZoomed(false);
    const prevIdx = currentIndex > 0 ? currentIndex - 1 : itemsList.length - 1;
    onSelect(itemsList[prevIdx]);
  };

  const handleNext = () => {
    setIsZoomed(false);
    const nextIdx = currentIndex < itemsList.length - 1 ? currentIndex + 1 : 0;
    onSelect(itemsList[nextIdx]);
  };

  // Keyboard controls (ESC, Left, Right)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, itemsList]);

  // Touch Swipe Handlers for Mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches[0]) {
      touchStartX.current = e.touches[0].clientX;
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || !e.changedTouches[0]) return;
    const diffX = touchStartX.current - e.changedTouches[0].clientX;
    if (diffX > 50) {
      handleNext(); // swipe left -> next
    } else if (diffX < -50) {
      handlePrev(); // swipe right -> prev
    }
    touchStartX.current = null;
  };

  // Share functionality
  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: item.title,
          text: `${item.title} - S EVENTS Luxury Event Gallery`,
          url: window.location.href,
        });
      } catch (err) {
        // fallback to copy
        copyLink();
      }
    } else {
      copyLink();
    }
  };

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Download image
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = item.image;
    link.download = `${item.title.replace(/[^a-zA-Z0-9]/g, '_')}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div 
      className="fixed inset-0 z-50 bg-obsidian-950/95 backdrop-blur-2xl flex flex-col justify-between p-4 md:p-6 overflow-hidden text-ivory-100 select-none animate-fadeIn"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Top Header Bar */}
      <div className="flex items-center justify-between gap-4 py-2 border-b border-gold-500/20 max-w-7xl mx-auto w-full">
        {/* Left: Counter & Source Badge */}
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs font-bold text-gold-400 bg-gold-500/10 px-3 py-1 rounded-full border border-gold-500/30">
            {currentIndex + 1} / {itemsList.length}
          </span>
          <span 
            className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${
              item.isClientPhoto 
                ? 'bg-gold-500 text-obsidian-950 border-gold-400 font-extrabold shadow-gold-glow' 
                : 'bg-obsidian-900 text-gold-300 border-gold-500/30'
            }`}
          >
            {item.isClientPhoto ? 'S EVENTS — OUR EVENT' : 'INSPIRATION'}
          </span>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsZoomed(!isZoomed)}
            title={isZoomed ? "Reset Zoom" : "Zoom Image"}
            className="p-2.5 rounded-full bg-obsidian-900 border border-gold-500/30 text-gold-300 hover:bg-gold-500 hover:text-obsidian-950 transition"
          >
            {isZoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
          </button>

          <button
            onClick={handleShare}
            title="Share Image"
            className="p-2.5 rounded-full bg-obsidian-900 border border-gold-500/30 text-gold-300 hover:bg-gold-500 hover:text-obsidian-950 transition relative"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}
          </button>

          <button
            onClick={handleDownload}
            title="Download Image"
            className="p-2.5 rounded-full bg-obsidian-900 border border-gold-500/30 text-gold-300 hover:bg-gold-500 hover:text-obsidian-950 transition"
          >
            <Download className="w-4 h-4" />
          </button>

          <button
            onClick={() => {
              addToWishlist({
                id: item.id,
                type: 'gallery',
                title: item.title,
                subtitle: item.location,
                image: item.image
              });
            }}
            title="Add to Wishlist"
            className={`p-2.5 rounded-full border transition ${
              isWishlisted 
                ? 'bg-gold-500 text-obsidian-950 border-gold-400' 
                : 'bg-obsidian-900 border-gold-500/30 text-gold-300 hover:bg-gold-500 hover:text-obsidian-950'
            }`}
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
          </button>

          <button
            onClick={onClose}
            title="Close Lightbox (ESC)"
            className="p-2.5 rounded-full bg-burgundy-950/80 border border-gold-500/40 text-gold-400 hover:bg-gold-500 hover:text-obsidian-950 transition ml-2"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Image Area with Previous / Next Arrows */}
      <div className="relative flex-1 flex items-center justify-center my-4 overflow-hidden">
        {/* Previous Button */}
        <button
          onClick={handlePrev}
          title="Previous Image (Left Arrow)"
          className="absolute left-2 md:left-6 z-20 p-3 rounded-full bg-obsidian-950/80 border border-gold-500/30 text-gold-300 hover:bg-gold-500 hover:text-obsidian-950 transition shadow-luxury"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* Display Image */}
        <div className={`relative max-w-5xl max-h-[70vh] transition-transform duration-300 overflow-auto ${isZoomed ? 'scale-125 cursor-zoom-out' : 'cursor-zoom-in'}`}>
          <ImageWithFallback
            src={item.image}
            alt={item.alt || item.title}
            className="w-full max-h-[70vh] object-contain rounded-2xl border border-gold-500/30 shadow-2xl"
          />
        </div>

        {/* Next Button */}
        <button
          onClick={handleNext}
          title="Next Image (Right Arrow)"
          className="absolute right-2 md:right-6 z-20 p-3 rounded-full bg-obsidian-950/80 border border-gold-500/30 text-gold-300 hover:bg-gold-500 hover:text-obsidian-950 transition shadow-luxury"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Bottom Information Footer */}
      <div className="max-w-4xl mx-auto w-full bg-obsidian-900/90 border border-gold-500/30 rounded-2xl p-4 md:p-6 backdrop-blur-xl shadow-luxury">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-gold-500/20 text-gold-300 border border-gold-500/30">
                {item.category}
              </span>
              {item.theme && (
                <span className="text-[10px] font-mono text-ivory-100/60 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-gold-400" />
                  {item.theme}
                </span>
              )}
            </div>
            <h3 className="font-serif font-bold text-lg md:text-xl text-ivory-100">{item.title}</h3>
            <p className="text-xs text-ivory-100/70 mt-1 max-w-2xl">{item.description}</p>
          </div>

          <div className="flex flex-wrap md:flex-col items-start md:items-end gap-2 text-xs font-mono text-gold-400 whitespace-nowrap">
            <div className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" />
              <span>{item.location}</span>
            </div>
            <div className="flex items-center gap-1 text-ivory-100/50 text-[11px]">
              <Tag className="w-3 h-3" />
              <span>{item.eventType}</span>
              {item.year && <span>• {item.year}</span>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
