import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, X, Building2, Sparkles, Calculator, HelpCircle, ArrowRight } from 'lucide-react';
import { venuesData } from '../../data/venues';
import { servicesData } from '../../data/services';
import { packagesData } from '../../data/packages';
import { faqData } from '../../data/faq';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const filteredVenues = query ? venuesData.filter(v => 
    v.name.toLowerCase().includes(query.toLowerCase()) || 
    v.branchName.toLowerCase().includes(query.toLowerCase())
  ) : [];

  const filteredServices = query ? servicesData.filter(s => 
    s.title.toLowerCase().includes(query.toLowerCase()) || 
    s.shortDesc.toLowerCase().includes(query.toLowerCase())
  ) : [];

  const filteredPackages = query ? packagesData.filter(p => 
    p.name.toLowerCase().includes(query.toLowerCase())
  ) : [];

  const filteredFaqs = query ? faqData.filter(f => 
    f.question.toLowerCase().includes(query.toLowerCase()) || 
    f.answer.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 3) : [];

  return (
    <div className="fixed inset-0 z-50 bg-obsidian-950/90 backdrop-blur-xl flex items-start justify-center p-4 pt-16 sm:pt-24 animate-fadeIn">
      <div className="w-full max-w-2xl bg-obsidian-900 border border-gold-500/30 rounded-2xl shadow-luxury overflow-hidden flex flex-col max-h-[80vh]">
        
        {/* Search Input Bar */}
        <div className="p-4 border-b border-gold-500/20 flex items-center gap-3">
          <Search className="w-5 h-5 text-gold-400 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search venues, services, packages, calculators, FAQs..."
            className="w-full bg-transparent text-ivory-100 placeholder:text-ivory-100/40 text-sm md:text-base outline-none font-sans"
            autoFocus
          />
          <button onClick={onClose} className="p-1 rounded-full text-ivory-100/50 hover:text-ivory-100">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results Container */}
        <div className="p-4 overflow-y-auto space-y-6 flex-1 text-xs">
          
          {!query && (
            <div className="py-8 text-center text-ivory-100/50">
              <Sparkles className="w-8 h-8 mx-auto mb-2 text-gold-400/50 animate-pulse" />
              <p className="font-serif text-sm">Search S EVENTS luxury platform</p>
              <p className="text-[11px] mt-1">Try searching "Gachibowli", "Biryani", "Wedding", "Mandap", or "GST"</p>
            </div>
          )}

          {/* Venues Results */}
          {filteredVenues.length > 0 && (
            <div>
              <div className="text-[10px] font-bold tracking-widest text-gold-400 uppercase mb-2 flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5" />
                <span>Venues ({filteredVenues.length})</span>
              </div>
              <div className="space-y-2">
                {filteredVenues.map(venue => (
                  <Link
                    key={venue.id}
                    to={`/venues?id=${venue.id}`}
                    onClick={onClose}
                    className="flex items-center justify-between p-3 rounded-lg bg-obsidian-800/60 border border-gold-500/10 hover:border-gold-500/30 transition group"
                  >
                    <div>
                      <div className="font-bold text-ivory-100 group-hover:text-gold-300">{venue.name}</div>
                      <div className="text-[11px] text-ivory-100/60">{venue.branchName} • Capacity: {venue.capacity.max} Guests</div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-gold-400 opacity-0 group-hover:opacity-100 transition" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Services Results */}
          {filteredServices.length > 0 && (
            <div>
              <div className="text-[10px] font-bold tracking-widest text-gold-400 uppercase mb-2 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Event Services ({filteredServices.length})</span>
              </div>
              <div className="space-y-2">
                {filteredServices.map(service => (
                  <Link
                    key={service.id}
                    to="/services"
                    onClick={onClose}
                    className="flex items-center justify-between p-3 rounded-lg bg-obsidian-800/60 border border-gold-500/10 hover:border-gold-500/30 transition group"
                  >
                    <div>
                      <div className="font-bold text-ivory-100 group-hover:text-gold-300">{service.title}</div>
                      <div className="text-[11px] text-ivory-100/60">{service.shortDesc}</div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-gold-400 opacity-0 group-hover:opacity-100 transition" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Packages Results */}
          {filteredPackages.length > 0 && (
            <div>
              <div className="text-[10px] font-bold tracking-widest text-gold-400 uppercase mb-2 flex items-center gap-1.5">
                <Calculator className="w-3.5 h-3.5" />
                <span>Packages ({filteredPackages.length})</span>
              </div>
              <div className="space-y-2">
                {filteredPackages.map(pkg => (
                  <Link
                    key={pkg.id}
                    to="/packages"
                    onClick={onClose}
                    className="flex items-center justify-between p-3 rounded-lg bg-obsidian-800/60 border border-gold-500/10 hover:border-gold-500/30 transition group"
                  >
                    <div>
                      <div className="font-bold text-ivory-100 group-hover:text-gold-300">{pkg.name}</div>
                      <div className="text-[11px] text-ivory-100/60">{pkg.tagline}</div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-gold-400 opacity-0 group-hover:opacity-100 transition" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* FAQs Results */}
          {filteredFaqs.length > 0 && (
            <div>
              <div className="text-[10px] font-bold tracking-widest text-gold-400 uppercase mb-2 flex items-center gap-1.5">
                <HelpCircle className="w-3.5 h-3.5" />
                <span>FAQs</span>
              </div>
              <div className="space-y-2">
                {filteredFaqs.map(faq => (
                  <Link
                    key={faq.id}
                    to="/faq"
                    onClick={onClose}
                    className="p-3 rounded-lg bg-obsidian-800/60 border border-gold-500/10 hover:border-gold-500/30 block group"
                  >
                    <div className="font-semibold text-gold-300 mb-1">{faq.question}</div>
                    <div className="text-[11px] text-ivory-100/70 line-clamp-2">{faq.answer}</div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {query && filteredVenues.length === 0 && filteredServices.length === 0 && filteredPackages.length === 0 && filteredFaqs.length === 0 && (
            <div className="py-8 text-center text-ivory-100/50">
              No matching records found for "{query}". Try another search term or contact Arjun Palaparthi directly.
            </div>
          )}

        </div>

        <div className="p-3 bg-obsidian-950 border-t border-gold-500/10 text-center text-[10px] text-ivory-100/40">
          Press ESC or click outside to dismiss
        </div>

      </div>
    </div>
  );
};
