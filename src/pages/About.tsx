import React from 'react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { siteConfig } from '../data/site';
import { teamData, awardsData } from '../data/team';
import { FounderSpotlight } from '../components/home/FounderSpotlight';
import { Award, ShieldCheck, Heart, Sparkles, Building2, Users } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="py-16 bg-obsidian-950 text-ivory-100 font-sans">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        
        <SectionHeading
          badge="OUR LEGACY & LEADERSHIP"
          title="About S EVENTS Platform"
          subtitle="Sculpting royal milestone celebrations and setting gold standards in event hospitality since 2011."
        />

        {/* Founder Spotlight */}
        <FounderSpotlight />

        {/* Core Executive Leadership */}
        <div className="my-20">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold tracking-widest text-gold-400 uppercase">
              EXPERIENCED PROFESSIONALS
            </span>
            <h3 className="font-serif text-3xl font-bold text-ivory-100 mt-1">
              Executive Leadership Team
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamData.map((member) => (
              <div key={member.id} className="p-6 rounded-2xl bg-obsidian-900 border border-gold-500/20 text-center space-y-3 group">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-24 h-24 rounded-full mx-auto object-cover object-top border-2 border-gold-500/30 group-hover:scale-105 transition"
                />
                <div>
                  <h4 className="font-serif font-bold text-base text-ivory-100">{member.name}</h4>
                  <div className="text-xs text-gold-400 font-semibold mt-0.5">{member.role}</div>
                  <div className="text-[10px] text-ivory-100/50">{member.branch}</div>
                </div>
                <p className="text-[11px] text-ivory-100/70">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Awards Wall */}
        <div className="my-20 p-8 rounded-3xl bg-obsidian-900 border border-gold-500/30">
          <div className="text-center mb-8">
            <span className="text-xs font-semibold tracking-widest text-gold-400 uppercase">RECOGNITION</span>
            <h3 className="font-serif text-2xl font-bold text-ivory-100 mt-1">Accolades & Awards</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {awardsData.map((award) => (
              <div key={award.id} className="p-6 rounded-2xl bg-obsidian-950 border border-gold-500/15 space-y-2">
                <Award className="w-8 h-8 text-gold-400" />
                <div className="font-serif font-bold text-base text-ivory-100">{award.title}</div>
                <div className="text-xs text-gold-400 font-mono">{award.year} • {award.organization}</div>
                <p className="text-xs text-ivory-100/70">{award.description}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
