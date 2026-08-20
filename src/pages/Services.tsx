import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Check, ArrowRight, Heart, Gift, Briefcase, Music, Baby, Home, Camera } from 'lucide-react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { servicesData } from '../data/services';

export const Services: React.FC = () => {
  return (
    <div className="py-16 bg-obsidian-950 text-ivory-100 font-sans">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        
        <SectionHeading
          badge="OPULENT CELEBRATIONS"
          title="Luxury Event Management Services"
          subtitle="From bespoke wedding mandaps to corporate tech galas, Arjun Palaparthi and team deliver seamless execution."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service) => (
            <div 
              key={service.id}
              className="p-6 rounded-3xl bg-obsidian-900 border border-gold-500/20 hover:border-gold-500/50 transition duration-500 space-y-4 shadow-luxury flex flex-col justify-between"
            >
              <div>
                <img 
                  src={service.heroImage} 
                  alt={service.title}
                  className="w-full h-48 object-cover rounded-2xl mb-4"
                />
                <h3 className="font-serif text-2xl font-bold text-ivory-100 mb-2">{service.title}</h3>
                <p className="text-xs text-ivory-100/70 mb-4">{service.description}</p>
                
                <div className="space-y-2 text-xs text-ivory-100/80 mb-6">
                  {service.keyFeatures.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-gold-500/10 flex items-center justify-between">
                <div>
                  <div className="text-[10px] text-ivory-100/50 uppercase">Starting From</div>
                  <div className="font-mono text-sm font-bold text-gold-400">₹{service.startingPrice.toLocaleString()}</div>
                </div>
                <Link
                  to="/book"
                  className="px-4 py-2 rounded-xl bg-gold-500 text-obsidian-900 font-bold text-xs uppercase shadow-gold-glow"
                >
                  Book Service
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};
