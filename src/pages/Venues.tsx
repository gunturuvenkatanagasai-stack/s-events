import React, { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Building2, Eye, Layers, Filter, Heart, ArrowRight } from 'lucide-react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { venuesData } from '../data/venues';
import { Virtual360TourModal } from '../components/venues/Virtual360TourModal';
import { InteractiveFloorPlan } from '../components/venues/InteractiveFloorPlan';
import { useWishlistContext } from '../context/WishlistContext';

export const Venues: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialBranch = searchParams.get('branch') || 'all';

  const [selectedBranch, setSelectedBranch] = useState(initialBranch);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedVenueFor360, setSelectedVenueFor360] = useState<typeof venuesData[0] | null>(null);

  const { addToWishlist, isInWishlist } = useWishlistContext();

  const filteredVenues = venuesData.filter(v => {
    const matchBranch = selectedBranch === 'all' || v.branchId === selectedBranch;
    const matchCat = selectedCategory === 'all' || v.category === selectedCategory;
    return matchBranch && matchCat;
  });

  const selectedVenueForFloorPlan = filteredVenues[0] || venuesData[0];

  return (
    <div className="py-16 bg-obsidian-950 text-ivory-100 font-sans">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        
        <SectionHeading
          badge="ROYAL HALLS & PALACES"
          title="Venues Catalog across 3 Branches"
          subtitle="Discover our pillarless Nizam Ballroom in Gachibowli, Imperial Convention in Marathahalli, and Sri Venkateswara Mandapam in AP."
        />

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10 pb-6 border-b border-gold-500/20 text-xs">
          
          <div className="flex flex-wrap gap-2">
            <span className="font-bold text-gold-400 self-center mr-2">Branch:</span>
            {[
              { id: 'all', label: 'All Branches' },
              { id: 'hyderabad-gachibowli', label: 'Gachibowli (Hyd)' },
              { id: 'bengaluru-marathahalli', label: 'Marathahalli (Blr)' },
              { id: 'ap-chilakaluripet', label: 'Chilakaluripet (AP)' },
            ].map(b => (
              <button
                key={b.id}
                onClick={() => setSelectedBranch(b.id)}
                className={`px-3.5 py-1.5 rounded-xl border font-semibold transition ${
                  selectedBranch === b.id ? 'border-gold-500 bg-gold-500/20 text-gold-300' : 'border-gold-500/10 bg-obsidian-800 text-ivory-100/70'
                }`}
              >
                {b.label}
              </button>
            ))}
          </div>

        </div>

        {/* Venues Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredVenues.map(venue => {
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
                    <p className="text-xs text-ivory-100/70 mb-4">
                      {venue.description}
                    </p>
                    <div className="flex flex-wrap gap-2 text-[10px] text-gold-400/90 font-mono mb-4">
                      <span className="px-2 py-0.5 rounded bg-gold-500/10 border border-gold-500/20">{venue.type}</span>
                      <span className="px-2 py-0.5 rounded bg-gold-500/10 border border-gold-500/20">{venue.capacity.max} Guests</span>
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 border-t border-gold-500/10 flex items-center gap-2">
                  <button
                    onClick={() => setSelectedVenueFor360(venue)}
                    className="flex-1 py-2.5 rounded-xl bg-obsidian-800 border border-gold-500/30 text-gold-400 font-bold text-xs hover:bg-gold-500/10 transition flex items-center justify-center gap-1.5"
                  >
                    <Eye className="w-4 h-4" />
                    <span>360° Walkthrough</span>
                  </button>
                  <Link
                    to="/book"
                    className="px-4 py-2.5 rounded-xl bg-gold-500 text-obsidian-900 font-bold text-xs uppercase hover:bg-gold-400 transition"
                  >
                    Book
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* 2D Interactive Layout Diagram for Selected Venue */}
        {selectedVenueForFloorPlan && (
          <InteractiveFloorPlan venue={selectedVenueForFloorPlan} />
        )}

        {/* 360 Tour Modal */}
        <Virtual360TourModal
          venue={selectedVenueFor360}
          isOpen={!!selectedVenueFor360}
          onClose={() => setSelectedVenueFor360(null)}
        />

      </div>
    </div>
  );
};
