import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { SectionHeading } from '../components/ui/SectionHeading';
import { siteConfig } from '../data/site';
import { Phone, Mail, Instagram, MessageCircle, MapPin, CheckCircle2, Sparkles } from 'lucide-react';
import { branchesData } from '../data/branches';

const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  phone: z.string().min(10, "Valid 10-digit phone number is required"),
  email: z.string().email("Valid email is required"),
  eventType: z.string().min(1, "Please select an event type"),
  branchId: z.string().min(1, "Please select a branch"),
  message: z.string().optional()
});

type ContactFormData = z.infer<typeof contactSchema>;

export const Contact: React.FC = () => {
  const [submittedRefCode, setSubmittedRefCode] = useState<string | null>(null);

  const { register, handleSubmit, formState: { errors }, reset } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      eventType: 'Royal Luxury Weddings',
      branchId: 'hyderabad-gachibowli'
    }
  });

  const onSubmit = (data: ContactFormData) => {
    const refCode = `SEV-INQ-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRefCode(refCode);
    reset();
  };

  return (
    <div className="py-16 bg-obsidian-950 text-ivory-100 font-sans">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        
        <SectionHeading
          badge="GET IN TOUCH"
          title="Contact S EVENTS & Arjun Palaparthi"
          subtitle="Speak with our event concierges directly or visit our flagship branches in Gachibowli, Marathahalli, and AP."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Direct Contact Cards */}
          <div className="lg:col-span-5 space-y-6 text-xs">
            
            <div className="p-6 rounded-3xl bg-obsidian-900 border border-gold-500/30 space-y-4">
              <h3 className="font-serif text-xl font-bold text-gold-400">Direct Founder Desk</h3>
              <div className="space-y-3">
                <a href={`tel:${siteConfig.contact.phone}`} className="flex items-center gap-3 text-ivory-100 hover:text-gold-300 transition">
                  <div className="w-9 h-9 rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-bold text-sm">+91 {siteConfig.contact.phone}</div>
                    <div className="text-[10px] text-ivory-100/60">Call / WhatsApp (9:00 AM – 10:00 PM)</div>
                  </div>
                </a>

                <a href={`mailto:${siteConfig.contact.email}`} className="flex items-center gap-3 text-ivory-100 hover:text-gold-300 transition">
                  <div className="w-9 h-9 rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-bold text-sm">{siteConfig.contact.email}</div>
                    <div className="text-[10px] text-ivory-100/60">Official Client Desk</div>
                  </div>
                </a>

                <a href={`https://instagram.com/${siteConfig.contact.instagram.replace('@', '')}`} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-ivory-100 hover:text-gold-300 transition">
                  <div className="w-9 h-9 rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400">
                    <Instagram className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-bold text-sm">{siteConfig.contact.instagram}</div>
                    <div className="text-[10px] text-ivory-100/60">Official Instagram Handle</div>
                  </div>
                </a>
              </div>
            </div>

            {/* Branch Addresses */}
            <div className="p-6 rounded-3xl bg-obsidian-900 border border-gold-500/30 space-y-4">
              <h3 className="font-serif text-xl font-bold text-gold-400">Our Flagship Locations</h3>
              {branchesData.map(b => (
                <div key={b.id} className="border-b border-gold-500/10 pb-3 last:border-none last:pb-0">
                  <div className="font-bold text-ivory-100">{b.name}</div>
                  <div className="text-[11px] text-gold-300 font-mono mt-0.5">{b.addressPlaceholder}</div>
                </div>
              ))}
            </div>

          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 p-8 rounded-3xl bg-obsidian-900 border border-gold-500/30 shadow-luxury">
            
            {submittedRefCode ? (
              <div className="py-12 text-center space-y-4 animate-fadeIn">
                <CheckCircle2 className="w-12 h-12 text-green-400 mx-auto" />
                <h3 className="font-serif text-2xl font-bold text-ivory-100">Inquiry Submitted!</h3>
                <div className="font-mono text-sm font-bold text-gold-400">Reference ID: {submittedRefCode}</div>
                <p className="text-xs text-ivory-100/70 max-w-sm mx-auto">
                  Thank you! Founder Arjun Palaparthi and our event concierge team will reach out to you within 2 business hours.
                </p>
                <button
                  onClick={() => setSubmittedRefCode(null)}
                  className="px-6 py-2.5 rounded-xl bg-gold-500 text-obsidian-900 font-bold text-xs uppercase"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 text-xs font-sans">
                <h3 className="font-serif text-2xl font-bold text-gold-400 mb-4">Send an Event Inquiry</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-ivory-100/70 font-semibold mb-1">Your Full Name *</label>
                    <input
                      {...register("name")}
                      placeholder="e.g. Vikram Reddy"
                      className="w-full bg-obsidian-800 border border-gold-500/20 rounded-xl p-3 text-ivory-100 outline-none"
                    />
                    {errors.name && <span className="text-red-400 text-[10px]">{errors.name.message}</span>}
                  </div>

                  <div>
                    <label className="block text-ivory-100/70 font-semibold mb-1">Mobile Phone Number *</label>
                    <input
                      {...register("phone")}
                      placeholder="e.g. 9876543210"
                      className="w-full bg-obsidian-800 border border-gold-500/20 rounded-xl p-3 text-ivory-100 outline-none"
                    />
                    {errors.phone && <span className="text-red-400 text-[10px]">{errors.phone.message}</span>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-ivory-100/70 font-semibold mb-1">Email Address *</label>
                    <input
                      {...register("email")}
                      placeholder="e.g. vikram@example.com"
                      className="w-full bg-obsidian-800 border border-gold-500/20 rounded-xl p-3 text-ivory-100 outline-none"
                    />
                    {errors.email && <span className="text-red-400 text-[10px]">{errors.email.message}</span>}
                  </div>

                  <div>
                    <label className="block text-ivory-100/70 font-semibold mb-1">Preferred Branch</label>
                    <select
                      {...register("branchId")}
                      className="w-full bg-obsidian-800 border border-gold-500/20 rounded-xl p-3 text-ivory-100 outline-none"
                    >
                      {branchesData.map(b => (
                        <option key={b.id} value={b.id}>{b.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-ivory-100/70 font-semibold mb-1">Message / Event Requirements</label>
                  <textarea
                    {...register("message")}
                    rows={4}
                    placeholder="Provide details about your guest count, venue preferences, or catering..."
                    className="w-full bg-obsidian-800 border border-gold-500/20 rounded-xl p-3 text-ivory-100 outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-gold-600 via-gold-500 to-gold-400 text-obsidian-900 font-bold text-xs uppercase tracking-wider shadow-gold-glow hover:brightness-110 transition flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Submit Inquiry to Arjun Palaparthi</span>
                </button>
              </form>
            )}

          </div>

        </div>

      </div>
    </div>
  );
};
