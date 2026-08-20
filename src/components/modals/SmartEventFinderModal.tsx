import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, X, Check, ArrowRight, Building2, Utensils, Palette, Camera } from 'lucide-react';
import { branchesData } from '../../data/branches';
import { venuesData } from '../../data/venues';
import { packagesData } from '../../data/packages';
import { decorationThemesData } from '../../data/decorations';

interface SmartEventFinderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SmartEventFinderModal: React.FC<SmartEventFinderModalProps> = ({ isOpen, onClose }) => {
  const navigate = useNavigate();

  const [eventType, setEventType] = useState('Wedding');
  const [guestCount, setGuestCount] = useState(600);
  const [budget, setBudget] = useState(800000);
  const [branchId, setBranchId] = useState('hyderabad-gachibowli');
  const [foodPref, setFoodPref] = useState('Non-Veg');
  const [decorStyle, setDecorStyle] = useState('Royal');
  const [hasResult, setHasResult] = useState(false);

  if (!isOpen) return null;

  // Frontend Recommendation Rule Logic
  const selectedBranch = branchesData.find(b => b.id === branchId) || branchesData[0];
  const recommendedVenue = venuesData.find(v => v.branchId === branchId) || venuesData[0];
  
  const recommendedPackage = budget >= 1500000 
    ? packagesData[3] || packagesData[2] 
    : budget >= 800000 
    ? packagesData[2] || packagesData[1] 
    : packagesData[1] || packagesData[0];

  const recommendedTheme = decorationThemesData.find(d => d.style === decorStyle) || decorationThemesData[0];

  const handleGenerate = () => {
    setHasResult(true);
  };

  const handleProceedToBooking = () => {
    onClose();
    navigate('/book');
  };

  return (
    <div className="fixed inset-0 z-50 bg-obsidian-950/90 backdrop-blur-xl flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
      <div className="w-full max-w-3xl bg-obsidian-900 border border-gold-500/30 rounded-3xl shadow-luxury overflow-hidden my-8">
        
        {/* Modal Header */}
        <div className="p-6 bg-gradient-to-r from-obsidian-900 via-obsidian-800 to-obsidian-900 border-b border-gold-500/20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400 shadow-gold-glow">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-bold text-ivory-100">SMART EVENT FINDER</h3>
              <p className="text-xs text-gold-400/80">Frontend Rule-Based AI Recommendation Engine</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-full text-ivory-100/50 hover:text-ivory-100">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 max-h-[70vh] overflow-y-auto font-sans text-xs">
          
          {!hasResult ? (
            <div className="space-y-6">
              
              {/* Event Type & Branch */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-ivory-100/70 font-semibold mb-2">Event Category</label>
                  <select 
                    value={eventType} 
                    onChange={(e) => setEventType(e.target.value)}
                    className="w-full bg-obsidian-800 border border-gold-500/20 rounded-xl p-3 text-ivory-100 text-xs outline-none focus:border-gold-400"
                  >
                    <option value="Wedding">Royal Luxury Wedding</option>
                    <option value="Reception">Grand Reception</option>
                    <option value="Birthday">Birthday & Milestone Party</option>
                    <option value="Corporate">Corporate Gala Summit</option>
                    <option value="Sangeet">Sangeet & Haldi Celebration</option>
                  </select>
                </div>

                <div>
                  <label className="block text-ivory-100/70 font-semibold mb-2">Preferred Branch</label>
                  <select 
                    value={branchId} 
                    onChange={(e) => setBranchId(e.target.value)}
                    className="w-full bg-obsidian-800 border border-gold-500/20 rounded-xl p-3 text-ivory-100 text-xs outline-none focus:border-gold-400"
                  >
                    {branchesData.map(b => (
                      <option key={b.id} value={b.id}>{b.name} ({b.city})</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Guest Count & Budget Slider */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <div className="flex justify-between font-semibold mb-2">
                    <span className="text-ivory-100/70">Estimated Guest Count:</span>
                    <span className="text-gold-400 font-bold">{guestCount} Guests</span>
                  </div>
                  <input 
                    type="range" 
                    min="100" 
                    max="3000" 
                    step="50"
                    value={guestCount}
                    onChange={(e) => setGuestCount(Number(e.target.value))}
                    className="w-full accent-gold-500 bg-obsidian-800 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between font-semibold mb-2">
                    <span className="text-ivory-100/70">Estimated Budget Range:</span>
                    <span className="text-gold-400 font-bold">₹{budget.toLocaleString('en-IN')}</span>
                  </div>
                  <input 
                    type="range" 
                    min="200000" 
                    max="3000000" 
                    step="50000"
                    value={budget}
                    onChange={(e) => setBudget(Number(e.target.value))}
                    className="w-full accent-gold-500 bg-obsidian-800 cursor-pointer"
                  />
                </div>
              </div>

              {/* Preferences */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-ivory-100/70 font-semibold mb-2">Food Preference</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['Veg', 'Non-Veg', 'Both'].map(f => (
                      <button
                        key={f}
                        type="button"
                        onClick={() => setFoodPref(f)}
                        className={`p-2.5 rounded-xl border text-center font-semibold transition ${
                          foodPref === f ? 'border-gold-500 bg-gold-500/10 text-gold-400' : 'border-gold-500/10 bg-obsidian-800 text-ivory-100/70'
                        }`}
                      >
                        {f}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-ivory-100/70 font-semibold mb-2">Decoration Ambiance</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['Royal', 'Floral', 'Temple'].map(d => (
                      <button
                        key={d}
                        type="button"
                        onClick={() => setDecorStyle(d)}
                        className={`p-2.5 rounded-xl border text-center font-semibold transition ${
                          decorStyle === d ? 'border-gold-500 bg-gold-500/10 text-gold-400' : 'border-gold-500/10 bg-obsidian-800 text-ivory-100/70'
                        }`}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <button
                onClick={handleGenerate}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-gold-600 via-gold-500 to-gold-400 text-obsidian-900 font-bold text-sm uppercase tracking-wider shadow-gold-glow hover:brightness-110 transition flex items-center justify-center gap-2 mt-4"
              >
                <Sparkles className="w-4 h-4" />
                <span>Generate Recommendations</span>
              </button>

            </div>
          ) : (
            
            /* Recommendation Results Display */
            <div className="space-y-6 animate-fadeIn">
              
              <div className="p-4 rounded-2xl bg-gold-500/10 border border-gold-500/30 text-center">
                <div className="text-[10px] font-bold tracking-widest text-gold-400 uppercase">
                  RECOMMENDED CONFIGURATION FOR {guestCount} GUESTS
                </div>
                <div className="font-serif text-2xl font-bold text-ivory-100 mt-1">
                  Estimated Total: ₹{budget.toLocaleString('en-IN')}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Venue */}
                <div className="p-4 rounded-xl bg-obsidian-800/80 border border-gold-500/20">
                  <div className="flex items-center gap-2 text-gold-400 font-bold mb-2">
                    <Building2 className="w-4 h-4" />
                    <span>Recommended Venue</span>
                  </div>
                  <div className="font-serif font-bold text-ivory-100 text-sm mb-1">{recommendedVenue.name}</div>
                  <p className="text-[11px] text-ivory-100/60">{selectedBranch.name} • {recommendedVenue.type} Hall</p>
                </div>

                {/* Package */}
                <div className="p-4 rounded-xl bg-obsidian-800/80 border border-gold-500/20">
                  <div className="flex items-center gap-2 text-gold-400 font-bold mb-2">
                    <Sparkles className="w-4 h-4" />
                    <span>Recommended Package</span>
                  </div>
                  <div className="font-serif font-bold text-ivory-100 text-sm mb-1">{recommendedPackage.name}</div>
                  <p className="text-[11px] text-ivory-100/60">{recommendedPackage.tagline}</p>
                </div>

                {/* Decor */}
                <div className="p-4 rounded-xl bg-obsidian-800/80 border border-gold-500/20">
                  <div className="flex items-center gap-2 text-gold-400 font-bold mb-2">
                    <Palette className="w-4 h-4" />
                    <span>Recommended Decor</span>
                  </div>
                  <div className="font-serif font-bold text-ivory-100 text-sm mb-1">{recommendedTheme.name}</div>
                  <p className="text-[11px] text-ivory-100/60">{recommendedTheme.description}</p>
                </div>

                {/* Catering */}
                <div className="p-4 rounded-xl bg-obsidian-800/80 border border-gold-500/20">
                  <div className="flex items-center gap-2 text-gold-400 font-bold mb-2">
                    <Utensils className="w-4 h-4" />
                    <span>Catering Plan</span>
                  </div>
                  <div className="font-serif font-bold text-ivory-100 text-sm mb-1">{foodPref} Gourmet Banquet</div>
                  <p className="text-[11px] text-ivory-100/60">Live Dum Biryani & Counter Setup included</p>
                </div>

              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-gold-500/20">
                <button
                  onClick={() => setHasResult(false)}
                  className="px-5 py-3 rounded-xl border border-gold-500/30 text-ivory-100 font-semibold"
                >
                  Modify Criteria
                </button>
                <button
                  onClick={handleProceedToBooking}
                  className="flex-1 py-3 rounded-xl bg-gradient-to-r from-gold-600 via-gold-500 to-gold-400 text-obsidian-900 font-bold text-xs uppercase tracking-wider shadow-gold-glow flex items-center justify-center gap-2"
                >
                  <span>Proceed to Book This Plan</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
};
