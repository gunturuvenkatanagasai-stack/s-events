import React, { useState } from 'react';
import { 
  Calculator, DollarSign, Percent, Calendar, ShieldCheck, 
  PieChart, Sparkles, Utensils, Camera, Music, Home, Car, 
  Gift, Flame, ArrowRight, CheckCircle2, Info, Users, Award
} from 'lucide-react';
import { calculatorDefaults } from '../../data/calculators';
import { SectionHeading } from '../ui/SectionHeading';

export const CalculatorsSuite: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'budget' | 'advance' | 'gst' | 'emi' | 'catering' | 'decor' | 'photo' | 'rooms'>('budget');

  // Global Budget State
  const [guestCount, setGuestCount] = useState(500);
  const [perPlateRate, setPerPlateRate] = useState(850);
  const [venueCost, setVenueCost] = useState(250000);
  const [decorCost, setDecorCost] = useState(180000);
  const [photoCost, setPhotoCost] = useState(120000);
  const [djCost, setDjCost] = useState(45000);
  const [roomCount, setRoomCount] = useState(6);
  const [discountPercent, setDiscountPercent] = useState(5);
  const [gstPercent, setGstPercent] = useState(calculatorDefaults.gstRatePercent);

  // Tab 3: GST State
  const [gstBaseAmount, setGstBaseAmount] = useState(1000000);
  const [gstDiscountRate, setGstDiscountRate] = useState(5);
  const [gstTaxRate, setGstTaxRate] = useState(18);
  const [gstTaxType, setGstTaxType] = useState<'cgst_sgst' | 'igst'>('cgst_sgst');

  // Tab 4: EMI State
  const [emiMonths, setEmiMonths] = useState(12);
  const [emiRate, setEmiRate] = useState(calculatorDefaults.defaultEmiInterestRate);
  const [downPaymentPercent, setDownPaymentPercent] = useState(25);

  // Tab 5: Catering State
  const [cateringGuests, setCateringGuests] = useState(600);
  const [mealType, setMealType] = useState<'biryani' | 'banana_leaf' | 'royal_buffet'>('biryani');
  const [liveCountersCount, setLiveCountersCount] = useState(3);

  // Tab 6: Decor State
  const [stageSize, setStageSize] = useState<'medium' | 'large' | 'royal'>('large');
  const [decorStyle, setDecorStyle] = useState<'lotus' | 'nizam' | 'marigold' | 'modern'>('lotus');
  const [coldPyrosCount, setColdPyrosCount] = useState(8);
  const [ledScreenSqFt, setLedScreenSqFt] = useState(300);

  // Tab 7: Photo & DJ State
  const [eventDays, setEventDays] = useState(2);
  const [photographersCount, setPhotographersCount] = useState(4);
  const [droneCount, setDroneCount] = useState(1);
  const [soundSetup, setSoundSetup] = useState<'5kw' | '15kw' | 'concert'>('15kw');
  const [includeDhol, setIncludeDhol] = useState(true);

  // Tab 8: Rooms & Parking State
  const [deluxeRooms, setDeluxeRooms] = useState(8);
  const [bridalSuites, setBridalSuites] = useState(2);
  const [roomNights, setRoomNights] = useState(2);
  const [expectedCars, setExpectedCars] = useState(120);
  const [transitBuses, setTransitBuses] = useState(2);

  // Math Computations
  const totalCatering = guestCount * perPlateRate;
  const totalRooms = roomCount * calculatorDefaults.roomCostPerNight;
  const rawSubtotal = venueCost + totalCatering + decorCost + photoCost + djCost + totalRooms;
  const discountAmount = Math.round((rawSubtotal * discountPercent) / 100);
  const subtotalAfterDiscount = rawSubtotal - discountAmount;
  const gstAmount = Math.round((subtotalAfterDiscount * gstPercent) / 100);
  const grandTotal = subtotalAfterDiscount + gstAmount;

  // Advance Payment Breakdown
  const advancePaid = Math.round(grandTotal * 0.25);
  const stage2Payment = Math.round(grandTotal * 0.50);
  const remainingBalance = grandTotal - advancePaid;

  // EMI Calculation
  const loanPrincipal = grandTotal * (1 - downPaymentPercent / 100);
  const monthlyInterestRate = emiRate / (12 * 100);
  const emiMonthlyPayment = Math.round(
    (loanPrincipal * monthlyInterestRate * Math.pow(1 + monthlyInterestRate, emiMonths)) /
    (Math.pow(1 + monthlyInterestRate, emiMonths) - 1)
  );
  const totalEmiPayable = emiMonthlyPayment * emiMonths;
  const totalInterestPayable = totalEmiPayable - loanPrincipal;

  // Catering Estimator Math
  const biryaniKgs = Math.round(cateringGuests * 0.25);
  const gravyKgs = Math.round(cateringGuests * 0.20);
  const sweetsPieces = cateringGuests * 2;
  const waterBottles = Math.round(cateringGuests * 2.2);
  const waitersNeeded = Math.ceil(cateringGuests / 25);
  const estimatedCateringCost = cateringGuests * (mealType === 'biryani' ? 750 : mealType === 'banana_leaf' ? 850 : 1200) + (liveCountersCount * 15000);

  // Decor Estimator Math
  const stageBaseCost = stageSize === 'medium' ? 80000 : stageSize === 'large' ? 150000 : 250000;
  const styleMultiplier = decorStyle === 'lotus' ? 1.2 : decorStyle === 'nizam' ? 1.35 : decorStyle === 'marigold' ? 1.0 : 1.15;
  const pyroCost = coldPyrosCount * 1500;
  const ledWallCost = ledScreenSqFt * 180;
  const calculatedDecorTotal = Math.round((stageBaseCost * styleMultiplier) + pyroCost + ledWallCost);

  // Photo & DJ Math
  const photoDailyRate = photographersCount * 25000;
  const droneTotalCost = droneCount * 30000 * eventDays;
  const soundCost = soundSetup === '5kw' ? 25000 : soundSetup === '15kw' ? 55000 : 95000;
  const dholCost = includeDhol ? 18000 : 0;
  const calculatedPhotoTotal = (photoDailyRate * eventDays) + droneTotalCost + soundCost + dholCost;

  // Rooms & Parking Math
  const totalDeluxeCost = deluxeRooms * calculatorDefaults.roomCostPerNight * roomNights;
  const totalBridalSuiteCost = bridalSuites * calculatorDefaults.bridalSuiteCostPerNight * roomNights;
  const valetCost = expectedCars * 150;
  const busCost = transitBuses * 12000 * roomNights;
  const calculatedRoomsTotal = totalDeluxeCost + totalBridalSuiteCost + valetCost + busCost;

  return (
    <div className="py-12 px-4 md:px-6 bg-obsidian-900 rounded-3xl border border-gold-500/30 shadow-luxury my-12 text-ivory-100">
      
      <SectionHeading
        badge="COMPREHENSIVE FINANCIAL SUITE"
        title="8 Interactive Event & Financial Calculators"
        subtitle="Estimate total event costs, GST, discounts, advance payment schedules, catering quantities, decor & stage, photo/DJ, and rooms & parking."
      />

      {/* Tab Navigation Header */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-8 pb-4 border-b border-gold-500/20 text-xs">
        {[
          { id: 'budget', label: '1. Event Budget Calculator', icon: PieChart },
          { id: 'advance', label: '2. Advance & Payment Schedule', icon: Calendar },
          { id: 'gst', label: '3. GST & Discount Calculator', icon: Percent },
          { id: 'emi', label: '4. EMI Monthly Calculator', icon: DollarSign },
          { id: 'catering', label: '5. Catering & Quantity Estimator', icon: Utensils },
          { id: 'decor', label: '6. Decor & Stage Calculator', icon: Sparkles },
          { id: 'photo', label: '7. Photo & DJ Calculator', icon: Camera },
          { id: 'rooms', label: '8. Rooms & Parking Calculator', icon: Home },
        ].map(tab => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2.5 rounded-xl border font-semibold transition flex items-center gap-2 ${
                activeTab === tab.id 
                  ? 'border-gold-500 bg-gold-500 text-obsidian-950 font-bold shadow-gold-glow' 
                  : 'border-gold-500/10 bg-obsidian-950 text-ivory-100/70 hover:border-gold-500/30'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Active Tab Panel Body */}
      <div className="font-sans text-xs">
        
        {/* ======================================================== */}
        {/* Tab 1: Event Budget Calculator */}
        {/* ======================================================== */}
        {activeTab === 'budget' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fadeIn">
            
            <div className="lg:col-span-7 space-y-4">
              <h4 className="font-serif text-lg font-bold text-gold-400">Configure Event Variables</h4>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-ivory-100/70 font-semibold mb-1">Expected Guests</label>
                  <input 
                    type="number" 
                    value={guestCount}
                    onChange={(e) => setGuestCount(Number(e.target.value))}
                    className="w-full bg-obsidian-950 border border-gold-500/30 rounded-xl p-3 text-ivory-100 text-xs outline-none focus:border-gold-400"
                  />
                </div>
                <div>
                  <label className="block text-ivory-100/70 font-semibold mb-1">Food Rate / Plate (₹)</label>
                  <input 
                    type="number" 
                    value={perPlateRate}
                    onChange={(e) => setPerPlateRate(Number(e.target.value))}
                    className="w-full bg-obsidian-950 border border-gold-500/30 rounded-xl p-3 text-ivory-100 text-xs outline-none focus:border-gold-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-ivory-100/70 font-semibold mb-1">Venue Hall Rental (₹)</label>
                  <input 
                    type="number" 
                    value={venueCost}
                    onChange={(e) => setVenueCost(Number(e.target.value))}
                    className="w-full bg-obsidian-950 border border-gold-500/30 rounded-xl p-3 text-ivory-100 text-xs outline-none focus:border-gold-400"
                  />
                </div>
                <div>
                  <label className="block text-ivory-100/70 font-semibold mb-1">Decoration & Mandap (₹)</label>
                  <input 
                    type="number" 
                    value={decorCost}
                    onChange={(e) => setDecorCost(Number(e.target.value))}
                    className="w-full bg-obsidian-950 border border-gold-500/30 rounded-xl p-3 text-ivory-100 text-xs outline-none focus:border-gold-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-ivory-100/70 font-semibold mb-1">Photography & Drone (₹)</label>
                  <input 
                    type="number" 
                    value={photoCost}
                    onChange={(e) => setPhotoCost(Number(e.target.value))}
                    className="w-full bg-obsidian-950 border border-gold-500/30 rounded-xl p-3 text-ivory-100 text-xs outline-none focus:border-gold-400"
                  />
                </div>
                <div>
                  <label className="block text-ivory-100/70 font-semibold mb-1">DJ & Sound Rigs (₹)</label>
                  <input 
                    type="number" 
                    value={djCost}
                    onChange={(e) => setDjCost(Number(e.target.value))}
                    className="w-full bg-obsidian-950 border border-gold-500/30 rounded-xl p-3 text-ivory-100 text-xs outline-none focus:border-gold-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-ivory-100/70 font-semibold mb-1">Discount Rate (%)</label>
                  <input 
                    type="number" 
                    value={discountPercent}
                    onChange={(e) => setDiscountPercent(Number(e.target.value))}
                    className="w-full bg-obsidian-950 border border-gold-500/30 rounded-xl p-3 text-ivory-100 text-xs outline-none focus:border-gold-400"
                  />
                </div>
                <div>
                  <label className="block text-ivory-100/70 font-semibold mb-1">GST Rate (%)</label>
                  <input 
                    type="number" 
                    value={gstPercent}
                    onChange={(e) => setGstPercent(Number(e.target.value))}
                    className="w-full bg-obsidian-950 border border-gold-500/30 rounded-xl p-3 text-ivory-100 text-xs outline-none focus:border-gold-400"
                  />
                </div>
              </div>

            </div>

            {/* Live Computed Output Card */}
            <div className="lg:col-span-5 p-6 rounded-2xl bg-obsidian-950 border border-gold-500/30 shadow-gold-glow space-y-4">
              <h4 className="font-serif text-xl font-bold text-gold-400 border-b border-gold-500/20 pb-2">
                Live Calculation Summary
              </h4>

              <div className="space-y-2 text-ivory-100/80">
                <div className="flex justify-between">
                  <span>Venue Rental:</span>
                  <span className="font-mono font-bold">₹{venueCost.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span>Catering ({guestCount} x ₹{perPlateRate}):</span>
                  <span className="font-mono font-bold">₹{totalCatering.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span>Decoration & Mandap:</span>
                  <span className="font-mono font-bold">₹{decorCost.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span>Photography & Sound:</span>
                  <span className="font-mono font-bold">₹{(photoCost + djCost).toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span>Guest Rooms ({roomCount}):</span>
                  <span className="font-mono font-bold">₹{totalRooms.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-emerald-400">
                  <span>Discount ({discountPercent}%):</span>
                  <span className="font-mono font-bold">- ₹{discountAmount.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span>GST ({gstPercent}%):</span>
                  <span className="font-mono font-bold">₹{gstAmount.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-gold-500/30 flex items-center justify-between">
                <span className="font-serif font-bold text-sm text-ivory-100">GRAND TOTAL</span>
                <span className="font-mono font-bold text-2xl text-gold-400">
                  ₹{grandTotal.toLocaleString('en-IN')}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-gold-500/10 text-[10px] text-ivory-100/70 border border-gold-500/20">
                * ESTIMATED COST CALCULATOR. Final rates are locked upon formal contract with Founder Arjun Palaparthi.
              </div>
            </div>

          </div>
        )}

        {/* ======================================================== */}
        {/* Tab 2: Advance & Payment Schedule */}
        {/* ======================================================== */}
        {activeTab === 'advance' && (
          <div className="space-y-6 max-w-4xl mx-auto animate-fadeIn">
            <div className="text-center">
              <h4 className="font-serif text-xl font-bold text-gold-400">ESTIMATED PAYMENT SCHEDULE</h4>
              <p className="text-xs text-ivory-100/70 mt-1">
                Transparent 3-tier payment schedule based on total estimated budget (₹{grandTotal.toLocaleString('en-IN')}).
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-obsidian-950 border border-gold-500/30 text-center relative overflow-hidden shadow-luxury">
                <div className="w-10 h-10 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-400 flex items-center justify-center mx-auto mb-3 font-bold">
                  1
                </div>
                <div className="text-xs text-gold-400 font-bold uppercase tracking-wider mb-1">STAGE 1: BOOKING ADVANCE (25%)</div>
                <div className="font-mono text-2xl font-bold text-ivory-100 my-2">₹{advancePaid.toLocaleString('en-IN')}</div>
                <p className="text-[11px] text-ivory-100/60">Due on slot confirmation to lock venue & date with S EVENTS.</p>
              </div>

              <div className="p-6 rounded-2xl bg-obsidian-950 border border-gold-500/30 text-center relative overflow-hidden shadow-luxury">
                <div className="w-10 h-10 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-400 flex items-center justify-center mx-auto mb-3 font-bold">
                  2
                </div>
                <div className="text-xs text-gold-400 font-bold uppercase tracking-wider mb-1">STAGE 2: PRE-EVENT LOCK (50%)</div>
                <div className="font-mono text-2xl font-bold text-ivory-100 my-2">₹{stage2Payment.toLocaleString('en-IN')}</div>
                <p className="text-[11px] text-ivory-100/60">Due 30 days prior to event for vendor procurement & decor setup.</p>
              </div>

              <div className="p-6 rounded-2xl bg-obsidian-950 border border-gold-500/30 text-center relative overflow-hidden shadow-luxury">
                <div className="w-10 h-10 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-400 flex items-center justify-center mx-auto mb-3 font-bold">
                  3
                </div>
                <div className="text-xs text-gold-400 font-bold uppercase tracking-wider mb-1">STAGE 3: FINAL SETTLEMENT (25%)</div>
                <div className="font-mono text-2xl font-bold text-ivory-100 my-2">₹{(grandTotal - advancePaid - stage2Payment).toLocaleString('en-IN')}</div>
                <p className="text-[11px] text-ivory-100/60">Due on event day upon final audit and satisfaction handover.</p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-obsidian-950 border border-gold-500/20 text-center text-xs text-ivory-100/70">
              <span className="font-bold text-gold-400">Payment Modes Accepted:</span> NEFT / RTGS, UPI, Credit Card, Demand Draft, or Installment Finance options.
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* Tab 3: GST & Discount Calculator */}
        {/* ======================================================== */}
        {activeTab === 'gst' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fadeIn">
            
            <div className="lg:col-span-7 space-y-4">
              <h4 className="font-serif text-lg font-bold text-gold-400">Tax & Discount Parameters</h4>

              <div>
                <label className="block text-ivory-100/70 font-semibold mb-1">Base Invoice Amount (₹)</label>
                <input 
                  type="number" 
                  value={gstBaseAmount}
                  onChange={(e) => setGstBaseAmount(Number(e.target.value))}
                  className="w-full bg-obsidian-950 border border-gold-500/30 rounded-xl p-3 text-ivory-100 text-xs outline-none focus:border-gold-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-ivory-100/70 font-semibold mb-1">Discount Rate ({gstDiscountRate}%)</label>
                  <input 
                    type="range"
                    min="0"
                    max="25"
                    value={gstDiscountRate}
                    onChange={(e) => setGstDiscountRate(Number(e.target.value))}
                    className="w-full accent-gold-500 cursor-pointer"
                  />
                </div>
                <div>
                  <label className="block text-ivory-100/70 font-semibold mb-1">GST Rate ({gstTaxRate}%)</label>
                  <select 
                    value={gstTaxRate}
                    onChange={(e) => setGstTaxRate(Number(e.target.value))}
                    className="w-full bg-obsidian-950 border border-gold-500/30 rounded-xl p-3 text-ivory-100 text-xs outline-none focus:border-gold-400"
                  >
                    <option value={18}>18% (Standard Luxury Events)</option>
                    <option value={5}>5% (Pure Catering Service)</option>
                    <option value={12}>12% (Convention Hall Rental)</option>
                    <option value={0}>0% (Tax Exempted Category)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-ivory-100/70 font-semibold mb-1">GST Filing Type</label>
                <div className="flex gap-4">
                  <button
                    onClick={() => setGstTaxType('cgst_sgst')}
                    className={`flex-1 py-2.5 rounded-xl border text-xs font-semibold transition ${
                      gstTaxType === 'cgst_sgst'
                        ? 'border-gold-500 bg-gold-500 text-obsidian-950 font-bold shadow-gold-glow'
                        : 'border-gold-500/20 bg-obsidian-950 text-ivory-100/70'
                    }`}
                  >
                    Intra-State (CGST 9% + SGST 9%)
                  </button>
                  <button
                    onClick={() => setGstTaxType('igst')}
                    className={`flex-1 py-2.5 rounded-xl border text-xs font-semibold transition ${
                      gstTaxType === 'igst'
                        ? 'border-gold-500 bg-gold-500 text-obsidian-950 font-bold shadow-gold-glow'
                        : 'border-gold-500/20 bg-obsidian-950 text-ivory-100/70'
                    }`}
                  >
                    Inter-State (IGST 18%)
                  </button>
                </div>
              </div>
            </div>

            {/* Computed Tax Summary */}
            {(() => {
              const calcDiscount = Math.round((gstBaseAmount * gstDiscountRate) / 100);
              const calcTaxable = gstBaseAmount - calcDiscount;
              const calcTaxTotal = Math.round((calcTaxable * gstTaxRate) / 100);
              const halfTax = Math.round(calcTaxTotal / 2);
              const calcFinal = calcTaxable + calcTaxTotal;

              return (
                <div className="lg:col-span-5 p-6 rounded-2xl bg-obsidian-950 border border-gold-500/30 shadow-gold-glow space-y-4">
                  <h4 className="font-serif text-xl font-bold text-gold-400 border-b border-gold-500/20 pb-2">
                    GST & Discount Breakdown
                  </h4>

                  <div className="space-y-2 text-ivory-100/80">
                    <div className="flex justify-between">
                      <span>Gross Base Amount:</span>
                      <span className="font-mono font-bold">₹{gstBaseAmount.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between text-emerald-400">
                      <span>Discount ({gstDiscountRate}%):</span>
                      <span className="font-mono font-bold">- ₹{calcDiscount.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between font-bold border-t border-gold-500/10 pt-2">
                      <span>Taxable Value:</span>
                      <span className="font-mono">₹{calcTaxable.toLocaleString('en-IN')}</span>
                    </div>

                    {gstTaxType === 'cgst_sgst' && gstTaxRate > 0 ? (
                      <>
                        <div className="flex justify-between text-ivory-100/70">
                          <span>CGST ({gstTaxRate / 2}%):</span>
                          <span className="font-mono">₹{halfTax.toLocaleString('en-IN')}</span>
                        </div>
                        <div className="flex justify-between text-ivory-100/70">
                          <span>SGST ({gstTaxRate / 2}%):</span>
                          <span className="font-mono">₹{halfTax.toLocaleString('en-IN')}</span>
                        </div>
                      </>
                    ) : (
                      <div className="flex justify-between text-ivory-100/70">
                        <span>IGST ({gstTaxRate}%):</span>
                        <span className="font-mono">₹{calcTaxTotal.toLocaleString('en-IN')}</span>
                      </div>
                    )}
                  </div>

                  <div className="pt-4 border-t border-gold-500/30 flex items-center justify-between">
                    <span className="font-serif font-bold text-sm text-ivory-100">FINAL PAYABLE WITH TAX</span>
                    <span className="font-mono font-bold text-2xl text-gold-400">
                      ₹{calcFinal.toLocaleString('en-IN')}
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-gold-500/10 text-[10px] text-ivory-100/70 border border-gold-500/20 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Official B2B / B2C Tax Invoice with GSTIN credit input available for corporate bookings.</span>
                  </div>
                </div>
              );
            })()}

          </div>
        )}

        {/* ======================================================== */}
        {/* Tab 4: EMI Monthly Calculator */}
        {/* ======================================================== */}
        {activeTab === 'emi' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fadeIn">
            
            <div className="lg:col-span-7 space-y-4">
              <h4 className="font-serif text-lg font-bold text-gold-400">EMI & Financing Parameters</h4>

              <div>
                <div className="flex justify-between font-semibold mb-1">
                  <span>Down Payment ({downPaymentPercent}%):</span>
                  <span className="text-gold-400 font-mono">₹{Math.round((grandTotal * downPaymentPercent) / 100).toLocaleString('en-IN')}</span>
                </div>
                <input 
                  type="range"
                  min="10"
                  max="50"
                  step="5"
                  value={downPaymentPercent}
                  onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                  className="w-full accent-gold-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between font-semibold mb-1">
                  <span>Tenure Months:</span>
                  <span className="text-gold-400 font-mono">{emiMonths} Months</span>
                </div>
                <input 
                  type="range"
                  min="3"
                  max="36"
                  step="3"
                  value={emiMonths}
                  onChange={(e) => setEmiMonths(Number(e.target.value))}
                  className="w-full accent-gold-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between font-semibold mb-1">
                  <span>Interest Rate (% p.a.):</span>
                  <span className="text-gold-400 font-mono">{emiRate}%</span>
                </div>
                <input 
                  type="range"
                  min="8"
                  max="18"
                  step="0.5"
                  value={emiRate}
                  onChange={(e) => setEmiRate(Number(e.target.value))}
                  className="w-full accent-gold-500 cursor-pointer"
                />
              </div>
            </div>

            {/* Computed EMI Output */}
            <div className="lg:col-span-5 p-6 rounded-2xl bg-obsidian-950 border border-gold-500/30 shadow-gold-glow space-y-4">
              <h4 className="font-serif text-xl font-bold text-gold-400 border-b border-gold-500/20 pb-2">
                Monthly Installment Summary
              </h4>

              <div className="space-y-2 text-ivory-100/80">
                <div className="flex justify-between">
                  <span>Total Event Budget:</span>
                  <span className="font-mono font-bold">₹{grandTotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-emerald-400">
                  <span>Down Payment ({downPaymentPercent}%):</span>
                  <span className="font-mono font-bold">- ₹{Math.round((grandTotal * downPaymentPercent) / 100).toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between font-bold border-t border-gold-500/10 pt-2">
                  <span>Loan Amount Financed:</span>
                  <span className="font-mono">₹{loanPrincipal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span>Total Interest ({emiRate}%):</span>
                  <span className="font-mono text-amber-400">₹{totalInterestPayable.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-gold-500/30 text-center">
                <div className="text-[10px] text-gold-400 uppercase font-bold">ESTIMATED MONTHLY EMI</div>
                <div className="font-mono text-3xl font-bold text-ivory-100 mt-1">
                  ₹{emiMonthlyPayment.toLocaleString('en-IN')} / month
                </div>
                <p className="text-[10px] text-ivory-100/60 mt-1">
                  Fixed monthly payment over {emiMonths} months.
                </p>
              </div>
            </div>

          </div>
        )}

        {/* ======================================================== */}
        {/* Tab 5: Catering & Quantity Estimator */}
        {/* ======================================================== */}
        {activeTab === 'catering' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fadeIn">
            
            <div className="lg:col-span-7 space-y-4">
              <h4 className="font-serif text-lg font-bold text-gold-400">Catering Requirements</h4>

              <div>
                <label className="block text-ivory-100/70 font-semibold mb-1">Expected Guest Count</label>
                <input 
                  type="number" 
                  value={cateringGuests}
                  onChange={(e) => setCateringGuests(Number(e.target.value))}
                  className="w-full bg-obsidian-950 border border-gold-500/30 rounded-xl p-3 text-ivory-100 text-xs outline-none focus:border-gold-400"
                />
              </div>

              <div>
                <label className="block text-ivory-100/70 font-semibold mb-1">Menu Feast Style</label>
                <select 
                  value={mealType}
                  onChange={(e) => setMealType(e.target.value as any)}
                  className="w-full bg-obsidian-950 border border-gold-500/30 rounded-xl p-3 text-ivory-100 text-xs outline-none focus:border-gold-400"
                >
                  <option value="biryani">Authentic Hyderabadi Dum Biryani Feast (₹750/plate)</option>
                  <option value="banana_leaf">Traditional Andhra Banana Leaf Vindu Bhojanam (₹850/plate)</option>
                  <option value="royal_buffet">Royal Multi-Cuisine Live Gourmet Buffet (₹1,200/plate)</option>
                </select>
              </div>

              <div>
                <label className="block text-ivory-100/70 font-semibold mb-1">Live Counters Count ({liveCountersCount} counters)</label>
                <input 
                  type="range"
                  min="1"
                  max="8"
                  value={liveCountersCount}
                  onChange={(e) => setLiveCountersCount(Number(e.target.value))}
                  className="w-full accent-gold-500 cursor-pointer"
                />
                <div className="text-[10px] text-ivory-100/50 mt-1">
                  (e.g., Live Dosa, Hot Jalebi, Chaat, Mocktails, Ice Cream Counter)
                </div>
              </div>
            </div>

            {/* Quantity Estimation Output */}
            <div className="lg:col-span-5 p-6 rounded-2xl bg-obsidian-950 border border-gold-500/30 shadow-gold-glow space-y-4">
              <h4 className="font-serif text-xl font-bold text-gold-400 border-b border-gold-500/20 pb-2">
                Estimated Food & Logistics Volume
              </h4>

              <div className="grid grid-cols-2 gap-3 text-ivory-100/80">
                <div className="p-3 rounded-xl bg-obsidian-900 border border-gold-500/10">
                  <div className="text-[10px] text-gold-400">BIRYANI / RICE</div>
                  <div className="font-mono text-base font-bold text-ivory-100">{biryaniKgs} KGs</div>
                </div>
                <div className="p-3 rounded-xl bg-obsidian-900 border border-gold-500/10">
                  <div className="text-[10px] text-gold-400">CURRY & GRAVY</div>
                  <div className="font-mono text-base font-bold text-ivory-100">{gravyKgs} KGs</div>
                </div>
                <div className="p-3 rounded-xl bg-obsidian-900 border border-gold-500/10">
                  <div className="text-[10px] text-gold-400">SWEETS / DESSERT</div>
                  <div className="font-mono text-base font-bold text-ivory-100">{sweetsPieces} Pcs</div>
                </div>
                <div className="p-3 rounded-xl bg-obsidian-900 border border-gold-500/10">
                  <div className="text-[10px] text-gold-400">WATER BOTTLES</div>
                  <div className="font-mono text-base font-bold text-ivory-100">{waterBottles} Btls</div>
                </div>
                <div className="p-3 rounded-xl bg-obsidian-900 border border-gold-500/10">
                  <div className="text-[10px] text-gold-400">UNIFORMED WAITERS</div>
                  <div className="font-mono text-base font-bold text-ivory-100">{waitersNeeded} Staff</div>
                </div>
                <div className="p-3 rounded-xl bg-obsidian-900 border border-gold-500/10">
                  <div className="text-[10px] text-gold-400">BANANA LEAF / PLATES</div>
                  <div className="font-mono text-base font-bold text-ivory-100">{Math.round(cateringGuests * 1.1)} Plates</div>
                </div>
              </div>

              <div className="pt-4 border-t border-gold-500/30 flex items-center justify-between">
                <span className="font-serif font-bold text-sm text-ivory-100">TOTAL CATERING BUDGET</span>
                <span className="font-mono font-bold text-2xl text-gold-400">
                  ₹{estimatedCateringCost.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

          </div>
        )}

        {/* ======================================================== */}
        {/* Tab 6: Decor & Stage Calculator */}
        {/* ======================================================== */}
        {activeTab === 'decor' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fadeIn">
            
            <div className="lg:col-span-7 space-y-4">
              <h4 className="font-serif text-lg font-bold text-gold-400">Decor Specifications</h4>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-ivory-100/70 font-semibold mb-1">Stage Size</label>
                  <select 
                    value={stageSize}
                    onChange={(e) => setStageSize(e.target.value as any)}
                    className="w-full bg-obsidian-950 border border-gold-500/30 rounded-xl p-3 text-ivory-100 text-xs outline-none focus:border-gold-400"
                  >
                    <option value="medium">Medium Stage (30ft x 15ft)</option>
                    <option value="large">Large Stage (40ft x 20ft)</option>
                    <option value="royal">Royal Grand Stage (60ft x 25ft)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-ivory-100/70 font-semibold mb-1">Theme Architecture</label>
                  <select 
                    value={decorStyle}
                    onChange={(e) => setDecorStyle(e.target.value as any)}
                    className="w-full bg-obsidian-950 border border-gold-500/30 rounded-xl p-3 text-ivory-100 text-xs outline-none focus:border-gold-400"
                  >
                    <option value="lotus">3D Lotus Temple Mandap</option>
                    <option value="nizam">Royal Nizam Gold & Crystal</option>
                    <option value="marigold">Traditional Yellow Marigold</option>
                    <option value="modern">Modern Floral Chandelier</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-ivory-100/70 font-semibold mb-1">Cold Pyro Sparkler Rigs ({coldPyrosCount})</label>
                  <input 
                    type="range"
                    min="2"
                    max="16"
                    step="2"
                    value={coldPyrosCount}
                    onChange={(e) => setColdPyrosCount(Number(e.target.value))}
                    className="w-full accent-gold-500 cursor-pointer"
                  />
                </div>
                <div>
                  <label className="block text-ivory-100/70 font-semibold mb-1">LED Video Wall ({ledScreenSqFt} sq.ft)</label>
                  <input 
                    type="range"
                    min="100"
                    max="600"
                    step="50"
                    value={ledScreenSqFt}
                    onChange={(e) => setLedScreenSqFt(Number(e.target.value))}
                    className="w-full accent-gold-500 cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* Computed Decor Summary */}
            <div className="lg:col-span-5 p-6 rounded-2xl bg-obsidian-950 border border-gold-500/30 shadow-gold-glow space-y-4">
              <h4 className="font-serif text-xl font-bold text-gold-400 border-b border-gold-500/20 pb-2">
                Decor Breakdown
              </h4>

              <div className="space-y-2 text-ivory-100/80">
                <div className="flex justify-between">
                  <span>Stage Structure & Canopy:</span>
                  <span className="font-mono font-bold">₹{Math.round(stageBaseCost * styleMultiplier).toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span>Cold Pyro Rigs ({coldPyrosCount} units):</span>
                  <span className="font-mono font-bold">₹{pyroCost.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span>LED Video Screen ({ledScreenSqFt} sq.ft):</span>
                  <span className="font-mono font-bold">₹{ledWallCost.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-gold-500/30 flex items-center justify-between">
                <span className="font-serif font-bold text-sm text-ivory-100">TOTAL ESTIMATED DECOR</span>
                <span className="font-mono font-bold text-2xl text-gold-400">
                  ₹{calculatedDecorTotal.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

          </div>
        )}

        {/* ======================================================== */}
        {/* Tab 7: Photo & DJ Calculator */}
        {/* ======================================================== */}
        {activeTab === 'photo' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fadeIn">
            
            <div className="lg:col-span-7 space-y-4">
              <h4 className="font-serif text-lg font-bold text-gold-400">Media & Entertainment Setup</h4>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-ivory-100/70 font-semibold mb-1">Event Duration</label>
                  <select 
                    value={eventDays}
                    onChange={(e) => setEventDays(Number(e.target.value))}
                    className="w-full bg-obsidian-950 border border-gold-500/30 rounded-xl p-3 text-ivory-100 text-xs outline-none focus:border-gold-400"
                  >
                    <option value={1}>1 Day (Main Event)</option>
                    <option value={2}>2 Days (Haldi/Mehendi + Wedding)</option>
                    <option value={3}>3 Days (Grand Wedding Package)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-ivory-100/70 font-semibold mb-1">4K Photographers & Cinematographers</label>
                  <select 
                    value={photographersCount}
                    onChange={(e) => setPhotographersCount(Number(e.target.value))}
                    className="w-full bg-obsidian-950 border border-gold-500/30 rounded-xl p-3 text-ivory-100 text-xs outline-none focus:border-gold-400"
                  >
                    <option value={2}>2 Crew (1 Photo + 1 Video)</option>
                    <option value={4}>4 Crew (2 Photo + 2 Video - Recommended)</option>
                    <option value={6}>6 Crew (Master Cinematic Team)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-ivory-100/70 font-semibold mb-1">4K Drone Aerial Rigs</label>
                  <select 
                    value={droneCount}
                    onChange={(e) => setDroneCount(Number(e.target.value))}
                    className="w-full bg-obsidian-950 border border-gold-500/30 rounded-xl p-3 text-ivory-100 text-xs outline-none focus:border-gold-400"
                  >
                    <option value={0}>No Drone</option>
                    <option value={1}>1 4K Aerial Drone Operator</option>
                    <option value={2}>2 Drones (Lawn + Indoor Coverage)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-ivory-100/70 font-semibold mb-1">DJ Sound & Concert Lighting</label>
                  <select 
                    value={soundSetup}
                    onChange={(e) => setSoundSetup(e.target.value as any)}
                    className="w-full bg-obsidian-950 border border-gold-500/30 rounded-xl p-3 text-ivory-100 text-xs outline-none focus:border-gold-400"
                  >
                    <option value="5kw">Standard 5KW Sound Rigs</option>
                    <option value="15kw">Concert 15KW Sound & Truss Lighting</option>
                    <option value="concert">Royal Concert Stage & LED Dance Floor</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Computed Photo & DJ Output */}
            <div className="lg:col-span-5 p-6 rounded-2xl bg-obsidian-950 border border-gold-500/30 shadow-gold-glow space-y-4">
              <h4 className="font-serif text-xl font-bold text-gold-400 border-b border-gold-500/20 pb-2">
                Media & Sound Breakdown
              </h4>

              <div className="space-y-2 text-ivory-100/80">
                <div className="flex justify-between">
                  <span>Camera Crew ({photographersCount} staff x {eventDays} days):</span>
                  <span className="font-mono font-bold">₹{(photoDailyRate * eventDays).toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span>Aerial Drone Coverage:</span>
                  <span className="font-mono font-bold">₹{droneTotalCost.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span>DJ & Sound Rigs:</span>
                  <span className="font-mono font-bold">₹{soundCost.toLocaleString('en-IN')}</span>
                </div>
                {includeDhol && (
                  <div className="flex justify-between">
                    <span>Punjabi Dhol Beaters Team:</span>
                    <span className="font-mono font-bold">₹{dholCost.toLocaleString('en-IN')}</span>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-gold-500/30 flex items-center justify-between">
                <span className="font-serif font-bold text-sm text-ivory-100">TOTAL MEDIA & DJ</span>
                <span className="font-mono font-bold text-2xl text-gold-400">
                  ₹{calculatedPhotoTotal.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

          </div>
        )}

        {/* ======================================================== */}
        {/* Tab 8: Rooms & Parking Calculator */}
        {/* ======================================================== */}
        {activeTab === 'rooms' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fadeIn">
            
            <div className="lg:col-span-7 space-y-4">
              <h4 className="font-serif text-lg font-bold text-gold-400">Accommodation & Logistics Setup</h4>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-ivory-100/70 font-semibold mb-1">Deluxe AC Rooms ({deluxeRooms})</label>
                  <input 
                    type="number" 
                    value={deluxeRooms}
                    onChange={(e) => setDeluxeRooms(Number(e.target.value))}
                    className="w-full bg-obsidian-950 border border-gold-500/30 rounded-xl p-3 text-ivory-100 text-xs outline-none focus:border-gold-400"
                  />
                </div>
                <div>
                  <label className="block text-ivory-100/70 font-semibold mb-1">Bridal VIP Suites ({bridalSuites})</label>
                  <input 
                    type="number" 
                    value={bridalSuites}
                    onChange={(e) => setBridalSuites(Number(e.target.value))}
                    className="w-full bg-obsidian-950 border border-gold-500/30 rounded-xl p-3 text-ivory-100 text-xs outline-none focus:border-gold-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-ivory-100/70 font-semibold mb-1">Stay Duration ({roomNights} Nights)</label>
                  <input 
                    type="number" 
                    value={roomNights}
                    onChange={(e) => setRoomNights(Number(e.target.value))}
                    className="w-full bg-obsidian-950 border border-gold-500/30 rounded-xl p-3 text-ivory-100 text-xs outline-none focus:border-gold-400"
                  />
                </div>
                <div>
                  <label className="block text-ivory-100/70 font-semibold mb-1">Valet Parking Cars ({expectedCars})</label>
                  <input 
                    type="number" 
                    value={expectedCars}
                    onChange={(e) => setExpectedCars(Number(e.target.value))}
                    className="w-full bg-obsidian-950 border border-gold-500/30 rounded-xl p-3 text-ivory-100 text-xs outline-none focus:border-gold-400"
                  />
                </div>
              </div>
            </div>

            {/* Computed Rooms Output */}
            <div className="lg:col-span-5 p-6 rounded-2xl bg-obsidian-950 border border-gold-500/30 shadow-gold-glow space-y-4">
              <h4 className="font-serif text-xl font-bold text-gold-400 border-b border-gold-500/20 pb-2">
                Rooms & Logistics Summary
              </h4>

              <div className="space-y-2 text-ivory-100/80">
                <div className="flex justify-between">
                  <span>Deluxe Guest Rooms ({deluxeRooms} x {roomNights} nights):</span>
                  <span className="font-mono font-bold">₹{totalDeluxeCost.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span>Bridal Suites ({bridalSuites} x {roomNights} nights):</span>
                  <span className="font-mono font-bold">₹{totalBridalSuiteCost.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span>Valet Parking ({expectedCars} cars):</span>
                  <span className="font-mono font-bold">₹{valetCost.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span>Guest Transit Vans ({transitBuses} vehicles):</span>
                  <span className="font-mono font-bold">₹{busCost.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-gold-500/30 flex items-center justify-between">
                <span className="font-serif font-bold text-sm text-ivory-100">TOTAL LOGISTICS COST</span>
                <span className="font-mono font-bold text-2xl text-gold-400">
                  ₹{calculatedRoomsTotal.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
