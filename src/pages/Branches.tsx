import React from 'react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { branchesData } from '../data/branches';
import { Phone, Mail, MapPin, ExternalLink, MessageCircle, ShieldCheck, Car, Building2 } from 'lucide-react';

export const Branches: React.FC = () => {
  return (
    <div className="py-16 bg-obsidian-950 text-ivory-100 font-sans">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        
        <SectionHeading
          badge="OUR LUXURY BRANCHES"
          title="3 Flagship Venues in South India"
          subtitle="Explore Gachibowli Palace in Hyderabad, Marathahalli Imperial Convention in Bengaluru, and Sri Venkateswara Kalyan Mandapam in AP."
        />

        <div className="space-y-16">
          {branchesData.map((branch, idx) => (
            <div 
              key={branch.id}
              className="p-8 rounded-3xl bg-obsidian-900 border border-gold-500/30 shadow-luxury grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              {/* Branch Information */}
              <div className="lg:col-span-6 space-y-4">
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-gold-500/20 text-gold-400 border border-gold-500/30 uppercase tracking-widest">
                  {branch.city} Flagship Branch
                </span>
                <h3 className="font-serif text-3xl font-bold text-ivory-100">{branch.name}</h3>
                <p className="text-xs text-gold-300 font-mono">{branch.addressPlaceholder}</p>
                <p className="text-xs text-ivory-100/70">{branch.fullAddress}</p>

                <div className="grid grid-cols-2 gap-3 text-xs pt-2">
                  <div className="flex items-center gap-2 text-ivory-100/80">
                    <Phone className="w-4 h-4 text-gold-400" />
                    <span>+91 {branch.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-ivory-100/80">
                    <Building2 className="w-4 h-4 text-gold-400" />
                    <span>{branch.capacity}</span>
                  </div>
                  <div className="flex items-center gap-2 text-ivory-100/80">
                    <Car className="w-4 h-4 text-gold-400" />
                    <span>{branch.parkingCapacity}</span>
                  </div>
                  <div className="flex items-center gap-2 text-ivory-100/80">
                    <ShieldCheck className="w-4 h-4 text-gold-400" />
                    <span>{branch.manager}</span>
                  </div>
                </div>

                <div className="space-y-1 pt-2">
                  <div className="text-[11px] font-bold text-gold-400 uppercase">Key Amenities:</div>
                  <div className="flex flex-wrap gap-1.5 text-[10px]">
                    {branch.amenities.map((amenity, i) => (
                      <span key={i} className="px-2 py-0.5 rounded bg-obsidian-950 border border-gold-500/15 text-ivory-100/80">
                        ✓ {amenity}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-gold-500/10">
                  <a
                    href={branch.googleMapDirectUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 py-3 rounded-xl bg-gold-500 text-obsidian-900 font-bold text-xs uppercase flex items-center justify-center gap-1.5 shadow-gold-glow"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <a
                    href={`https://wa.me/91${branch.whatsapp}?text=Hello%20S%20EVENTS%20${branch.city}%20Branch`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-5 py-3 rounded-xl bg-green-600/20 border border-green-500/40 text-green-400 font-bold text-xs hover:bg-green-600/30 transition flex items-center gap-1.5"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Google Map Embed Container */}
              <div className="lg:col-span-6 h-80 rounded-2xl overflow-hidden border border-gold-500/20 relative shadow-luxury">
                <iframe
                  src={branch.googleMapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: 'contrast(105%) opacity(0.9)' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={branch.name}
                />
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};
