import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Instagram, MessageCircle, Sparkles, ExternalLink } from 'lucide-react';
import { siteConfig } from '../../data/site';
import { branchesData } from '../../data/branches';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-obsidian-950 border-t border-gold-500/20 text-ivory-100/80 font-sans relative overflow-hidden pt-16 pb-24 md:pb-16">
      
      {/* Background Gold Ambient Radial */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-gold-radial pointer-events-none opacity-40" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        
        {/* Founder Spotlight Banner */}
        <div className="mb-16 p-8 rounded-3xl bg-gradient-to-r from-obsidian-900 via-obsidian-800 to-obsidian-900 border border-gold-500/30 shadow-luxury flex flex-col md:flex-row items-center gap-8">
          <div className="relative shrink-0">
            <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-2 border-gold-500/50 shadow-gold-glow">
              <img 
                src={siteConfig.founder.image} 
                alt={siteConfig.founder.name}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="absolute -bottom-2 -right-2 px-3 py-1 bg-gold-500 text-obsidian-900 text-[10px] font-bold rounded-full uppercase tracking-wider">
              Founder
            </div>
          </div>
          <div className="flex-1 text-center md:text-left">
            <div className="text-xs font-semibold tracking-widest text-gold-400 uppercase mb-1">
              {siteConfig.founder.role}
            </div>
            <h3 className="font-serif text-2xl md:text-3xl font-bold text-ivory-100 mb-2">
              {siteConfig.founder.name}
            </h3>
            <p className="font-serif italic text-gold-200/90 text-sm md:text-base mb-3 max-w-3xl">
              "{siteConfig.founder.quote}"
            </p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-xs">
              <a href={`tel:${siteConfig.contact.phone}`} className="flex items-center gap-1.5 text-gold-400 hover:underline">
                <Phone className="w-3.5 h-3.5" />
                <span>+91 {siteConfig.contact.phone}</span>
              </a>
              <span className="text-gold-500/30">•</span>
              <a href={`mailto:${siteConfig.contact.email}`} className="flex items-center gap-1.5 text-gold-400 hover:underline">
                <Mail className="w-3.5 h-3.5" />
                <span>{siteConfig.contact.email}</span>
              </a>
              <span className="text-gold-500/30">•</span>
              <a href={`https://instagram.com/${siteConfig.contact.instagram.replace('@', '')}`} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-gold-400 hover:underline">
                <Instagram className="w-3.5 h-3.5" />
                <span>{siteConfig.contact.instagram}</span>
              </a>
            </div>
          </div>
        </div>

        {/* 3 Prime Branches Grid */}
        <div className="mb-16">
          <div className="text-center mb-8">
            <span className="text-xs font-semibold tracking-widest text-gold-400 uppercase">
              OUR LUXURY DESTINATIONS
            </span>
            <h4 className="font-serif text-2xl md:text-3xl font-bold text-ivory-100 mt-1">
              3 Flagship Branches Across South India
            </h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {branchesData.map((branch) => (
              <div 
                key={branch.id}
                className="p-6 rounded-2xl bg-obsidian-900/80 border border-gold-500/20 hover:border-gold-500/40 transition group backdrop-blur-md"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold px-2.5 py-1 rounded bg-gold-500/10 text-gold-400 border border-gold-500/30 uppercase tracking-wider">
                    {branch.city} Branch
                  </span>
                  <div className="text-xs text-gold-400 font-semibold">
                    ★ {branch.rating} / 5
                  </div>
                </div>
                <h5 className="font-serif text-xl font-bold text-ivory-100 group-hover:text-gold-300 transition mb-2">
                  {branch.name}
                </h5>
                <p className="text-xs text-ivory-100/70 mb-4 line-clamp-2">
                  {branch.addressPlaceholder}
                </p>
                <div className="space-y-2 text-xs mb-4">
                  <div className="flex items-center gap-2 text-ivory-100/80">
                    <Phone className="w-3.5 h-3.5 text-gold-400" />
                    <span>+91 {branch.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-ivory-100/80">
                    <MapPin className="w-3.5 h-3.5 text-gold-400" />
                    <span>{branch.capacity} Capacity</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 pt-3 border-t border-gold-500/10">
                  <a 
                    href={branch.googleMapDirectUrl} 
                    target="_blank" 
                    rel="noreferrer"
                    className="flex-1 py-2 text-center text-xs font-semibold text-gold-400 border border-gold-500/30 rounded-lg hover:bg-gold-500/10 transition flex items-center justify-center gap-1"
                  >
                    <span>Get Directions</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <a 
                    href={`https://wa.me/91${branch.whatsapp}?text=Hello%20S%20EVENTS%20${branch.city}%20Branch`}
                    target="_blank" 
                    rel="noreferrer"
                    className="p-2 rounded-lg bg-green-600/20 text-green-400 border border-green-500/30 hover:bg-green-600/30 transition"
                    title="Chat on WhatsApp"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16 pt-12 border-t border-gold-500/20 text-xs">
          
          {/* Brand Info */}
          <div className="col-span-2 md:col-span-1 space-y-3">
            <div className="font-serif text-2xl font-bold tracking-widest text-gold-400">
              S EVENTS
            </div>
            <p className="text-ivory-100/70 leading-relaxed">
              India's luxury event management, wedding planner, venue booking & master chef catering platform founded by Arjun Palaparthi.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href={`https://wa.me/91${siteConfig.contact.whatsapp}`} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400 hover:bg-gold-500/20 transition">
                <MessageCircle className="w-4 h-4" />
              </a>
              <a href={`https://instagram.com/${siteConfig.contact.instagram.replace('@', '')}`} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400 hover:bg-gold-500/20 transition">
                <Instagram className="w-4 h-4" />
              </a>
              <a href={`tel:${siteConfig.contact.phone}`} className="w-8 h-8 rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400 hover:bg-gold-500/20 transition">
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-2">
            <div className="font-serif font-bold text-gold-400 uppercase tracking-wider mb-3">
              Explore & Venues
            </div>
            <ul className="space-y-2 text-ivory-100/70">
              <li><Link to="/venues" className="hover:text-gold-300 transition">Venues Catalog</Link></li>
              <li><Link to="/services" className="hover:text-gold-300 transition">Event Services</Link></li>
              <li><Link to="/catering" className="hover:text-gold-300 transition">Catering Menu Builder</Link></li>
              <li><Link to="/decoration" className="hover:text-gold-300 transition">Decoration Studio</Link></li>
              <li><Link to="/packages" className="hover:text-gold-300 transition">Event Packages</Link></li>
            </ul>
          </div>

          {/* Tools & Calculators */}
          <div className="space-y-2">
            <div className="font-serif font-bold text-gold-400 uppercase tracking-wider mb-3">
              Smart Planning Tools
            </div>
            <ul className="space-y-2 text-ivory-100/70">
              <li><Link to="/calculators" className="hover:text-gold-300 transition">15+ Event Calculators</Link></li>
              <li><Link to="/planner" className="hover:text-gold-300 transition">12-Month Wedding Planner</Link></li>
              <li><Link to="/book" className="hover:text-gold-300 transition">7-Step Event Booking</Link></li>
              <li><Link to="/dashboard" className="hover:text-gold-300 transition">Customer Portal & Pass</Link></li>
              <li><Link to="/faq" className="hover:text-gold-300 transition">40+ FAQ Knowledgebase</Link></li>
            </ul>
          </div>

          {/* Branches & Legal */}
          <div className="space-y-2">
            <div className="font-serif font-bold text-gold-400 uppercase tracking-wider mb-3">
              Branches & Contact
            </div>
            <ul className="space-y-2 text-ivory-100/70">
              <li><Link to="/branches" className="hover:text-gold-300 transition">Gachibowli, Hyderabad</Link></li>
              <li><Link to="/branches" className="hover:text-gold-300 transition">Marathahalli, Bengaluru</Link></li>
              <li><Link to="/branches" className="hover:text-gold-300 transition">Chilakaluripet, AP</Link></li>
              <li><Link to="/about" className="hover:text-gold-300 transition">About Founder & Team</Link></li>
              <li><Link to="/contact" className="hover:text-gold-300 transition">Direct Contact Info</Link></li>
            </ul>
          </div>

        </div>

        {/* Client Editable Data Disclaimer Banner */}
        <div className="p-4 rounded-xl bg-obsidian-900 border border-gold-500/10 text-center text-[11px] text-ivory-100/50 mb-8">
          <p>
            * <strong className="text-gold-400">Client Editable Data Notice:</strong> Prices, branch street addresses, statistical totals, food menus, and guest capacities shown on this website represent editable sample parameters. All finalized contract terms are configured upon direct consultation with Founder Arjun Palaparthi (+91 7780306792).
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-gold-500/10 flex flex-col md:flex-row items-center justify-between text-xs text-ivory-100/50 gap-4">
          <div>
            © {new Date().getFullYear()} <strong className="text-gold-400 font-semibold">S EVENTS</strong>. Developed by <span className="text-gold-300 font-semibold">Venkata naga sai</span>, Maintained by <span className="text-gold-400 font-semibold">codenextX</span>. All Rights Reserved.
          </div>
        </div>

      </div>
    </footer>
  );
};
