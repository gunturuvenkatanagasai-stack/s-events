import React from 'react';
import { Phone, Mail, Instagram, MessageCircle, Sparkles, Award, ShieldCheck } from 'lucide-react';
import { siteConfig } from '../../data/site';
import { SectionHeading } from '../ui/SectionHeading';

export const FounderSpotlight: React.FC = () => {
  return (
    <section className="py-20 bg-obsidian-900 relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        
        <SectionHeading
          badge="LEADERSHIP & VISION"
          title="Meet Founder Arjun Palaparthi"
          subtitle="The visionary behind S EVENTS, turning extraordinary dreams into magnificent realities across South India."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Portrait Image Block */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md rounded-3xl overflow-hidden border-2 border-gold-500/40 shadow-luxury group">
              <img 
                src={siteConfig.founder.image} 
                alt={siteConfig.founder.name}
                className="w-full h-[450px] object-cover object-top group-hover:scale-105 transition duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-transparent to-transparent opacity-80" />
              
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-obsidian-900/90 border border-gold-500/30 backdrop-blur-md">
                <h4 className="font-serif text-xl font-bold text-ivory-100">{siteConfig.founder.name}</h4>
                <p className="text-xs text-gold-400 font-semibold">{siteConfig.founder.role}</p>
                <div className="flex items-center gap-2 mt-2 text-xs text-ivory-100/70">
                  <ShieldCheck className="w-4 h-4 text-gold-400" />
                  <span>5+ Years Event Management Experience</span>
                </div>
              </div>
            </div>

            {/* Gold Floating Emblem */}
            <div className="absolute -top-4 -right-4 w-16 h-16 rounded-full bg-gold-500/20 border border-gold-500/50 backdrop-blur-md flex items-center justify-center text-gold-400 shadow-gold-glow">
              <Sparkles className="w-8 h-8 animate-pulse" />
            </div>
          </div>

          {/* Vision Message & Direct Contact */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="p-6 rounded-2xl bg-obsidian-800/80 border border-gold-500/20">
              <div className="text-xs font-bold text-gold-400 tracking-widest uppercase mb-2">FOUNDER'S MESSAGE</div>
              <blockquote className="font-serif italic text-lg md:text-xl text-ivory-100/90 leading-relaxed mb-4">
                "{siteConfig.founder.quote}"
              </blockquote>
              <p className="text-xs text-ivory-100/70 leading-relaxed font-sans">
                {siteConfig.founder.bio}
              </p>
            </div>

            {/* Core Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div className="p-4 rounded-xl bg-obsidian-800/50 border border-gold-500/15">
                <Award className="w-5 h-5 text-gold-400 mb-2" />
                <h5 className="font-bold text-ivory-100 mb-1">Pillarless Royal Halls</h5>
                <p className="text-ivory-100/60 text-[11px]">Unobstructed 360° stage visibility</p>
              </div>

              <div className="p-4 rounded-xl bg-obsidian-800/50 border border-gold-500/15">
                <Sparkles className="w-5 h-5 text-gold-400 mb-2" />
                <h5 className="font-bold text-ivory-100 mb-1">Master Chef Cuisine</h5>
                <p className="text-ivory-100/60 text-[11px]">Authentic Hyderabadi & regional feasts</p>
              </div>

              <div className="p-4 rounded-xl bg-obsidian-800/50 border border-gold-500/15">
                <ShieldCheck className="w-5 h-5 text-gold-400 mb-2" />
                <h5 className="font-bold text-ivory-100 mb-1">Fixed Price Guarantee</h5>
                <p className="text-ivory-100/60 text-[11px]">No surprise charges or hidden fees</p>
              </div>
            </div>

            {/* Direct Connect Buttons */}
            <div className="p-6 rounded-2xl bg-gradient-to-r from-gold-600/10 via-gold-500/20 to-gold-600/10 border border-gold-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <div className="font-serif font-bold text-base text-ivory-100">Connect Directly with Arjun Palaparthi</div>
                <div className="text-xs text-gold-400">Personalized Event Consultation for Hyd, Blr & AP</div>
              </div>
              <div className="flex items-center gap-3">
                <a
                  href={`tel:${siteConfig.contact.phone}`}
                  className="px-4 py-2.5 rounded-xl bg-gold-500 text-obsidian-900 font-bold text-xs hover:bg-gold-400 transition flex items-center gap-1.5"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Now</span>
                </a>
                <a
                  href={`https://wa.me/91${siteConfig.contact.whatsapp}?text=Hello%20Arjun%20Palaparthi,%20I%20want%20to%20plan%20an%20event`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-green-600/20 border border-green-500/40 text-green-400 font-bold text-xs hover:bg-green-600/30 transition flex items-center gap-1.5"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
