import React, { useState, useEffect } from 'react';
import { Utensils, Plus, Check, Trash2, Calculator, Sparkles, Scale, Info, X, Tag } from 'lucide-react';
import { cateringCategories, foodQuantityEstimates } from '../../data/catering';
import { SectionHeading } from '../ui/SectionHeading';

export interface CustomCateringItem {
  id: string;
  name: string;
  category: string;
  isVeg: boolean;
  popular?: boolean;
  description?: string;
  isCustom: boolean;
}

const CATEGORY_OPTIONS = [
  'Rice & Biryani',
  'Curries & Gravies',
  'Starters',
  'Breads',
  'Live Counter',
  'Traditional Sweets',
  'Beverages',
  'Custom Specialty'
];

export const CateringMenuBuilder: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [guestCount, setGuestCount] = useState<number>(500);
  const [selectedItemIds, setSelectedItemIds] = useState<string[]>(['s1', 's2', 's3', 'nv1', 'nv3', 'd1', 'd2']);

  // Custom items created by customer
  const [customItems, setCustomItems] = useState<CustomCateringItem[]>(() => {
    try {
      const saved = localStorage.getItem('sevents_custom_catering_items');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Modal State for adding custom item
  const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);
  const [customName, setCustomName] = useState<string>('');
  const [customCategory, setCustomCategory] = useState<string>('Rice & Biryani');
  const [customIsVeg, setCustomIsVeg] = useState<boolean>(true);
  const [customDescription, setCustomDescription] = useState<string>('');

  useEffect(() => {
    try {
      localStorage.setItem('sevents_custom_catering_items', JSON.stringify(customItems));
    } catch (e) {
      console.error('Failed to persist custom items:', e);
    }
  }, [customItems]);

  const defaultItems = cateringCategories.flatMap(c => c.items);
  const allItems = [...defaultItems, ...customItems];

  const toggleItem = (id: string) => {
    setSelectedItemIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleAddCustomItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customName.trim()) return;

    const newItem: CustomCateringItem = {
      id: `custom_${Date.now()}`,
      name: customName.trim(),
      category: customCategory,
      isVeg: customIsVeg,
      popular: true,
      description: customDescription.trim() || 'Custom dish requested by customer',
      isCustom: true,
    };

    setCustomItems(prev => [...prev, newItem]);
    setSelectedItemIds(prev => [...prev, newItem.id]);

    // Reset form and close modal
    setCustomName('');
    setCustomDescription('');
    setIsAddModalOpen(false);
  };

  const handleDeleteCustomItem = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setCustomItems(prev => prev.filter(item => item.id !== id));
    setSelectedItemIds(prev => prev.filter(i => i !== id));
  };

  const selectedItems = allItems.filter(item => selectedItemIds.includes(item.id));

  // Per plate calculation guideline (Sample editable metric)
  const baseRatePerPlate = 750;
  const estimatedTotalCatering = guestCount * baseRatePerPlate;

  // Guest Quantity Estimator Math
  const estimatedBiryaniKg = Math.round((guestCount / 100) * foodQuantityEstimates.biryaniRiceKgPer100Guests);
  const estimatedChickenKg = Math.round((guestCount / 100) * foodQuantityEstimates.chickenKgPer100Guests);
  const estimatedMuttonKg = Math.round((guestCount / 100) * foodQuantityEstimates.muttonKgPer100Guests);
  const estimatedSweetsKg = Math.round((guestCount / 100) * foodQuantityEstimates.sweetsKgPer100Guests);
  const estimatedWaterBottles = guestCount * foodQuantityEstimates.waterBottlesCountPerGuest;

  // Items to display based on category filter
  let displayedItems = allItems;
  if (selectedCategory === 'custom_only') {
    displayedItems = customItems;
  } else if (selectedCategory !== 'all') {
    const categoryObj = cateringCategories.find(c => c.id === selectedCategory);
    if (categoryObj) {
      const defaultCatItems = categoryObj.items;
      const matchingCustomItems = customItems.filter(ci => 
        ci.category.toLowerCase() === categoryObj.name.toLowerCase() ||
        defaultCatItems.some(di => di.category.toLowerCase() === ci.category.toLowerCase())
      );
      displayedItems = [...defaultCatItems, ...matchingCustomItems];
    }
  }

  return (
    <div className="py-12 px-4 md:px-6 bg-obsidian-900 rounded-3xl border border-gold-500/30 shadow-luxury my-12 relative">
      
      <SectionHeading
        badge="INTERACTIVE CATERING MODULE"
        title="Master Chef Catering & Menu Builder"
        subtitle="Select signature dishes, add custom menu items of your choice, estimate per-plate pricing, and calculate exact ingredient weights."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Dish Selection Grid */}
        <div className="lg:col-span-7 space-y-6 font-sans text-xs">
          
          {/* Category Filter Pills & Add Custom Button */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`px-3.5 py-2 rounded-xl border font-semibold transition ${
                  selectedCategory === 'all' ? 'border-gold-500 bg-gold-500/20 text-gold-300' : 'border-gold-500/10 bg-obsidian-800 text-ivory-100/70'
                }`}
              >
                All Categories ({allItems.length})
              </button>

              {cateringCategories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-2 rounded-xl border font-semibold transition ${
                    selectedCategory === cat.id ? 'border-gold-500 bg-gold-500/20 text-gold-300' : 'border-gold-500/10 bg-obsidian-800 text-ivory-100/70'
                  }`}
                >
                  {cat.name}
                </button>
              ))}

              {customItems.length > 0 && (
                <button
                  onClick={() => setSelectedCategory('custom_only')}
                  className={`px-3.5 py-2 rounded-xl border font-semibold transition flex items-center gap-1.5 ${
                    selectedCategory === 'custom_only' ? 'border-gold-500 bg-gold-500/20 text-gold-300' : 'border-gold-500/20 bg-gold-500/10 text-gold-400'
                  }`}
                >
                  <Sparkles className="w-3 h-3 text-gold-400" />
                  <span>My Custom Items ({customItems.length})</span>
                </button>
              )}
            </div>

            {/* Prominent Action to Add Custom Item */}
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="px-4 py-2 rounded-xl bg-gold-500 hover:bg-gold-400 text-obsidian-950 font-bold flex items-center gap-1.5 shadow-gold-glow transition border border-gold-400 shrink-0"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span>+ Add Custom Item</span>
            </button>
          </div>

          {/* Items Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[460px] overflow-y-auto pr-1">
            {displayedItems.length === 0 ? (
              <div className="col-span-2 py-10 text-center text-ivory-100/50 bg-obsidian-800/40 rounded-2xl border border-dashed border-gold-500/20">
                <Utensils className="w-8 h-8 mx-auto mb-2 text-gold-500/40" />
                <p className="font-semibold">No custom items added yet.</p>
                <button
                  onClick={() => setIsAddModalOpen(true)}
                  className="mt-3 px-4 py-2 rounded-xl bg-gold-500/20 text-gold-300 font-bold border border-gold-500/30 hover:bg-gold-500/30 transition text-xs"
                >
                  + Add Your First Custom Dish
                </button>
              </div>
            ) : (
              displayedItems.map(item => {
                const isSelected = selectedItemIds.includes(item.id);
                const isCustom = 'isCustom' in item && item.isCustom;

                return (
                  <div
                    key={item.id}
                    onClick={() => toggleItem(item.id)}
                    className={`p-3 rounded-2xl border cursor-pointer transition flex items-center justify-between gap-3 relative group ${
                      isSelected 
                        ? 'border-gold-500 bg-gold-500/15 text-ivory-100 shadow-gold-glow' 
                        : 'border-gold-500/10 bg-obsidian-800/80 text-ivory-100/70 hover:border-gold-500/30'
                    }`}
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${item.isVeg ? 'bg-green-500' : 'bg-red-500'}`} />
                        <span className="font-bold text-xs truncate">{item.name}</span>
                        {isCustom && (
                          <span className="px-1.5 py-0.5 rounded text-[9px] bg-gold-500/30 text-gold-300 font-mono font-bold border border-gold-500/40 shrink-0">
                            Custom
                          </span>
                        )}
                      </div>
                      <div className="text-[10px] text-ivory-100/60 mt-0.5 flex items-center gap-2">
                        <span>{item.category}</span>
                        {item.description && (
                          <span className="truncate text-ivory-100/40">• {item.description}</span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {isCustom && (
                        <button
                          onClick={(e) => handleDeleteCustomItem(item.id, e)}
                          title="Delete Custom Item"
                          className="p-1 rounded-lg text-ivory-100/40 hover:text-red-400 hover:bg-red-500/10 transition"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                      
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                        isSelected ? 'bg-gold-500 text-obsidian-900 font-bold' : 'border border-gold-500/20 text-ivory-100/40'
                      }`}>
                        {isSelected ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : <Plus className="w-3.5 h-3.5" />}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Quick inline prompt to add custom item */}
          <div className="p-3.5 rounded-2xl bg-gold-500/5 border border-gold-500/20 flex flex-wrap items-center justify-between gap-2 text-ivory-100/80 text-[11px]">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-gold-400 shrink-0" />
              <span>Can't find your specific regional delicacy or favorite dish?</span>
            </div>
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="text-gold-300 font-bold hover:underline flex items-center gap-1 ml-auto"
            >
              + Add Custom Item Now
            </button>
          </div>

        </div>

        {/* Right Selected Menu Preview & Guest Food Estimator */}
        <div className="lg:col-span-5 space-y-6 font-sans text-xs">
          
          {/* Guest Count Slider */}
          <div className="p-4 rounded-2xl bg-obsidian-800 border border-gold-500/20">
            <div className="flex justify-between font-bold mb-2">
              <span className="text-gold-400">Total Expected Guests:</span>
              <span className="text-ivory-100 text-sm font-mono">{guestCount} Guests</span>
            </div>
            <input 
              type="range"
              min="100"
              max="2500"
              step="50"
              value={guestCount}
              onChange={(e) => setGuestCount(Number(e.target.value))}
              className="w-full accent-gold-500 cursor-pointer"
            />
          </div>

          {/* Selected Dishes Summary Card */}
          <div className="p-5 rounded-2xl bg-obsidian-800/80 border border-gold-500/20">
            <div className="flex items-center justify-between mb-3 border-b border-gold-500/10 pb-2">
              <div className="font-serif font-bold text-sm text-gold-400 flex items-center gap-2">
                <span>Selected Menu ({selectedItems.length} Items)</span>
              </div>
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => setIsAddModalOpen(true)}
                  className="text-[10px] text-gold-300 font-bold hover:underline flex items-center gap-0.5"
                >
                  <Plus className="w-3 h-3" /> Custom Item
                </button>
                <button onClick={() => setSelectedItemIds([])} className="text-[10px] text-red-400 hover:underline">
                  Clear All
                </button>
              </div>
            </div>
            
            <div className="max-h-48 overflow-y-auto space-y-1.5 pr-1">
              {selectedItems.length === 0 ? (
                <p className="text-[11px] text-ivory-100/40 italic py-2 text-center">No items selected yet.</p>
              ) : (
                selectedItems.map(item => {
                  const isCustom = 'isCustom' in item && item.isCustom;
                  return (
                    <div key={item.id} className="flex items-center justify-between text-[11px] text-ivory-100/80">
                      <span className="truncate flex items-center gap-1.5">
                        <span className={`w-1.5 h-1.5 rounded-full ${item.isVeg ? 'bg-green-500' : 'bg-red-500'}`} />
                        <span>{item.name}</span>
                        {isCustom && (
                          <span className="text-[9px] text-gold-400 font-mono">(Custom)</span>
                        )}
                      </span>
                      <button 
                        onClick={() => toggleItem(item.id)} 
                        className="text-ivory-100/40 hover:text-red-400 shrink-0 ml-2"
                        title="Remove from selection"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Guest Food Quantity Estimator Box */}
          <div className="p-5 rounded-2xl bg-gold-500/10 border border-gold-500/30 space-y-2">
            <div className="flex items-center gap-1.5 font-serif font-bold text-gold-400 text-xs uppercase">
              <Scale className="w-4 h-4" />
              <span>ESTIMATED QUANTITY REQUIREMENT ({guestCount} GUESTS)</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-[11px] text-ivory-100/90 pt-1">
              <div>Biryani Rice: <strong className="text-gold-300 font-mono">~{estimatedBiryaniKg} Kg</strong></div>
              <div>Chicken: <strong className="text-gold-300 font-mono">~{estimatedChickenKg} Kg</strong></div>
              <div>Mutton: <strong className="text-gold-300 font-mono">~{estimatedMuttonKg} Kg</strong></div>
              <div>Sweets: <strong className="text-gold-300 font-mono">~{estimatedSweetsKg} Kg</strong></div>
              <div className="col-span-2 pt-1 border-t border-gold-500/20 text-gold-400 font-semibold">
                Water Bottles: <strong className="text-ivory-100 font-mono">~{estimatedWaterBottles} Bottles</strong>
              </div>
            </div>
            <div className="text-[9px] text-ivory-100/50 flex items-center gap-1 pt-1">
              <Info className="w-3 h-3 text-gold-400" />
              <span>Estimated metrics based on standard guest consumption algorithms.</span>
            </div>
          </div>

          {/* Cost Estimate Footer */}
          <div className="p-4 rounded-xl bg-obsidian-950 border border-gold-500/40 flex items-center justify-between">
            <div>
              <div className="text-[10px] text-gold-400 uppercase font-bold">Estimated Catering Total</div>
              <div className="font-serif text-2xl font-bold text-ivory-100">
                ₹{estimatedTotalCatering.toLocaleString('en-IN')}
              </div>
            </div>
            <a
              href="/book"
              className="px-5 py-2.5 rounded-xl bg-gold-500 text-obsidian-900 font-bold text-xs uppercase shadow-gold-glow hover:bg-gold-400 transition"
            >
              Book Catering
            </a>
          </div>

        </div>

      </div>

      {/* ========================================================================= */}
      {/* CUSTOM DISH ADDITION MODAL DIALOG */}
      {/* ========================================================================= */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-obsidian-900 border border-gold-500/40 rounded-3xl p-6 md:p-8 max-w-lg w-full shadow-luxury relative text-ivory-100">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-gold-500/20 pb-4 mb-5">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gold-500/20 border border-gold-500/40 flex items-center justify-center text-gold-300">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-lg text-gold-300">Add Custom Menu Item</h3>
                  <p className="text-[11px] text-ivory-100/60">Request any special dish, delicacy, or live counter for your menu.</p>
                </div>
              </div>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-1 rounded-lg text-ivory-100/50 hover:text-ivory-100 hover:bg-gold-500/10 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleAddCustomItem} className="space-y-4 text-xs font-sans">
              
              {/* Dish Name */}
              <div>
                <label className="block text-gold-400 font-semibold mb-1">
                  Dish / Item Name <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Gongura Mutton Dum Biryani, Live Chaat Counter..."
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  className="w-full bg-obsidian-950 border border-gold-500/30 rounded-xl p-3 text-ivory-100 text-xs outline-none focus:border-gold-400 transition"
                />
              </div>

              {/* Category & Veg/Non-Veg in 2 Columns */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gold-400 font-semibold mb-1">Category</label>
                  <select
                    value={customCategory}
                    onChange={(e) => setCustomCategory(e.target.value)}
                    className="w-full bg-obsidian-950 border border-gold-500/30 rounded-xl p-3 text-ivory-100 text-xs outline-none focus:border-gold-400 transition"
                  >
                    {CATEGORY_OPTIONS.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-gold-400 font-semibold mb-1">Dietary Type</label>
                  <div className="flex gap-2 pt-0.5">
                    <button
                      type="button"
                      onClick={() => setCustomIsVeg(true)}
                      className={`flex-1 py-2.5 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition ${
                        customIsVeg 
                          ? 'border-green-500 bg-green-500/20 text-green-400 font-bold' 
                          : 'border-gold-500/10 bg-obsidian-950 text-ivory-100/60'
                      }`}
                    >
                      <span className="w-2 h-2 rounded-full bg-green-500" />
                      <span>Veg</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setCustomIsVeg(false)}
                      className={`flex-1 py-2.5 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition ${
                        !customIsVeg 
                          ? 'border-red-500 bg-red-500/20 text-red-400 font-bold' 
                          : 'border-gold-500/10 bg-obsidian-950 text-ivory-100/60'
                      }`}
                    >
                      <span className="w-2 h-2 rounded-full bg-red-500" />
                      <span>Non-Veg</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Description / Instructions */}
              <div>
                <label className="block text-gold-400 font-semibold mb-1">
                  Special Instructions / Description <span className="text-ivory-100/40">(Optional)</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Prepared with pure ghee & organic spices, mild spice level"
                  value={customDescription}
                  onChange={(e) => setCustomDescription(e.target.value)}
                  className="w-full bg-obsidian-950 border border-gold-500/30 rounded-xl p-3 text-ivory-100 text-xs outline-none focus:border-gold-400 transition"
                />
              </div>

              {/* Form Actions */}
              <div className="flex items-center justify-end gap-3 pt-3 border-t border-gold-500/20">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl border border-gold-500/20 text-ivory-100/70 hover:text-ivory-100 hover:bg-gold-500/10 font-semibold transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-obsidian-950 font-bold flex items-center gap-1.5 shadow-gold-glow transition"
                >
                  <Plus className="w-4 h-4 stroke-[3]" />
                  <span>Add to Selected Menu</span>
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
};
