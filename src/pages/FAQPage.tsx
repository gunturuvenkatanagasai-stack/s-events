import React, { useState } from 'react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { faqData } from '../data/faq';
import { ChevronDown, Search, Bot, HelpCircle } from 'lucide-react';
import { FAQAssistantModal } from '../components/modals/FAQAssistantModal';

export const FAQPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [openFaqId, setOpenFaqId] = useState<string | null>(faqData[0].id);
  const [isBotOpen, setIsBotOpen] = useState(false);

  const categories = ['All', 'General', 'Booking & Payments', 'Venues & Facilities', 'Catering & Menu', 'Decor & Styling'];

  const filteredFaqs = faqData.filter(faq => {
    const matchesCat = activeCategory === 'All' || faq.category === activeCategory;
    const matchesQuery = !searchQuery || 
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <div className="py-16 bg-obsidian-950 text-ivory-100 font-sans">
      <div className="max-w-4xl mx-auto px-4 md:px-6">
        
        <SectionHeading
          badge="KNOWLEDGEBASE"
          title="40+ Frequently Asked Questions"
          subtitle="Everything you need to know about booking, venue rules, catering tastings, and advance payment schedules."
        />

        {/* FAQ Bot Assistant Banner */}
        <div className="mb-8 p-6 rounded-3xl bg-gradient-to-r from-gold-600/10 via-gold-500/20 to-gold-600/10 border border-gold-500/30 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gold-500/20 text-gold-400 flex items-center justify-center border border-gold-500/40">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <div className="font-serif font-bold text-base text-ivory-100">Smart FAQ Assistant Bot</div>
              <div className="text-xs text-gold-400">Ask questions in plain English or Telugu keywords</div>
            </div>
          </div>
          <button
            onClick={() => setIsBotOpen(true)}
            className="px-5 py-2.5 rounded-xl bg-gold-500 text-obsidian-900 font-bold text-xs uppercase shadow-gold-glow hover:bg-gold-400 transition"
          >
            Launch Assistant
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative mb-8">
          <Search className="w-5 h-5 text-gold-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search FAQs (e.g. 'parking', 'biryani', 'advance', 'rooms')..."
            className="w-full bg-obsidian-900 border border-gold-500/20 rounded-2xl pl-12 pr-4 py-3.5 text-xs text-ivory-100 outline-none focus:border-gold-400 placeholder:text-ivory-100/40"
          />
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2 mb-8 text-xs">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl border font-semibold transition ${
                activeCategory === cat ? 'border-gold-500 bg-gold-500/20 text-gold-300' : 'border-gold-500/10 bg-obsidian-900 text-ivory-100/70'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {filteredFaqs.map(faq => {
            const isOpen = openFaqId === faq.id;
            return (
              <div 
                key={faq.id}
                className="rounded-2xl bg-obsidian-900 border border-gold-500/15 overflow-hidden transition"
              >
                <button
                  onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                  className="w-full p-4 text-left font-serif font-bold text-sm text-ivory-100 flex items-center justify-between gap-4 hover:text-gold-300"
                >
                  <span>{faq.question}</span>
                  <ChevronDown className={`w-4 h-4 text-gold-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 text-xs text-ivory-100/80 leading-relaxed border-t border-gold-500/10 pt-3">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bot Modal */}
        <FAQAssistantModal isOpen={isBotOpen} onClose={() => setIsBotOpen(false)} />

      </div>
    </div>
  );
};
