import React, { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Heart, QrCode, Ticket, Users, FileText, Calendar, Trash2, Plus, Printer, Sparkles } from 'lucide-react';
import { useWishlistContext } from '../../context/WishlistContext';
import { useBookingContext } from '../../context/BookingContext';
import { SectionHeading } from '../ui/SectionHeading';
import { QuotationPDFModal } from '../modals/QuotationPDFModal';
import { SavedQuote } from '../../context/BookingContext';

export const CustomerDashboardModule: React.FC = () => {
  const { wishlist, removeFromWishlist } = useWishlistContext();
  const { savedQuotes, guests, addGuest, removeGuest, eventCountdownDate } = useBookingContext();

  const [activeTab, setActiveTab] = useState<'quotes' | 'wishlist' | 'guests' | 'invitation' | 'pass'>('quotes');
  const [selectedQuoteForPdf, setSelectedQuoteForPdf] = useState<SavedQuote | null>(null);

  // New Guest Form State
  const [newGuestName, setNewGuestName] = useState('');
  const [newGuestPhone, setNewGuestPhone] = useState('');
  const [newGuestCategory, setNewGuestCategory] = useState<'VIP' | 'Family' | 'Friends' | 'Colleagues'>('Family');

  const handleAddGuestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGuestName) return;
    addGuest({
      name: newGuestName,
      phone: newGuestPhone || '9876543210',
      category: newGuestCategory,
      rsvpStatus: 'Attending',
      plusOne: 1,
      dietaryPref: 'Veg'
    });
    setNewGuestName('');
    setNewGuestPhone('');
  };

  return (
    <div className="py-12 px-4 md:px-6 bg-obsidian-900 rounded-3xl border border-gold-500/30 shadow-luxury my-12 font-sans text-xs">
      
      <SectionHeading
        badge="CUSTOMER PORTAL"
        title="My Event Dashboard & Guest Pass Portal"
        subtitle="Manage saved quotes, wishlist, guest RSVP list, digital invitation templates & event pass QR codes."
      />

      {/* Tabs Bar */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-8 pb-4 border-b border-gold-500/20">
        {[
          { id: 'quotes', label: `Saved Quotes (${savedQuotes.length})`, icon: FileText },
          { id: 'wishlist', label: `Wishlist (${wishlist.length})`, icon: Heart },
          { id: 'guests', label: `Guest List (${guests.length})`, icon: Users },
          { id: 'invitation', label: 'Digital Invitation', icon: QrCode },
          { id: 'pass', label: 'Event Entry Pass', icon: Ticket },
        ].map(tab => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2.5 rounded-xl border font-semibold transition flex items-center gap-2 ${
                activeTab === tab.id 
                  ? 'border-gold-500 bg-gold-500/20 text-gold-300 shadow-gold-glow' 
                  : 'border-gold-500/10 bg-obsidian-800 text-ivory-100/70 hover:border-gold-500/30'
              }`}
            >
              <Icon className="w-4 h-4 text-gold-400" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Saved Quotes */}
      {activeTab === 'quotes' && (
        <div className="space-y-4 animate-fadeIn">
          {savedQuotes.length === 0 ? (
            <div className="py-12 text-center text-ivory-100/50">
              No saved quotes yet. Complete the 7-Step Booking Wizard to generate an estimated quotation draft.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {savedQuotes.map(quote => (
                <div key={quote.id} className="p-5 rounded-2xl bg-obsidian-800 border border-gold-500/20 space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-mono text-xs font-bold text-gold-400">{quote.referenceCode}</div>
                      <div className="font-serif font-bold text-base text-ivory-100 mt-0.5">{quote.eventType}</div>
                      <div className="text-[11px] text-ivory-100/60">{quote.branchName} ({quote.venueName})</div>
                    </div>
                    <div className="font-mono text-sm font-bold text-gold-300">₹{quote.grandTotal.toLocaleString('en-IN')}</div>
                  </div>
                  <div className="flex items-center gap-2 pt-2 border-t border-gold-500/10">
                    <button
                      onClick={() => setSelectedQuoteForPdf(quote)}
                      className="flex-1 py-2 rounded-xl bg-gold-500 text-obsidian-900 font-bold text-xs uppercase flex items-center justify-center gap-1.5"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>View PDF</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Wishlist */}
      {activeTab === 'wishlist' && (
        <div className="animate-fadeIn">
          {wishlist.length === 0 ? (
            <div className="py-12 text-center text-ivory-100/50">
              Your wishlist is empty. Click the heart icon on any venue or package card to save it here.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {wishlist.map(item => (
                <div key={item.id} className="p-4 rounded-2xl bg-obsidian-800 border border-gold-500/20 space-y-2 relative group">
                  <img src={item.image} alt={item.title} className="w-full h-32 object-cover rounded-xl" />
                  <div className="font-bold text-ivory-100">{item.title}</div>
                  {item.subtitle && <div className="text-[10px] text-ivory-100/60">{item.subtitle}</div>}
                  <button
                    onClick={() => removeFromWishlist(item.id)}
                    className="absolute top-2 right-2 p-1.5 rounded-full bg-obsidian-900/80 text-red-400 hover:bg-red-500 hover:text-white transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 3: Guest Management */}
      {activeTab === 'guests' && (
        <div className="space-y-6 animate-fadeIn">
          {/* Add Guest Form */}
          <form onSubmit={handleAddGuestSubmit} className="p-4 rounded-2xl bg-obsidian-800 border border-gold-500/20 flex flex-wrap gap-3 items-end">
            <div className="flex-1 min-w-[160px]">
              <label className="block text-[11px] text-gold-400 font-semibold mb-1">Guest Name</label>
              <input
                type="text"
                placeholder="e.g. Ananya Sharma"
                value={newGuestName}
                onChange={(e) => setNewGuestName(e.target.value)}
                className="w-full bg-obsidian-950 border border-gold-500/20 rounded-xl p-2.5 text-ivory-100 outline-none"
              />
            </div>
            <div className="w-32">
              <label className="block text-[11px] text-gold-400 font-semibold mb-1">Category</label>
              <select
                value={newGuestCategory}
                onChange={(e) => setNewGuestCategory(e.target.value as any)}
                className="w-full bg-obsidian-950 border border-gold-500/20 rounded-xl p-2.5 text-ivory-100 outline-none"
              >
                <option value="VIP">VIP</option>
                <option value="Family">Family</option>
                <option value="Friends">Friends</option>
                <option value="Colleagues">Colleagues</option>
              </select>
            </div>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-gold-500 text-obsidian-900 font-bold uppercase flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Add Guest</span>
            </button>
          </form>

          {/* Guest List Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gold-500/20 text-gold-400 text-[11px]">
                  <th className="py-2">Guest Name</th>
                  <th className="py-2">Category</th>
                  <th className="py-2">RSVP Status</th>
                  <th className="py-2 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gold-500/10 text-ivory-100/80">
                {guests.map(g => (
                  <tr key={g.id}>
                    <td className="py-2.5 font-bold">{g.name}</td>
                    <td className="py-2.5">{g.category}</td>
                    <td className="py-2.5 text-green-400 font-semibold">{g.rsvpStatus}</td>
                    <td className="py-2.5 text-right">
                      <button onClick={() => removeGuest(g.id)} className="text-red-400 hover:underline">
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 4: Digital Invitation Preview & QR */}
      {activeTab === 'invitation' && (
        <div className="max-w-md mx-auto p-8 rounded-3xl bg-gradient-to-b from-obsidian-950 via-obsidian-900 to-obsidian-950 border-2 border-gold-500/50 shadow-gold-glow text-center space-y-4 animate-fadeIn">
          <Sparkles className="w-8 h-8 text-gold-400 mx-auto" />
          <div className="text-[10px] tracking-widest text-gold-400 uppercase font-bold">DIGITAL INVITATION CARD</div>
          <h3 className="font-serif text-2xl font-bold text-ivory-100">You Are Cordially Invited</h3>
          <p className="text-xs text-gold-300 font-serif italic">To the Royal Celebration at S EVENTS Palace</p>
          <div className="py-2 text-xs font-mono text-ivory-100/80">Date: {eventCountdownDate}</div>
          
          <div className="p-4 rounded-2xl bg-white inline-block shadow-luxury mx-auto">
            <QRCodeSVG value={`https://sevents.com/pass?date=${eventCountdownDate}`} size={140} />
          </div>

          <p className="text-[10px] text-ivory-100/60">Scan QR code at Gachibowli / Marathahalli / AP entrance for VIP pass entry.</p>
        </div>
      )}

      {/* Tab 5: Event Entry Pass */}
      {activeTab === 'pass' && (
        <div className="max-w-md mx-auto p-6 rounded-3xl bg-obsidian-950 border border-gold-500/40 shadow-luxury text-center space-y-4 animate-fadeIn">
          <div className="text-xs font-bold text-gold-400 uppercase tracking-widest">VIP EVENT ENTRY PASS</div>
          <div className="p-4 rounded-2xl bg-obsidian-900 border border-gold-500/20 text-left space-y-2">
            <div className="text-gold-400 font-bold">Pass Holder: VIP Family Guest</div>
            <div className="text-[11px] text-ivory-100/70">Access: Grand Nizam Ballroom & Dining Hall</div>
            <div className="text-[11px] font-mono text-gold-300">Pass Code: SEV-VIP-2026</div>
          </div>
          <button onClick={() => window.print()} className="w-full py-3 rounded-xl bg-gold-500 text-obsidian-900 font-bold text-xs uppercase flex items-center justify-center gap-2">
            <Printer className="w-4 h-4" />
            <span>Print Entry Pass</span>
          </button>
        </div>
      )}

      {/* PDF Modal */}
      <QuotationPDFModal
        quote={selectedQuoteForPdf}
        isOpen={!!selectedQuoteForPdf}
        onClose={() => setSelectedQuoteForPdf(null)}
      />

    </div>
  );
};
