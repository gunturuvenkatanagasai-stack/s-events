import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Building2, Utensils, Palette, Calculator, Check, ArrowRight, Star, Heart } from 'lucide-react';
import { Hero } from '../components/home/Hero';
import { StatCounter } from '../components/home/StatCounter';
import { FounderSpotlight } from '../components/home/FounderSpotlight';
import { SectionHeading } from '../components/ui/SectionHeading';
import { DecorationStudio } from '../components/decoration/DecorationStudio';
import { CateringMenuBuilder } from '../components/catering/CateringMenuBuilder';
import { BeforeAfterSlider } from '../components/decoration/BeforeAfterSlider';
import { SmartEventFinderModal } from '../components/modals/SmartEventFinderModal';
import { venuesData } from '../data/venues';
import { packagesData } from '../data/packages';
import { testimonialsData } from '../data/testimonials';
import { branchesData } from '../data/branches';
import { galleryData } from '../data/gallery';
import { useWishlistContext } from '../context/WishlistContext';

export const Home: React.FC = () => {
  const [isSmartFinderOpen, setIsSmartFinderOpen] = useState(false);
  const { addToWishlist, isInWishlist } = useWishlistContext();

  return (
    <div className="bg-obsidian-950 text-ivory-100 font-sans">
      
      {/* Hero Experience */}
      <Hero onOpenSmartFinder={() => setIsSmartFinderOpen(true)} />

      {/* Animated Counter Stats */}
      <StatCounter />

      {/* Founder Spotlight */}
      <FounderSpotlight />

      {/* Featured Venues Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 md:px-6">
        <SectionHeading
          badge="ROYAL PALACES & CONVENTION HALLS"
          title="Featured Venues Across 3 Branches"
          subtitle="Explore our flagship pillarless ballrooms, open botanical gardens, and Telugu traditional mandapams."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {venuesData.slice(0, 3).map((venue) => {
            const isWishlisted = isInWishlist(venue.id);
            return (
              <div 
                key={venue.id}
                className="rounded-3xl overflow-hidden bg-obsidian-900 border border-gold-500/20 hover:border-gold-500/50 transition duration-500 group shadow-luxury flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-64 overflow-hidden">
                    <img 
                      src={venue.heroImage} 
                      alt={venue.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-transparent to-transparent opacity-80" />
                    
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-obsidian-900/90 text-gold-400 text-xs font-bold border border-gold-500/30 uppercase tracking-wider backdrop-blur-md">
                      {venue.branchName}
                    </span>

                    <button
                      onClick={() => addToWishlist({
                        id: venue.id,
                        type: 'venue',
                        title: venue.name,
                        subtitle: venue.branchName,
                        image: venue.heroImage,
                        price: venue.pricing.startingPrice
                      })}
                      className={`absolute top-4 right-4 p-2 rounded-full backdrop-blur-md border transition ${
                        isWishlisted ? 'bg-gold-500 text-obsidian-900 border-gold-400' : 'bg-obsidian-900/70 border-gold-500/30 text-gold-400 hover:bg-gold-500/20'
                      }`}
                    >
                      <Heart className="w-4 h-4 fill-current" />
                    </button>
                  </div>

                  <div className="p-6">
                    <h3 className="font-serif text-xl font-bold text-ivory-100 group-hover:text-gold-300 transition mb-2">
                      {venue.name}
                    </h3>
                    <p className="text-xs text-ivory-100/70 mb-4 line-clamp-2">
                      {venue.description}
                    </p>
                    <div className="flex flex-wrap gap-2 text-[10px] text-gold-400/90 font-mono mb-4">
                      <span className="px-2 py-0.5 rounded bg-gold-500/10 border border-gold-500/20">{venue.type}</span>
                      <span className="px-2 py-0.5 rounded bg-gold-500/10 border border-gold-500/20">Up to {venue.capacity.max} Guests</span>
                      <span className="px-2 py-0.5 rounded bg-gold-500/10 border border-gold-500/20">{venue.specifications.acType}</span>
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 border-t border-gold-500/10 flex items-center justify-between">
                  <div>
                    <div className="text-[10px] text-ivory-100/50 uppercase">Starting Rental</div>
                    <div className="font-mono text-sm font-bold text-gold-400">₹{venue.pricing.startingPrice.toLocaleString()}</div>
                  </div>
                  <Link
                    to={`/venues?id=${venue.id}`}
                    className="px-4 py-2 rounded-xl bg-gold-500/10 border border-gold-500/30 text-gold-400 font-semibold text-xs hover:bg-gold-500 hover:text-obsidian-900 transition flex items-center gap-1"
                  >
                    <span>View Venue</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/venues"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full border border-gold-500/40 text-gold-400 font-semibold text-xs uppercase tracking-widest hover:bg-gold-500/10 transition"
          >
            <span>Explore All Venues & 360° Tours</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Interactive Decoration Studio */}
      <section className="py-12 max-w-7xl mx-auto px-4 md:px-6">
        <DecorationStudio />
      </section>

      {/* Before / After Decoration Transformation */}
      <section className="py-12 max-w-7xl mx-auto px-4 md:px-6">
        <BeforeAfterSlider />
      </section>

      {/* Interactive Catering Module */}
      <section className="py-12 max-w-7xl mx-auto px-4 md:px-6">
        <CateringMenuBuilder />
      </section>

      {/* Featured Gallery Section - Moments We Create */}
      <section className="py-20 max-w-7xl mx-auto px-4 md:px-6">
        <SectionHeading
          badge="VISUAL PORTFOLIO"
          title="Moments We Create"
          subtitle="A glimpse into authentic Telugu wedding rituals, royal mandap decor, and lavish event dining."
        />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {galleryData.slice(0, 8).map((item) => (
            <Link
              key={item.id}
              to="/gallery"
              className="relative rounded-2xl overflow-hidden group border border-gold-500/20 shadow-luxury h-64 bg-obsidian-900 block"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-obsidian-950/20 to-transparent opacity-90 group-hover:opacity-75 transition-opacity" />
              <div className="absolute bottom-3 left-3 right-3 text-left">
                <span className="text-[9px] px-2 py-0.5 rounded bg-gold-500 text-obsidian-950 font-bold uppercase tracking-wider">
                  {item.category}
                </span>
                <h4 className="font-serif font-bold text-xs text-ivory-100 mt-1 line-clamp-1 group-hover:text-gold-300 transition">
                  {item.title}
                </h4>
                <span className="text-[10px] text-gold-400 font-mono block mt-0.5">{item.location}</span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-gold-600 to-gold-400 text-obsidian-950 font-bold text-xs uppercase tracking-widest hover:from-gold-500 hover:to-gold-300 transition shadow-gold-glow"
          >
            <span>View Complete Gallery (23 Categories)</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Curated Packages Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 md:px-6">
        <SectionHeading
          badge="PACKAGE SELECTION"
          title="Curated Event & Wedding Packages"
          subtitle="Comprehensive transparent pricing packages customized for gatherings from 300 to 2,500 guests."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {packagesData.slice(0, 3).map((pkg) => (
            <div 
              key={pkg.id}
              className={`p-8 rounded-3xl bg-obsidian-900 border transition-all duration-300 flex flex-col justify-between relative ${
                pkg.featured ? 'border-gold-500 shadow-gold-glow scale-105 z-10' : 'border-gold-500/20'
              }`}
            >
              {pkg.badge && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-gold-500 text-obsidian-900 text-[10px] font-bold uppercase tracking-wider shadow-gold-glow">
                  {pkg.badge}
                </span>
              )}

              <div>
                <h3 className="font-serif text-2xl font-bold text-ivory-100 mb-1">{pkg.name}</h3>
                <p className="text-xs text-ivory-100/70 mb-6">{pkg.tagline}</p>
                <div className="font-mono text-3xl font-bold text-gold-400 mb-6">
                  Starting ₹{pkg.startingPrice.toLocaleString()}
                </div>

                <div className="space-y-3 text-xs text-ivory-100/80 mb-8 border-t border-gold-500/10 pt-6">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-gold-400 shrink-0" />
                    <span>{pkg.inclusions.guestCapacity}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-gold-400 shrink-0" />
                    <span>{pkg.inclusions.venue}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-gold-400 shrink-0" />
                    <span>{pkg.inclusions.catering}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-gold-400 shrink-0" />
                    <span>{pkg.inclusions.decoration}</span>
                  </div>
                </div>
              </div>

              <Link
                to="/book"
                className={`w-full py-3.5 rounded-xl font-bold text-xs uppercase text-center tracking-wider transition ${
                  pkg.featured ? 'bg-gradient-to-r from-gold-600 to-gold-400 text-obsidian-900 shadow-gold-glow' : 'border border-gold-500/30 text-gold-400 hover:bg-gold-500/10'
                }`}
              >
                Select {pkg.name}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section className="py-20 bg-obsidian-900 border-y border-gold-500/20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <SectionHeading
            badge="VERIFIED FEEDBACK"
            title="Stories from Delighted Families"
            subtitle="Read verified reviews from families across Hyderabad, Bengaluru, and Andhra Pradesh."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonialsData.map((t) => (
              <div key={t.id} className="p-6 rounded-2xl bg-obsidian-950 border border-gold-500/20 space-y-4">
                <div className="flex items-center gap-1 text-gold-400">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="font-serif italic text-sm text-ivory-100/90">"{t.reviewText}"</p>
                <div className="pt-4 border-t border-gold-500/10 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-bold text-ivory-100">{t.clientName}</div>
                    <div className="text-[10px] text-gold-400">{t.eventType}</div>
                  </div>
                  <span className="text-[10px] text-ivory-100/50">{t.branch}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Smart Event Finder Modal */}
      <SmartEventFinderModal
        isOpen={isSmartFinderOpen}
        onClose={() => setIsSmartFinderOpen(false)}
      />

    </div>
  );
};
