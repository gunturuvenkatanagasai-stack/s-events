import React, { useState } from 'react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { videosData, VIDEO_CATEGORIES } from '../data/videos';
import { VideoItem } from '../types';
import { Play, X, MapPin, Sparkles, Film } from 'lucide-react';
import { ImageWithFallback } from '../components/ui/ImageWithFallback';

export const VideoGallery: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);

  const filteredVideos = activeCategory === 'ALL'
    ? videosData
    : videosData.filter(v => v.category === activeCategory);

  return (
    <div className="py-16 bg-obsidian-950 text-ivory-100 font-sans min-h-screen">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        
        <SectionHeading
          badge="CINEMATIC FILMS"
          title="Video Gallery & Drone Highlights"
          subtitle="Watch 4K wedding films, drone walkthroughs, bride entries, and live stage sound performances."
        />

        {/* Category Pills */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-4 mb-10 scrollbar-none text-xs">
          {VIDEO_CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl border text-xs font-semibold whitespace-nowrap transition ${
                activeCategory === cat
                  ? 'border-gold-500 bg-gold-500/20 text-gold-300 shadow-gold-glow'
                  : 'border-gold-500/10 bg-obsidian-900/60 text-ivory-100/70 hover:border-gold-500/30'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Video Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredVideos.map(video => (
            <div 
              key={video.id}
              onClick={() => setSelectedVideo(video)}
              className="rounded-3xl overflow-hidden bg-obsidian-900 border border-gold-500/20 hover:border-gold-500/50 transition duration-500 cursor-pointer group shadow-luxury relative flex flex-col justify-between"
            >
              <div className="relative h-64 overflow-hidden">
                <ImageWithFallback
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                />
                
                <div className="absolute inset-0 bg-obsidian-950/40 group-hover:bg-obsidian-950/20 transition flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-gold-500 text-obsidian-950 flex items-center justify-center shadow-gold-glow group-hover:scale-110 transition duration-300 border-2 border-obsidian-950">
                    <Play className="w-7 h-7 fill-current ml-1" />
                  </div>
                </div>

                <span className="absolute bottom-4 right-4 px-3 py-1 rounded-full bg-obsidian-950/90 font-mono text-[11px] text-gold-400 border border-gold-500/30">
                  {video.duration}
                </span>

                <span className="absolute top-4 left-4 px-2.5 py-1 rounded-md bg-gold-500 text-obsidian-950 font-bold font-mono text-[10px] uppercase shadow-gold-glow">
                  {video.isClientVideo ? 'OUR FILM' : 'INSPIRATION'}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] px-2.5 py-1 rounded bg-gold-500/10 text-gold-400 border border-gold-500/20 font-bold uppercase tracking-wider">
                    {video.category}
                  </span>
                  <h3 className="font-serif text-lg md:text-xl font-bold text-ivory-100 mt-2 line-clamp-2 group-hover:text-gold-300 transition-colors">
                    {video.title}
                  </h3>
                  <p className="text-xs text-ivory-100/70 mt-2 line-clamp-2">{video.description}</p>
                </div>

                {video.location && (
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-gold-400 mt-4 border-t border-gold-500/10 pt-3">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{video.location}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Video Player Modal */}
        {selectedVideo && (
          <div className="fixed inset-0 z-50 bg-obsidian-950/95 backdrop-blur-2xl flex items-center justify-center p-4">
            <div className="max-w-4xl w-full bg-obsidian-900 border border-gold-500/40 rounded-3xl overflow-hidden relative p-4 shadow-2xl">
              <button 
                onClick={() => setSelectedVideo(null)} 
                className="absolute top-4 right-4 p-2.5 rounded-full bg-obsidian-950 text-gold-400 border border-gold-500/30 hover:bg-gold-500 hover:text-obsidian-950 transition z-20"
              >
                <X className="w-6 h-6" />
              </button>
              
              <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black mb-4">
                <iframe
                  src={selectedVideo.videoUrl}
                  title={selectedVideo.title}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>

              <div className="p-2 text-left">
                <h3 className="font-serif font-bold text-xl text-ivory-100">{selectedVideo.title}</h3>
                <p className="text-xs text-ivory-100/70 mt-1">{selectedVideo.description}</p>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
