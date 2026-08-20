import React, { useRef } from 'react';
import { X, Printer, Download, Sparkles, CheckCircle2, ShieldAlert } from 'lucide-react';
import { SavedQuote } from '../../context/BookingContext';
import { siteConfig } from '../../data/site';

interface QuotationPDFModalProps {
  quote: SavedQuote | null;
  isOpen: boolean;
  onClose: () => void;
}

export const QuotationPDFModal: React.FC<QuotationPDFModalProps> = ({ quote, isOpen, onClose }) => {
  const printRef = useRef<HTMLDivElement>(null);

  if (!isOpen || !quote) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-obsidian-950/90 backdrop-blur-xl flex items-center justify-center p-4 overflow-y-auto animate-fadeIn print:p-0 print:bg-white">
      <div className="w-full max-w-3xl bg-obsidian-900 border border-gold-500/30 rounded-3xl shadow-luxury overflow-hidden my-6 print:border-none print:shadow-none print:bg-white print:text-black">
        
        {/* Action Header */}
        <div className="p-4 bg-obsidian-950 border-b border-gold-500/20 flex items-center justify-between print:hidden">
          <div className="flex items-center gap-2 text-gold-400 font-bold text-xs">
            <Sparkles className="w-4 h-4" />
            <span>ESTIMATED QUOTATION PREVIEW</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-gold-500 text-obsidian-900 font-bold text-xs hover:bg-gold-400 transition"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save PDF</span>
            </button>
            <button onClick={onClose} className="p-1 rounded-full text-ivory-100/50 hover:text-ivory-100">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Quotation Sheet */}
        <div ref={printRef} className="p-8 space-y-6 font-sans text-xs text-ivory-100 print:text-black print:p-6">
          
          {/* Header Branding */}
          <div className="flex items-start justify-between border-b border-gold-500/30 pb-6 print:border-gray-300">
            <div>
              <h1 className="font-serif text-3xl font-bold tracking-widest text-gold-400 print:text-black">
                S EVENTS
              </h1>
              <p className="text-[10px] tracking-widest text-ivory-100/60 uppercase print:text-gray-600">
                Luxury Event, Wedding & Catering Platform
              </p>
              <p className="text-[11px] text-ivory-100/80 mt-1 print:text-gray-800">
                Founder: <strong>{siteConfig.founder.name}</strong> • +91 {siteConfig.contact.phone}
              </p>
              <p className="text-[10px] text-ivory-100/60 print:text-gray-600">
                Email: {siteConfig.contact.email}
              </p>
            </div>
            <div className="text-right">
              <div className="inline-block px-3 py-1 rounded bg-gold-500/20 text-gold-400 font-mono font-bold text-xs border border-gold-500/30 mb-1 print:bg-gray-100 print:text-black print:border-gray-400">
                {quote.referenceCode}
              </div>
              <div className="text-[11px] text-ivory-100/60 print:text-gray-600">
                Date: {quote.createdAt}
              </div>
              <div className="text-[10px] text-gold-400 font-bold uppercase mt-1 print:text-gray-800">
                ESTIMATED QUOTATION
              </div>
            </div>
          </div>

          {/* Customer & Event Metadata */}
          <div className="grid grid-cols-2 gap-4 p-4 rounded-xl bg-obsidian-800/60 border border-gold-500/15 print:bg-gray-50 print:border-gray-300">
            <div>
              <div className="text-[10px] text-gold-400 font-bold uppercase mb-1">CLIENT DETAILS</div>
              <div className="font-bold text-sm text-ivory-100 print:text-black">{quote.customerName}</div>
              <div>Phone: +91 {quote.phone}</div>
            </div>
            <div>
              <div className="text-[10px] text-gold-400 font-bold uppercase mb-1">EVENT SUMMARY</div>
              <div className="font-bold text-sm text-ivory-100 print:text-black">{quote.eventType}</div>
              <div>Branch: {quote.branchName} ({quote.venueName})</div>
              <div>Guest Count: {quote.guestCount} Guests</div>
            </div>
          </div>

          {/* Itemized Financial Breakdown Table */}
          <div>
            <h3 className="font-serif font-bold text-gold-400 uppercase tracking-wider mb-2 text-xs">
              Itemized Cost Breakdown
            </h3>
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gold-500/30 text-gold-400 text-[11px] print:border-gray-400 print:text-black">
                  <th className="py-2">Description</th>
                  <th className="py-2 text-right">Amount (₹)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gold-500/10 text-ivory-100/80 print:divide-gray-200 print:text-black">
                <tr>
                  <td className="py-2.5">Selected Package & Venue Rental ({quote.venueName})</td>
                  <td className="py-2.5 text-right font-mono">₹{quote.subtotal.toLocaleString('en-IN')}</td>
                </tr>
                <tr>
                  <td className="py-2.5">Applicable Discount</td>
                  <td className="py-2.5 text-right font-mono text-green-400 print:text-black">- ₹{quote.discountAmount.toLocaleString('en-IN')}</td>
                </tr>
                <tr>
                  <td className="py-2.5">GST (18% Configurable Rate)</td>
                  <td className="py-2.5 text-right font-mono">₹{quote.gstAmount.toLocaleString('en-IN')}</td>
                </tr>
                <tr className="font-bold text-gold-300 text-sm print:text-black border-t-2 border-gold-500/40 print:border-gray-400">
                  <td className="py-3">Grand Total Estimated Cost</td>
                  <td className="py-3 text-right font-mono">₹{quote.grandTotal.toLocaleString('en-IN')}</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Payment Terms & Schedule */}
          <div className="grid grid-cols-2 gap-4 p-4 rounded-xl bg-gold-500/10 border border-gold-500/30 print:bg-gray-100 print:border-gray-300">
            <div>
              <div className="text-[10px] text-gold-400 font-bold uppercase">BOOKING ADVANCE (25%)</div>
              <div className="font-mono text-lg font-bold text-ivory-100 print:text-black">
                ₹{quote.advanceAmount.toLocaleString('en-IN')}
              </div>
            </div>
            <div>
              <div className="text-[10px] text-gold-400 font-bold uppercase">REMAINING BALANCE</div>
              <div className="font-mono text-lg font-bold text-ivory-100 print:text-black">
                ₹{quote.remainingAmount.toLocaleString('en-IN')}
              </div>
            </div>
          </div>

          {/* Terms & Conditions */}
          <div className="text-[10px] text-ivory-100/60 space-y-1 pt-4 border-t border-gold-500/20 print:text-gray-600 print:border-gray-300">
            <div className="font-bold text-gold-400 uppercase mb-1 flex items-center gap-1">
              <ShieldAlert className="w-3 h-3" />
              <span>Terms & Disclaimer</span>
            </div>
            <p>1. This document is an estimated quotation generated by S EVENTS frontend platform.</p>
            <p>2. Final contract locking and slot confirmation are subject to formal agreement signed with Founder Arjun Palaparthi.</p>
            <p>3. Cancellations, venue rules, and food menu alterations follow standard S EVENTS hospitality guidelines.</p>
          </div>

          {/* Signature Line */}
          <div className="flex justify-between items-end pt-8 text-[11px]">
            <div>
              <div className="w-32 border-b border-gold-500/40 mb-1 print:border-gray-400" />
              <div>Client Signature</div>
            </div>
            <div className="text-right">
              <div className="w-40 border-b border-gold-500/40 mb-1 ml-auto print:border-gray-400" />
              <div className="font-bold text-gold-400 print:text-black">Arjun Palaparthi</div>
              <div className="text-[10px] text-ivory-100/60 print:text-gray-600">Managing Director, S EVENTS</div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
