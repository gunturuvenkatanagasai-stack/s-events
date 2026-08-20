import React, { useState } from 'react';
import { 
  Sparkles, 
  Check, 
  ArrowRight, 
  ArrowLeft, 
  Building2, 
  Calendar, 
  User, 
  Phone, 
  Mail, 
  Printer, 
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { branchesData } from '../../data/branches';
import { venuesData } from '../../data/venues';
import { packagesData } from '../../data/packages';
import { useBookingContext, SavedQuote } from '../../context/BookingContext';
import { QuotationPDFModal } from '../modals/QuotationPDFModal';
import { siteConfig } from '../../data/site';

export const StepBookingWizard: React.FC = () => {
  const { currentBooking, updateBooking, saveQuote } = useBookingContext();

  const [step, setStep] = useState(1);
  const [eventType, setEventType] = useState(currentBooking.eventType || 'Royal Luxury Weddings');
  const [eventDate, setEventDate] = useState(currentBooking.eventDate || '2026-11-28');
  const [guestCount, setGuestCount] = useState(currentBooking.guestCount || 500);
  
  const [branchId, setBranchId] = useState(currentBooking.branchId || 'hyderabad-gachibowli');
  const [venueId, setVenueId] = useState(currentBooking.venueId || 'royal-gachibowli-ballroom');
  const [packageId, setPackageId] = useState('gold-package');

  const [customerName, setCustomerName] = useState(currentBooking.customerName || '');
  const [phone, setPhone] = useState(currentBooking.phone || '');
  const [whatsapp, setWhatsapp] = useState(currentBooking.whatsapp || '');
  const [email, setEmail] = useState(currentBooking.email || '');
  const [specialRequests, setSpecialRequests] = useState('');

  const [confirmedQuote, setConfirmedQuote] = useState<SavedQuote | null>(null);
  const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);

  // Selected Data Resolvers
  const selectedBranch = branchesData.find(b => b.id === branchId) || branchesData[0];
  const selectedVenue = venuesData.find(v => v.id === venueId) || venuesData[0];
  const selectedPackage = packagesData.find(p => p.id === packageId) || packagesData[0];

  // Price Math
  const subtotal = selectedPackage.startingPrice + (guestCount > 500 ? (guestCount - 500) * 750 : 0);
  const discountAmount = Math.round(subtotal * 0.05);
  const gstAmount = Math.round((subtotal - discountAmount) * 0.18);
  const grandTotal = subtotal - discountAmount + gstAmount;
  const advanceAmount = Math.round(grandTotal * 0.25);
  const remainingAmount = grandTotal - advanceAmount;

  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !phone) {
      alert("Please enter customer name and phone number.");
      return;
    }

    const refCode = `SEV-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const newQuote: SavedQuote = {
      id: `quote_${Date.now()}`,
      referenceCode: refCode,
      createdAt: new Date().toLocaleDateString('en-IN'),
      eventType,
      branchName: selectedBranch.name,
      venueName: selectedVenue.name,
      guestCount,
      customerName,
      phone,
      subtotal,
      gstAmount,
      discountAmount,
      grandTotal,
      advanceAmount,
      remainingAmount
    };

    saveQuote(newQuote);
    setConfirmedQuote(newQuote);
    setStep(7);
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-4 md:px-6 font-sans text-xs">
      
      {/* Wizard Progress Steps Header */}
      <div className="mb-10 p-4 rounded-2xl bg-obsidian-900 border border-gold-500/20 flex items-center justify-between overflow-x-auto gap-2">
        {[
          { num: 1, label: 'Event' },
          { num: 2, label: 'Venue' },
          { num: 3, label: 'Package' },
          { num: 4, label: 'Catering' },
          { num: 5, label: 'Contact' },
          { num: 6, label: 'Review' },
          { num: 7, label: 'Confirmation' },
        ].map(s => (
          <div key={s.num} className="flex items-center gap-1.5 shrink-0">
            <div className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs ${
              step >= s.num ? 'bg-gold-500 text-obsidian-900 font-mono shadow-gold-glow' : 'bg-obsidian-800 text-ivory-100/40 border border-gold-500/10'
            }`}>
              {step > s.num ? <Check className="w-4 h-4" /> : s.num}
            </div>
            <span className={`text-[11px] font-semibold ${step >= s.num ? 'text-gold-300' : 'text-ivory-100/40'}`}>
              {s.label}
            </span>
            {s.num < 7 && <span className="text-gold-500/20 ml-1">•</span>}
          </div>
        ))}
      </div>

      {/* Step 1: Event Details */}
      {step === 1 && (
        <div className="p-8 rounded-3xl bg-obsidian-900 border border-gold-500/30 shadow-luxury space-y-6 animate-fadeIn">
          <div className="border-b border-gold-500/20 pb-4">
            <h3 className="font-serif text-2xl font-bold text-ivory-100">Step 1: Event Specifications</h3>
            <p className="text-ivory-100/60 mt-1">Select your celebration category, date, and guest count.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-gold-400 font-semibold mb-2">Event Category</label>
              <select
                value={eventType}
                onChange={(e) => setEventType(e.target.value)}
                className="w-full bg-obsidian-800 border border-gold-500/20 rounded-xl p-3 text-ivory-100 outline-none focus:border-gold-400"
              >
                <option value="Royal Luxury Weddings">Royal Luxury Wedding</option>
                <option value="Grand Receptions">Grand Reception</option>
                <option value="Birthday & Milestone Parties">Birthday & Milestone Party</option>
                <option value="Corporate Galas & Seminars">Corporate Gala Summit</option>
                <option value="Haldi, Mehendi & Sangeet Nights">Haldi, Mehendi & Sangeet</option>
              </select>
            </div>

            <div>
              <label className="block text-gold-400 font-semibold mb-2">Target Event Date</label>
              <input
                type="date"
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
                className="w-full bg-obsidian-800 border border-gold-500/20 rounded-xl p-3 text-ivory-100 font-mono outline-none"
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between font-semibold mb-2">
              <span className="text-ivory-100/70">Estimated Guest Count:</span>
              <span className="text-gold-400 font-mono text-sm">{guestCount} Guests</span>
            </div>
            <input 
              type="range"
              min="100"
              max="3000"
              step="50"
              value={guestCount}
              onChange={(e) => setGuestCount(Number(e.target.value))}
              className="w-full accent-gold-500 cursor-pointer"
            />
          </div>

          <button
            onClick={() => setStep(2)}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-gold-600 via-gold-500 to-gold-400 text-obsidian-900 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-gold-glow"
          >
            <span>Proceed to Select Venue</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Step 2: Branch & Venue */}
      {step === 2 && (
        <div className="p-8 rounded-3xl bg-obsidian-900 border border-gold-500/30 shadow-luxury space-y-6 animate-fadeIn">
          <div className="border-b border-gold-500/20 pb-4">
            <h3 className="font-serif text-2xl font-bold text-ivory-100">Step 2: Select Branch & Venue</h3>
            <p className="text-ivory-100/60 mt-1">Choose between Gachibowli, Marathahalli, or AP Palace.</p>
          </div>

          <div>
            <label className="block text-gold-400 font-semibold mb-2">Flagship Branch</label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {branchesData.map(b => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setBranchId(b.id)}
                  className={`p-4 rounded-2xl border text-left transition ${
                    branchId === b.id ? 'border-gold-500 bg-gold-500/15 text-gold-300 shadow-gold-glow' : 'border-gold-500/10 bg-obsidian-800'
                  }`}
                >
                  <div className="font-serif font-bold text-sm text-ivory-100">{b.name}</div>
                  <div className="text-[10px] text-ivory-100/60 mt-1">{b.city}</div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-gold-400 font-semibold mb-2">Available Halls in Branch</label>
            <div className="space-y-3">
              {venuesData.filter(v => v.branchId === branchId).map(v => (
                <div
                  key={v.id}
                  onClick={() => setVenueId(v.id)}
                  className={`p-4 rounded-2xl border cursor-pointer transition flex items-center justify-between ${
                    venueId === v.id ? 'border-gold-500 bg-gold-500/15 text-gold-300' : 'border-gold-500/10 bg-obsidian-800'
                  }`}
                >
                  <div>
                    <div className="font-bold text-sm text-ivory-100">{v.name}</div>
                    <div className="text-[11px] text-ivory-100/60">{v.type} • {v.capacity.max} Max Capacity</div>
                  </div>
                  <div className="font-mono text-xs font-bold text-gold-400">Starting ₹{v.pricing.startingPrice.toLocaleString()}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button onClick={() => setStep(1)} className="px-5 py-3 rounded-xl border border-gold-500/20 text-ivory-100">Back</button>
            <button
              onClick={() => setStep(3)}
              className="flex-1 py-3.5 rounded-xl bg-gradient-to-r from-gold-600 via-gold-500 to-gold-400 text-obsidian-900 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-gold-glow"
            >
              <span>Proceed to Select Package</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Package */}
      {step === 3 && (
        <div className="p-8 rounded-3xl bg-obsidian-900 border border-gold-500/30 shadow-luxury space-y-6 animate-fadeIn">
          <div className="border-b border-gold-500/20 pb-4">
            <h3 className="font-serif text-2xl font-bold text-ivory-100">Step 3: Select Package Tier</h3>
            <p className="text-ivory-100/60 mt-1">Select from Silver, Gold, Diamond, or Platinum tiers.</p>
          </div>

          <div className="space-y-3">
            {packagesData.map(pkg => (
              <div
                key={pkg.id}
                onClick={() => setPackageId(pkg.id)}
                className={`p-4 rounded-2xl border cursor-pointer transition flex items-center justify-between ${
                  packageId === pkg.id ? 'border-gold-500 bg-gold-500/15 text-gold-300 shadow-gold-glow' : 'border-gold-500/10 bg-obsidian-800'
                }`}
              >
                <div>
                  <div className="font-bold text-sm text-ivory-100">{pkg.name}</div>
                  <div className="text-[11px] text-ivory-100/60">{pkg.tagline}</div>
                </div>
                <div className="font-mono text-xs font-bold text-gold-400">Starting ₹{pkg.startingPrice.toLocaleString()}</div>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button onClick={() => setStep(2)} className="px-5 py-3 rounded-xl border border-gold-500/20 text-ivory-100">Back</button>
            <button
              onClick={() => setStep(4)}
              className="flex-1 py-3.5 rounded-xl bg-gradient-to-r from-gold-600 via-gold-500 to-gold-400 text-obsidian-900 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-gold-glow"
            >
              <span>Proceed to Catering Preferences</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Step 4: Catering & Decor */}
      {step === 4 && (
        <div className="p-8 rounded-3xl bg-obsidian-900 border border-gold-500/30 shadow-luxury space-y-6 animate-fadeIn">
          <div className="border-b border-gold-500/20 pb-4">
            <h3 className="font-serif text-2xl font-bold text-ivory-100">Step 4: Catering & Decor Notes</h3>
            <p className="text-ivory-100/60 mt-1">Specify special dietary requirements & stage flower colors.</p>
          </div>

          <div>
            <label className="block text-gold-400 font-semibold mb-2">Special Requests & Dietary Requirements</label>
            <textarea
              value={specialRequests}
              onChange={(e) => setSpecialRequests(e.target.value)}
              placeholder="e.g. Jain food counters, Rose flower theme, Cold pyro entry..."
              rows={3}
              className="w-full bg-obsidian-800 border border-gold-500/20 rounded-xl p-3 text-ivory-100 outline-none"
            />
          </div>

          <div className="flex items-center gap-3">
            <button onClick={() => setStep(3)} className="px-5 py-3 rounded-xl border border-gold-500/20 text-ivory-100">Back</button>
            <button
              onClick={() => setStep(5)}
              className="flex-1 py-3.5 rounded-xl bg-gradient-to-r from-gold-600 via-gold-500 to-gold-400 text-obsidian-900 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-gold-glow"
            >
              <span>Proceed to Contact Details</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Step 5: Contact Details */}
      {step === 5 && (
        <div className="p-8 rounded-3xl bg-obsidian-900 border border-gold-500/30 shadow-luxury space-y-6 animate-fadeIn">
          <div className="border-b border-gold-500/20 pb-4">
            <h3 className="font-serif text-2xl font-bold text-ivory-100">Step 5: Customer Details</h3>
            <p className="text-ivory-100/60 mt-1">Enter contact information for quotation confirmation.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-gold-400 font-semibold mb-1">Full Customer Name *</label>
              <input
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="e.g. Ramesh Varma"
                className="w-full bg-obsidian-800 border border-gold-500/20 rounded-xl p-3 text-ivory-100 outline-none"
              />
            </div>
            <div>
              <label className="block text-gold-400 font-semibold mb-1">Mobile Phone Number *</label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. 9876543210"
                className="w-full bg-obsidian-800 border border-gold-500/20 rounded-xl p-3 text-ivory-100 outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-gold-400 font-semibold mb-1">WhatsApp Number</label>
              <input
                type="tel"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="e.g. 9876543210"
                className="w-full bg-obsidian-800 border border-gold-500/20 rounded-xl p-3 text-ivory-100 outline-none"
              />
            </div>
            <div>
              <label className="block text-gold-400 font-semibold mb-1">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. ramesh@example.com"
                className="w-full bg-obsidian-800 border border-gold-500/20 rounded-xl p-3 text-ivory-100 outline-none"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button onClick={() => setStep(4)} className="px-5 py-3 rounded-xl border border-gold-500/20 text-ivory-100">Back</button>
            <button
              onClick={() => setStep(6)}
              className="flex-1 py-3.5 rounded-xl bg-gradient-to-r from-gold-600 via-gold-500 to-gold-400 text-obsidian-900 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-gold-glow"
            >
              <span>Review Quotation Summary</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Step 6: Summary Review */}
      {step === 6 && (
        <div className="p-8 rounded-3xl bg-obsidian-900 border border-gold-500/30 shadow-luxury space-y-6 animate-fadeIn">
          <div className="border-b border-gold-500/20 pb-4">
            <h3 className="font-serif text-2xl font-bold text-ivory-100">Step 6: Review & Finalize Booking Draft</h3>
            <p className="text-ivory-100/60 mt-1">Review selected parameters before generating official draft quote.</p>
          </div>

          <div className="p-4 rounded-2xl bg-obsidian-800 border border-gold-500/20 space-y-2">
            <div className="flex justify-between"><span className="text-gold-400">Customer:</span><span className="font-bold">{customerName} (+91 {phone})</span></div>
            <div className="flex justify-between"><span className="text-gold-400">Event:</span><span>{eventType} on {eventDate}</span></div>
            <div className="flex justify-between"><span className="text-gold-400">Venue:</span><span>{selectedVenue.name} ({selectedBranch.name})</span></div>
            <div className="flex justify-between"><span className="text-gold-400">Package:</span><span>{selectedPackage.name}</span></div>
            <div className="flex justify-between"><span className="text-gold-400">Grand Total Estimated:</span><span className="font-mono text-base font-bold text-gold-300">₹{grandTotal.toLocaleString('en-IN')}</span></div>
          </div>

          <div className="flex items-center gap-3">
            <button onClick={() => setStep(5)} className="px-5 py-3 rounded-xl border border-gold-500/20 text-ivory-100">Back</button>
            <button
              onClick={handleFinalSubmit}
              className="flex-1 py-3.5 rounded-xl bg-gradient-to-r from-gold-600 via-gold-500 to-gold-400 text-obsidian-900 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-gold-glow"
            >
              <Sparkles className="w-4 h-4" />
              <span>Confirm & Generate Reference Code</span>
            </button>
          </div>
        </div>
      )}

      {/* Step 7: Confirmation Screen */}
      {step === 7 && confirmedQuote && (
        <div className="p-8 rounded-3xl bg-obsidian-900 border-2 border-gold-500/50 shadow-gold-glow text-center space-y-6 animate-fadeIn">
          <div className="w-16 h-16 rounded-full bg-gold-500/20 border border-gold-500 flex items-center justify-center text-gold-400 mx-auto shadow-gold-glow">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <h3 className="font-serif text-3xl font-bold text-ivory-100">
            Booking Draft Confirmed!
          </h3>

          <div className="inline-block px-4 py-2 rounded-xl bg-obsidian-800 border border-gold-500/30 text-gold-400 font-mono font-bold text-base">
            Reference ID: {confirmedQuote.referenceCode}
          </div>

          <p className="text-xs text-ivory-100/80 max-w-md mx-auto">
            Your estimated quotation draft has been saved locally. Founder <strong>Arjun Palaparthi</strong> and the S EVENTS team (+91 {siteConfig.contact.phone}) will contact you shortly.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button
              onClick={() => setIsPdfModalOpen(true)}
              className="px-6 py-3 rounded-xl bg-gold-500 text-obsidian-900 font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-gold-glow hover:bg-gold-400 transition"
            >
              <Printer className="w-4 h-4" />
              <span>Download PDF Quotation</span>
            </button>
            <a
              href={`https://wa.me/91${siteConfig.contact.whatsapp}?text=${encodeURIComponent(
                `*S EVENTS — Booking Inquiry Confirmation*\n\n` +
                `👑 *Reference ID*: ${confirmedQuote.referenceCode}\n` +
                `👤 *Customer*: ${confirmedQuote.customerName} (+91 ${confirmedQuote.phone})\n` +
                `🎉 *Event*: ${confirmedQuote.eventType}\n` +
                `📍 *Branch*: ${confirmedQuote.branchName}\n` +
                `🏰 *Venue*: ${confirmedQuote.venueName}\n` +
                `👥 *Guest Count*: ${confirmedQuote.guestCount} Guests\n` +
                `💰 *Estimated Total*: ₹${confirmedQuote.grandTotal.toLocaleString('en-IN')}\n` +
                `💵 *Advance (25%)*: ₹${confirmedQuote.advanceAmount.toLocaleString('en-IN')}\n` +
                `💳 *Remaining Balance*: ₹${confirmedQuote.remainingAmount.toLocaleString('en-IN')}\n\n` +
                `Hello Arjun Palaparthi sir, I have confirmed my booking draft on S EVENTS platform. Please review my quotation details.`
              )}`}
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 rounded-xl bg-green-600/20 border border-green-500/40 text-green-400 font-bold text-xs uppercase hover:bg-green-600/30 transition flex items-center gap-2"
            >
              <span>Share Details on WhatsApp</span>
            </a>
          </div>
        </div>
      )}

      {/* PDF Modal Trigger */}
      <QuotationPDFModal
        quote={confirmedQuote}
        isOpen={isPdfModalOpen}
        onClose={() => setIsPdfModalOpen(false)}
      />

    </div>
  );
};
