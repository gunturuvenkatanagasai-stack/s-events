import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageCircle, Sparkles, MapPin } from 'lucide-react';
import { siteConfig } from '../../data/site';

export const StickyActionBar: React.FC = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-obsidian-950/95 border-t border-gold-500/30 backdrop-blur-xl py-2 px-3 sm:hidden shadow-luxury">
      <div className="grid grid-cols-4 gap-2 text-center text-[10px] font-semibold">
        
        {/* Call Button */}
        <a 
          href={`tel:${siteConfig.contact.phone}`}
          className="flex flex-col items-center justify-center p-1.5 rounded-lg bg-obsidian-800 border border-gold-500/20 text-gold-400 hover:bg-gold-500/10 transition"
        >
          <Phone className="w-4 h-4 mb-0.5" />
          <span>Call</span>
        </a>

        {/* WhatsApp Button */}
        <a 
          href={`https://wa.me/91${siteConfig.contact.whatsapp}?text=Hello%20S%20EVENTS`}
          target="_blank"
          rel="noreferrer"
          className="flex flex-col items-center justify-center p-1.5 rounded-lg bg-green-600/20 border border-green-500/30 text-green-400 hover:bg-green-600/30 transition"
        >
          <MessageCircle className="w-4 h-4 mb-0.5" />
          <span>WhatsApp</span>
        </a>

        {/* Book Now Button */}
        <Link 
          to="/book"
          className="flex flex-col items-center justify-center p-1.5 rounded-lg bg-gradient-to-r from-gold-600 to-gold-400 text-obsidian-900 font-bold shadow-gold-glow"
        >
          <Sparkles className="w-4 h-4 mb-0.5" />
          <span>Book</span>
        </Link>

        {/* Branches / Map Button */}
        <Link 
          to="/branches"
          className="flex flex-col items-center justify-center p-1.5 rounded-lg bg-obsidian-800 border border-gold-500/20 text-gold-400 hover:bg-gold-500/10 transition"
        >
          <MapPin className="w-4 h-4 mb-0.5" />
          <span>Map</span>
        </Link>

      </div>
    </div>
  );
};
