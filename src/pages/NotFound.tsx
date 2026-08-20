import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Home, ArrowRight, Compass } from 'lucide-react';

export const NotFound: React.FC = () => {
  return (
    <div className="py-24 bg-obsidian-950 text-ivory-100 font-sans min-h-[75vh] flex items-center justify-center">
      <div className="max-w-2xl mx-auto px-4 text-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400 mx-auto shadow-gold-glow animate-pulse">
          <Sparkles className="w-10 h-10" />
        </div>

        <div className="font-mono text-xs font-bold text-gold-400 uppercase tracking-widest px-3 py-1 rounded-full bg-gold-500/10 border border-gold-500/20 inline-block">
          ERROR 404 • PAGE NOT FOUND
        </div>

        <h1 className="font-serif font-bold text-3xl md:text-5xl text-ivory-100">
          Uncharted Destination
        </h1>

        <p className="text-sm md:text-base text-ivory-100/70 max-w-lg mx-auto">
          The page you are looking for might have been relocated or doesn't exist. Let us guide you back to our flagship venue showcase.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <Link
            to="/"
            className="px-8 py-3.5 rounded-full bg-gradient-to-r from-gold-600 via-gold-500 to-gold-400 text-obsidian-900 font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-gold-glow hover:from-gold-500 hover:to-gold-300 transition"
          >
            <Home className="w-4 h-4" />
            <span>Return to Home</span>
          </Link>

          <Link
            to="/venues"
            className="px-8 py-3.5 rounded-full border border-gold-500/30 text-gold-400 font-bold text-xs uppercase tracking-wider flex items-center gap-2 hover:bg-gold-500/10 transition"
          >
            <Compass className="w-4 h-4" />
            <span>Explore Royal Venues</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
