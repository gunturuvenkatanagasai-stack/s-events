import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Phone, 
  Search, 
  Globe, 
  Palette, 
  Heart, 
  Menu, 
  X, 
  Sparkles, 
  ChevronDown,
  Building2,
  Calculator,
  Calendar,
  Layers
} from 'lucide-react';
import { navLinks } from '../../data/navigation';
import { siteConfig } from '../../data/site';
import { useWishlistContext } from '../../context/WishlistContext';
import { useThemeContext } from '../../context/ThemeContext';
import { useLanguageContext } from '../../context/LanguageContext';
import { Language, ThemeMode } from '../../types';

interface NavbarProps {
  onOpenSearch: () => void;
  onOpenSmartFinder: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenSearch, onOpenSmartFinder }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isThemeOpen, setIsThemeOpen] = useState(false);

  const { wishlist } = useWishlistContext();
  const { theme, setTheme } = useThemeContext();
  const { language, setLanguage } = useLanguageContext();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setActiveMegaMenu(null);
    setIsLangOpen(false);
    setIsThemeOpen(false);
  }, [location.pathname]);

  return (
    <>
      {/* Top Luxury Contact Bar */}
      <div className="hidden lg:block bg-obsidian-900/90 border-b border-gold-500/10 text-xs py-2 px-6 text-ivory-100/70 font-sans backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <a href={`tel:${siteConfig.contact.phone}`} className="flex items-center gap-2 hover:text-gold-400 transition">
              <Phone className="w-3.5 h-3.5 text-gold-500" />
              <span>Direct: +91 {siteConfig.contact.phone}</span>
            </a>
            <span className="text-gold-500/30">|</span>
            <span className="text-ivory-100/60">Gachibowli (Hyd) • Marathahalli (Blr) • Chilakaluripet (AP)</span>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={onOpenSmartFinder}
              className="flex items-center gap-1.5 text-gold-400 font-medium hover:text-gold-300 transition"
            >
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              <span>Smart Event Finder</span>
            </button>
            <span className="text-gold-500/30">|</span>

            {/* Language Switcher */}
            <div className="relative">
              <button 
                onClick={() => { setIsLangOpen(!isLangOpen); setIsThemeOpen(false); }}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-gold-500/20 bg-obsidian-800/80 hover:border-gold-500/50 hover:text-gold-400 transition text-xs font-semibold text-gold-400 shadow-sm"
              >
                <Globe className="w-3.5 h-3.5 text-gold-500" />
                <span className="uppercase">{language}</span>
                <ChevronDown className={`w-3 h-3 transition-transform ${isLangOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {isLangOpen && (
                <div className="absolute right-0 top-full mt-1.5 w-32 bg-obsidian-900 border-2 border-gold-500/40 rounded-xl shadow-gold-glow z-50 p-1.5 animate-fadeIn">
                  {(['en', 'te', 'hi'] as Language[]).map((lang) => (
                    <button
                      key={lang}
                      onClick={() => { setLanguage(lang); setIsLangOpen(false); }}
                      className={`w-full text-left px-3 py-2 text-xs rounded-lg transition flex items-center justify-between ${
                        language === lang ? 'text-gold-400 font-bold bg-gold-500/20 border border-gold-500/30' : 'text-ivory-100/80 hover:bg-gold-500/10 hover:text-gold-300'
                      }`}
                    >
                      <span>{lang === 'en' ? 'English' : lang === 'te' ? 'తెలుగు' : 'हिंदी'}</span>
                      {language === lang && <span className="text-[10px] text-gold-400">✓</span>}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Theme Selector */}
            <div className="relative">
              <button 
                onClick={() => { setIsThemeOpen(!isThemeOpen); setIsLangOpen(false); }}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-gold-500/20 bg-obsidian-800/80 hover:border-gold-500/50 hover:text-gold-400 transition text-xs font-semibold text-gold-400 shadow-sm"
              >
                <Palette className="w-3.5 h-3.5 text-gold-500" />
                <span className="capitalize">{theme}</span>
                <ChevronDown className={`w-3 h-3 transition-transform ${isThemeOpen ? 'rotate-180' : ''}`} />
              </button>

              {isThemeOpen && (
                <div className="absolute right-0 top-full mt-1.5 w-36 bg-obsidian-900 border-2 border-gold-500/40 rounded-xl shadow-gold-glow z-50 p-1.5 animate-fadeIn">
                  {(['dark', 'gold', 'light', 'velvet'] as ThemeMode[]).map((mode) => (
                    <button
                      key={mode}
                      onClick={() => { setTheme(mode); setIsThemeOpen(false); }}
                      className={`w-full text-left px-3 py-2 text-xs rounded-lg transition flex items-center justify-between ${
                        theme === mode ? 'text-gold-400 font-bold bg-gold-500/20 border border-gold-500/30' : 'text-ivory-100/80 hover:bg-gold-500/10 hover:text-gold-300'
                      }`}
                    >
                      <span className="capitalize">{mode} Mode</span>
                      {theme === mode && <span className="text-[10px] text-gold-400">✓</span>}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <header className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled 
          ? 'bg-obsidian-900/95 backdrop-blur-md shadow-luxury py-3 border-b border-gold-500/20' 
          : 'bg-gradient-to-b from-obsidian-900/90 to-transparent py-5'
      }`}>
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full border border-gold-500/50 bg-obsidian-800 flex items-center justify-center shadow-gold-glow group-hover:scale-105 transition">
              <span className="font-serif text-2xl font-bold bg-gradient-to-r from-gold-300 via-gold-500 to-gold-600 bg-clip-text text-transparent">
                S
              </span>
            </div>
            <div>
              <span className="font-serif text-xl md:text-2xl font-bold tracking-[0.2em] text-ivory-100 block group-hover:text-gold-300 transition">
                S EVENTS
              </span>
              <span className="font-sans text-[9px] tracking-[0.3em] text-gold-400/80 uppercase block">
                Luxury Event Platform
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden xl:flex items-center gap-6">
            {navLinks.map((link) => (
              <div 
                key={link.href}
                className="relative"
                onMouseEnter={() => {
                  if (['/venues', '/services', '/calculators'].includes(link.href)) {
                    setActiveMegaMenu(link.href);
                  }
                }}
                onMouseLeave={() => setActiveMegaMenu(null)}
              >
                <Link
                  to={link.href}
                  className={`text-xs tracking-wider uppercase font-medium transition py-2 flex items-center gap-1 ${
                    location.pathname === link.href ? 'text-gold-400 border-b border-gold-400' : 'text-ivory-100/80 hover:text-gold-300'
                  }`}
                >
                  {link.label}
                  {link.badge && (
                    <span className="px-1.5 py-0.5 rounded-full text-[9px] bg-gold-500/20 text-gold-400 font-bold border border-gold-500/30">
                      {link.badge}
                    </span>
                  )}
                </Link>

                {/* Mega Menu Dropdowns */}
                {activeMegaMenu === '/venues' && link.href === '/venues' && (
                  <div className="absolute top-full left-0 w-80 bg-obsidian-900/95 border border-gold-500/30 rounded-xl p-4 shadow-luxury backdrop-blur-xl animate-fadeIn">
                    <div className="text-xs font-serif font-bold text-gold-400 mb-2 tracking-widest uppercase border-b border-gold-500/20 pb-1">
                      Our Venues by Branch
                    </div>
                    <div className="space-y-2">
                      <Link to="/venues?branch=hyderabad-gachibowli" className="flex items-center gap-3 p-2 rounded hover:bg-gold-500/10 transition">
                        <Building2 className="w-4 h-4 text-gold-400" />
                        <div>
                          <div className="text-xs font-semibold text-ivory-100">Gachibowli Palace</div>
                          <div className="text-[10px] text-ivory-100/60">Hyderabad (Up to 2,500 Guests)</div>
                        </div>
                      </Link>
                      <Link to="/venues?branch=bengaluru-marathahalli" className="flex items-center gap-3 p-2 rounded hover:bg-gold-500/10 transition">
                        <Building2 className="w-4 h-4 text-gold-400" />
                        <div>
                          <div className="text-xs font-semibold text-ivory-100">Imperial Convention</div>
                          <div className="text-[10px] text-ivory-100/60">Bengaluru (Up to 1,800 Guests)</div>
                        </div>
                      </Link>
                      <Link to="/venues?branch=ap-chilakaluripet" className="flex items-center gap-3 p-2 rounded hover:bg-gold-500/10 transition">
                        <Building2 className="w-4 h-4 text-gold-400" />
                        <div>
                          <div className="text-xs font-semibold text-ivory-100">Sri Venkateswara Mandapam</div>
                          <div className="text-[10px] text-ivory-100/60">Andhra Pradesh (Up to 3,000 Guests)</div>
                        </div>
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Right Action Icons & Book CTA */}
          <div className="flex items-center gap-3">
            {/* Search Trigger */}
            <button 
              onClick={onOpenSearch}
              className="p-2 rounded-full border border-gold-500/20 hover:border-gold-400 bg-obsidian-800/80 text-ivory-100 hover:text-gold-400 transition"
              title="Search Website"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Wishlist Link */}
            <Link
              to="/dashboard"
              className="relative p-2 rounded-full border border-gold-500/20 hover:border-gold-400 bg-obsidian-800/80 text-ivory-100 hover:text-gold-400 transition"
              title="My Wishlist"
            >
              <Heart className="w-4 h-4 text-gold-400" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-gold-500 text-obsidian-900 text-[10px] font-bold flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Book Event CTA Button */}
            <Link
              to="/book"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-gold-600 via-gold-500 to-gold-400 text-obsidian-900 font-semibold text-xs tracking-wider uppercase shadow-gold-glow hover:brightness-110 transition transform active:scale-95"
            >
              <Sparkles className="w-4 h-4" />
              <span>Book Event</span>
            </Link>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="xl:hidden p-2 rounded-lg border border-gold-500/30 bg-obsidian-800 text-gold-400"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-obsidian-900/98 backdrop-blur-xl xl:hidden flex flex-col p-6 overflow-y-auto animate-fadeIn">
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-gold-500/20">
            <div className="font-serif text-xl font-bold tracking-widest text-gold-400">
              S EVENTS MENU
            </div>
            <button 
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-2 text-gold-400 border border-gold-500/20 rounded-full"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-6">
            <button 
              onClick={() => { setIsMobileMenuOpen(false); onOpenSmartFinder(); }}
              className="flex items-center justify-center gap-2 p-3 rounded-lg bg-gold-500/10 border border-gold-500/30 text-gold-400 font-semibold text-xs"
            >
              <Sparkles className="w-4 h-4" />
              <span>Smart Finder</span>
            </button>
            <button 
              onClick={() => { setIsMobileMenuOpen(false); onOpenSearch(); }}
              className="flex items-center justify-center gap-2 p-3 rounded-lg bg-obsidian-800 border border-gold-500/20 text-ivory-100 font-semibold text-xs"
            >
              <Search className="w-4 h-4" />
              <span>Search Site</span>
            </button>
          </div>

          <div className="flex-1 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`flex items-center justify-between p-3 rounded-lg border ${
                  location.pathname === link.href 
                    ? 'border-gold-500 bg-gold-500/10 text-gold-400 font-bold' 
                    : 'border-gold-500/10 bg-obsidian-800/50 text-ivory-100 hover:text-gold-300'
                }`}
              >
                <span className="text-sm uppercase tracking-wider font-medium">{link.label}</span>
                {link.badge && (
                  <span className="text-[10px] px-2 py-0.5 rounded bg-gold-500/20 text-gold-400 border border-gold-500/30 font-semibold">
                    {link.badge}
                  </span>
                )}
              </Link>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-gold-500/20 text-center space-y-4">
            <Link
              to="/book"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-gold-600 via-gold-500 to-gold-400 text-obsidian-900 font-bold text-sm uppercase tracking-wider block shadow-gold-glow"
            >
              Book Your Event Now
            </Link>
            <div className="text-xs text-ivory-100/60">
              Direct Contact: <a href={`tel:${siteConfig.contact.phone}`} className="text-gold-400 font-semibold">+91 {siteConfig.contact.phone}</a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
