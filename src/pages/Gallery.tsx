import React, { useState, useMemo } from 'react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { galleryData, GALLERY_CATEGORIES } from '../data/gallery';
import { GalleryItem } from '../types';
import { GalleryGrid } from '../components/gallery/GalleryGrid';
import { GalleryLightbox } from '../components/gallery/GalleryLightbox';
import { BeforeAfterSlider } from '../components/gallery/BeforeAfterSlider';
import { Search, Filter, Instagram, Sparkles, SlidersHorizontal, ArrowUpRight, Camera } from 'lucide-react';

export const Gallery: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const [activeTab, setActiveTab] = useState<'all' | 'client' | 'inspiration' | 'before-after'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('ALL');
  const [selectedTheme, setSelectedTheme] = useState('ALL');
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  // Extract unique locations and themes
  const locations = useMemo(() => {
    const set = new Set<string>();
    galleryData.forEach(item => {
      if (item.location) set.add(item.location);
    });
    return ['ALL', ...Array.from(set)];
  }, []);

  const themes = useMemo(() => {
    const set = new Set<string>();
    galleryData.forEach(item => {
      if (item.theme) set.add(item.theme);
    });
    return ['ALL', ...Array.from(set)];
  }, []);

  // Filter items
  const filteredItems = useMemo(() => {
    return galleryData.filter(item => {
      // Tab filter
      if (activeTab === 'client' && !item.isClientPhoto) return false;
      if (activeTab === 'inspiration' && item.isClientPhoto) return false;

      // Category filter
      if (activeCategory !== 'ALL' && item.category !== activeCategory) return false;

      // Location filter
      if (selectedLocation !== 'ALL' && !item.location.includes(selectedLocation)) return false;

      // Theme filter
      if (selectedTheme !== 'ALL' && item.theme !== selectedTheme) return false;

      // Search query
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const matchesTitle = item.title.toLowerCase().includes(query);
        const matchesCat = item.category.toLowerCase().includes(query);
        const matchesLoc = item.location.toLowerCase().includes(query);
        const matchesDesc = item.description.toLowerCase().includes(query);
        const matchesEvent = item.eventType.toLowerCase().includes(query);
        if (!matchesTitle && !matchesCat && !matchesLoc && !matchesDesc && !matchesEvent) {
          return false;
        }
      }

      return true;
    });
  }, [activeCategory, activeTab, selectedLocation, selectedTheme, searchQuery]);

  return (
    <div className="py-16 bg-obsidian-950 text-ivory-100 font-sans min-h-screen">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        
        {/* Header */}
        <SectionHeading
          badge="S EVENTS PORTFOLIO"
          title="Opulent Event Gallery"
          subtitle="Explore authentic Telugu wedding rituals, royal mandap decor, gourmet banana leaf feasts, and live stage celebrations."
        />

        {/* Section Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition border ${
              activeTab === 'all'
                ? 'bg-gold-500 text-obsidian-950 border-gold-400 shadow-gold-glow'
                : 'bg-obsidian-900/80 text-ivory-100/70 border-gold-500/20 hover:border-gold-500/40'
            }`}
          >
            All Gallery
          </button>
          <button
            onClick={() => setActiveTab('client')}
            className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition border flex items-center gap-1.5 ${
              activeTab === 'client'
                ? 'bg-gold-500 text-obsidian-950 border-gold-400 shadow-gold-glow'
                : 'bg-obsidian-900/80 text-ivory-100/70 border-gold-500/20 hover:border-gold-500/40'
            }`}
          >
            <Camera className="w-3.5 h-3.5" />
            <span>S EVENTS — Our Events</span>
          </button>
          <button
            onClick={() => setActiveTab('inspiration')}
            className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition border flex items-center gap-1.5 ${
              activeTab === 'inspiration'
                ? 'bg-gold-500 text-obsidian-950 border-gold-400 shadow-gold-glow'
                : 'bg-obsidian-900/80 text-ivory-100/70 border-gold-500/20 hover:border-gold-500/40'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Event Inspiration</span>
          </button>
          <button
            onClick={() => setActiveTab('before-after')}
            className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition border flex items-center gap-1.5 ${
              activeTab === 'before-after'
                ? 'bg-gold-500 text-obsidian-950 border-gold-400 shadow-gold-glow'
                : 'bg-obsidian-900/80 text-ivory-100/70 border-gold-500/20 hover:border-gold-500/40'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Before / After Decor</span>
          </button>
        </div>

        {/* Search & Filter Bar */}
        {activeTab !== 'before-after' && (
          <div className="bg-obsidian-900/80 border border-gold-500/20 rounded-3xl p-4 md:p-6 mb-8 backdrop-blur-md shadow-luxury">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {/* Instant Search Bar */}
              <div className="md:col-span-2 relative">
                <Search className="w-4 h-4 text-gold-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search wedding, decor, food, location..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-obsidian-950/80 border border-gold-500/30 rounded-xl pl-11 pr-4 py-2.5 text-xs text-ivory-100 placeholder-ivory-100/40 focus:outline-none focus:border-gold-400 transition"
                />
              </div>

              {/* Location Filter */}
              <div className="relative">
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="w-full bg-obsidian-950/80 border border-gold-500/30 rounded-xl px-4 py-2.5 text-xs text-ivory-100 focus:outline-none focus:border-gold-400 transition appearance-none cursor-pointer"
                >
                  <option value="ALL">All Locations</option>
                  {locations.filter(l => l !== 'ALL').map(loc => (
                    <option key={loc} value={loc}>{loc}</option>
                  ))}
                </select>
                <Filter className="w-3.5 h-3.5 text-gold-400 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>

              {/* Theme Filter */}
              <div className="relative">
                <select
                  value={selectedTheme}
                  onChange={(e) => setSelectedTheme(e.target.value)}
                  className="w-full bg-obsidian-950/80 border border-gold-500/30 rounded-xl px-4 py-2.5 text-xs text-ivory-100 focus:outline-none focus:border-gold-400 transition appearance-none cursor-pointer"
                >
                  <option value="ALL">All Themes</option>
                  {themes.filter(t => t !== 'ALL').map(theme => (
                    <option key={theme} value={theme}>{theme}</option>
                  ))}
                </select>
                <Filter className="w-3.5 h-3.5 text-gold-400 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* 23 Category Pills Bar */}
            <div className="mt-6 border-t border-gold-500/10 pt-4">
              <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none text-xs">
                {GALLERY_CATEGORIES.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-xl border text-[11px] font-semibold tracking-wide whitespace-nowrap transition ${
                      activeCategory === cat
                        ? 'border-gold-500 bg-gold-500/20 text-gold-300 shadow-gold-glow'
                        : 'border-gold-500/10 bg-obsidian-950/60 text-ivory-100/60 hover:text-ivory-100 hover:border-gold-500/30'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Content Display */}
        {activeTab === 'before-after' ? (
          <BeforeAfterSlider />
        ) : activeTab === 'client' && filteredItems.length === 0 ? (
          <div className="bg-obsidian-900/60 border border-gold-500/20 rounded-3xl p-12 text-center max-w-2xl mx-auto my-8">
            <Camera className="w-12 h-12 text-gold-400 mx-auto mb-4 animate-pulse" />
            <h3 className="font-serif font-bold text-xl text-gold-300">Client Gallery Coming Soon</h3>
            <p className="text-xs text-ivory-100/70 mt-2">
              We are currently compiling high-resolution client photography from our recent events in Gachibowli, Chilakaluripet, and Marathahalli. Switch to "Event Inspiration" to explore real South Indian wedding concepts.
            </p>
            <button
              onClick={() => setActiveTab('inspiration')}
              className="mt-6 px-6 py-2.5 rounded-xl bg-gold-500 text-obsidian-950 font-bold text-xs uppercase tracking-wider hover:bg-gold-400 transition shadow-gold-glow"
            >
              Explore Event Inspiration
            </button>
          </div>
        ) : (
          <GalleryGrid
            items={filteredItems}
            onSelectImage={(item) => setSelectedImage(item)}
          />
        )}

        {/* Lightbox Modal */}
        {selectedImage && (
          <GalleryLightbox
            item={selectedImage}
            itemsList={filteredItems}
            onClose={() => setSelectedImage(null)}
            onSelect={(item) => setSelectedImage(item)}
          />
        )}

        {/* Social Media Section - Follow S EVENTS */}
        <div className="mt-20 bg-gradient-to-r from-obsidian-900 via-burgundy-950/40 to-obsidian-900 border border-gold-500/30 rounded-3xl p-8 md:p-12 text-center relative overflow-hidden shadow-luxury">
          <div className="max-w-2xl mx-auto relative z-10">
            <div className="w-14 h-14 rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400 mx-auto mb-4 shadow-gold-glow">
              <Instagram className="w-7 h-7" />
            </div>
            <h2 className="font-serif font-bold text-2xl md:text-3xl text-ivory-100">
              Follow S EVENTS on Instagram
            </h2>
            <p className="text-xs md:text-sm text-ivory-100/70 mt-2">
              Get daily live stories of mandap setups, bride entries, catering behind-the-scenes, and real Telugu wedding highlights.
            </p>
            <a
              href="https://www.instagram.com/arjun984706/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-6 px-8 py-3 rounded-full bg-gradient-to-r from-gold-500 to-gold-400 text-obsidian-950 font-bold text-xs uppercase tracking-wider hover:from-gold-400 hover:to-gold-300 transition-all shadow-gold-glow group"
            >
              <span>Follow on Instagram</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};
