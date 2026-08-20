import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Play, Volume2, VolumeX, ArrowDown, Building2, Calendar } from 'lucide-react';
import { siteConfig } from '../../data/site';
import { useLanguageContext } from '../../context/LanguageContext';

interface HeroProps {
  onOpenSmartFinder: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenSmartFinder }) => {
  const [isMuted, setIsMuted] = useState(true);
  const { t } = useLanguageContext();

  return (
    <div className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-obsidian-950">
      
      {/* Background Video / Image Layer */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=2000&auto=format&fit=crop"
          alt="S EVENTS Luxury Illuminated Palace Background"
          className="w-full h-full object-cover scale-105 filter brightness-50 contrast-110"
        />
        {/* Luxury Gold & Dark Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-obsidian-950/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian-950/80 via-transparent to-obsidian-950/80" />
      </div>

      {/* Floating Canvas Gold Particles Accent */}
      <div className="absolute inset-0 pointer-events-none z-10 opacity-30">
        <div className="absolute top-1/4 left-1/5 w-72 h-72 rounded-full bg-gold-500/20 blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 rounded-full bg-gold-400/10 blur-3xl animate-float" />
      </div>

      {/* Hero Central Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 md:px-6 text-center pt-20 pb-16">
        
        {/* Emblem Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-obsidian-900/80 border border-gold-500/30 text-gold-400 text-xs font-semibold tracking-[0.2em] uppercase backdrop-blur-md mb-6 shadow-gold-glow animate-fadeIn">
          <Sparkles className="w-3.5 h-3.5 text-gold-400 animate-spin" />
          <span>FOUNDED BY ARJUN PALAPARTHI</span>
        </div>

        {/* Main Serif Heading */}
        <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-ivory-100 leading-[1.08] mb-6">
          S EVENTS
          <span className="block text-xl sm:text-3xl md:text-4xl lg:text-5xl font-light italic text-gold-300 mt-2">
            Where Dreams Become Unforgettable Realities
          </span>
        </h1>

        {/* Subtitle */}
        <p className="max-w-2xl mx-auto font-sans text-sm sm:text-base text-ivory-100/80 leading-relaxed mb-10 font-normal">
          India's luxury event management, royal wedding palace, venue booking, and master chef catering platform across <strong className="text-gold-400 font-semibold">Gachibowli (Hyderabad)</strong>, <strong className="text-gold-400 font-semibold">Marathahalli (Bengaluru)</strong>, and <strong className="text-gold-400 font-semibold">Chilakaluripet (Andhra Pradesh)</strong>.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mb-12">
          
          <Link
            to="/book"
            className="px-8 py-4 rounded-full bg-gradient-to-r from-gold-600 via-gold-500 to-gold-400 text-obsidian-900 font-bold text-xs sm:text-sm tracking-widest uppercase shadow-gold-glow-lg hover:brightness-110 transition transform hover:-translate-y-0.5"
          >
            {t('bookBtn')}
          </Link>

          <button
            onClick={onOpenSmartFinder}
            className="px-8 py-4 rounded-full bg-obsidian-900/80 border border-gold-500/40 hover:border-gold-400 text-ivory-100 font-semibold text-xs sm:text-sm tracking-widest uppercase backdrop-blur-md transition flex items-center gap-2 group hover:bg-gold-500/10"
          >
            <Sparkles className="w-4 h-4 text-gold-400 group-hover:scale-125 transition" />
            <span>{t('smartFinder')}</span>
          </button>

          <Link
            to="/venues"
            className="px-8 py-4 rounded-full bg-transparent border border-ivory-100/30 hover:border-gold-400 text-ivory-100 font-semibold text-xs sm:text-sm tracking-widest uppercase transition"
          >
            {t('exploreVenues')}
          </Link>

        </div>

        {/* Audio Mute/Unmute Control */}
        <div className="flex items-center justify-center gap-4 text-xs text-ivory-100/60 font-sans">
          <button 
            onClick={() => setIsMuted(!isMuted)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-obsidian-900/70 border border-gold-500/20 hover:border-gold-400 transition"
          >
            {isMuted ? <VolumeX className="w-3.5 h-3.5 text-gold-400" /> : <Volume2 className="w-3.5 h-3.5 text-gold-400" />}
            <span>{isMuted ? "Sound Off" : "Ambient Music Playing"}</span>
          </button>
        </div>

      </div>

      {/* Bottom Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-ivory-100/40 text-[10px] tracking-widest uppercase font-mono">
        <span>SCROLL TO DISCOVER OPULENCE</span>
        <ArrowDown className="w-4 h-4 text-gold-400 animate-bounce" />
      </div>

    </div>
  );
};
