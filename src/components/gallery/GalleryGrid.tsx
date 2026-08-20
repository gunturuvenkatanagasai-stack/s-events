import React from 'react';
import { GalleryItem } from '../../types';
import { ImageWithFallback } from '../ui/ImageWithFallback';
import { Heart, MapPin, Sparkles } from 'lucide-react';
import { useWishlistContext } from '../../context/WishlistContext';

interface GalleryGridProps {
  items: GalleryItem[];
  onSelectImage: (item: GalleryItem) => void;
}

export const GalleryGrid: React.FC<GalleryGridProps> = ({ items, onSelectImage }) => {
  const { addToWishlist, isInWishlist } = useWishlistContext();

  if (items.length === 0) {
    return (
      <div className="py-20 text-center text-ivory-100/60 bg-obsidian-900/40 border border-gold-500/20 rounded-3xl p-8 max-w-2xl mx-auto">
        <Sparkles className="w-12 h-12 text-gold-400 mx-auto mb-4 animate-pulse" />
        <h3 className="font-serif font-bold text-xl text-ivory-100">No Events Found</h3>
        <p className="text-xs text-ivory-100/60 mt-2">
          Try adjusting your search query or selecting a different category filter.
        </p>
      </div>
    );
  }

  return (
    <div className="columns-2 md:columns-3 lg:columns-4 gap-4 md:gap-6 space-y-4 md:space-y-6">
      {items.map(item => {
        const isWishlisted = isInWishlist(item.id);
        return (
          <div
            key={item.id}
            onClick={() => onSelectImage(item)}
            className="relative rounded-2xl md:rounded-3xl overflow-hidden group border border-gold-500/20 shadow-luxury cursor-pointer break-inside-avoid bg-obsidian-900 transform transition-all duration-500 hover:-translate-y-1 hover:border-gold-500/50 hover:shadow-gold-glow"
          >
            {/* Image Container with Hover Scale */}
            <div className="relative w-full overflow-hidden">
              <ImageWithFallback
                src={item.image}
                alt={item.alt || item.title}
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />

              {/* Gradient Overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-obsidian-950/20 to-transparent opacity-90 group-hover:opacity-80 transition-opacity" />

              {/* Top Source Badge (OUR EVENT vs INSPIRATION) */}
              <div className="absolute top-3 left-3 flex flex-col gap-1 items-start">
                <span
                  className={`text-[9px] font-mono font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md border ${
                    item.isClientPhoto
                      ? 'bg-gold-500 text-obsidian-950 border-gold-400 shadow-gold-glow'
                      : 'bg-obsidian-950/80 text-gold-300 border-gold-500/30 backdrop-blur-md'
                  }`}
                >
                  {item.isClientPhoto ? 'OUR EVENT' : 'INSPIRATION'}
                </span>
              </div>

              {/* Wishlist Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  addToWishlist({
                    id: item.id,
                    type: 'gallery',
                    title: item.title,
                    subtitle: item.location,
                    image: item.image
                  });
                }}
                className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md border transition duration-300 ${
                  isWishlisted
                    ? 'bg-gold-500 text-obsidian-950 border-gold-400 shadow-gold-glow'
                    : 'bg-obsidian-950/70 border-gold-500/30 text-gold-400 hover:bg-gold-500 hover:text-obsidian-950'
                }`}
                title="Add to Wishlist"
              >
                <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-current' : ''}`} />
              </button>

              {/* Bottom Card Content */}
              <div className="absolute bottom-3 left-3 right-3 text-left">
                <span className="inline-block text-[9px] px-2 py-0.5 rounded bg-gold-500/20 text-gold-300 font-bold uppercase tracking-wider border border-gold-500/30 mb-1">
                  {item.category}
                </span>
                <h4 className="font-serif font-bold text-xs md:text-sm text-ivory-100 line-clamp-2 group-hover:text-gold-300 transition-colors">
                  {item.title}
                </h4>
                <div className="flex items-center gap-1 text-[10px] text-ivory-100/60 mt-1 font-mono">
                  <MapPin className="w-3 h-3 text-gold-400" />
                  <span className="truncate">{item.location}</span>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
