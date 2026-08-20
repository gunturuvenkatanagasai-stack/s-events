import React, { useState } from 'react';
import { MessageSquare, X, Send, Bot, User, Sparkles, Phone } from 'lucide-react';
import { faqData } from '../../data/faq';
import { siteConfig } from '../../data/site';

interface Message {
  sender: 'user' | 'bot';
  text: string;
  matchedFaq?: typeof faqData[0];
}

interface FAQAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FAQAssistantModal: React.FC<FAQAssistantModalProps> = ({ isOpen, onClose }) => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'bot',
      text: `Hello! I am the S EVENTS Assistant. Ask me anything about our venues in Gachibowli, Marathahalli, or AP, catering menus, Founder Arjun Palaparthi, parking, or advance payments.`
    }
  ]);

  if (!isOpen) return null;

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg = input.trim();
    setMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
    setInput('');

    // Keyword matching logic against local faqData
    setTimeout(() => {
      const lower = userMsg.toLowerCase();
      const match = faqData.find(f => 
        f.keywords.some(k => lower.includes(k.toLowerCase())) ||
        f.question.toLowerCase().includes(lower)
      );

      if (match) {
        setMessages(prev => [
          ...prev, 
          { 
            sender: 'bot', 
            text: match.answer, 
            matchedFaq: match 
          }
        ]);
      } else {
        setMessages(prev => [
          ...prev, 
          { 
            sender: 'bot', 
            text: `I couldn't find an exact match in our local knowledge base. You can directly call Founder Arjun Palaparthi & team at +91 ${siteConfig.contact.phone} or email ${siteConfig.contact.email}.` 
          }
        ]);
      }
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 bg-obsidian-950/90 backdrop-blur-xl flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
      <div className="w-full max-w-xl bg-obsidian-900 border border-gold-500/30 rounded-3xl shadow-luxury overflow-hidden flex flex-col h-[600px] max-h-[85vh]">
        
        {/* Header */}
        <div className="p-4 bg-obsidian-950 border-b border-gold-500/20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-bold text-ivory-100">SMART FAQ ASSISTANT</h3>
              <p className="text-[10px] text-gold-400">Instant Local Knowledge Bot</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 rounded-full text-ivory-100/50 hover:text-ivory-100">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Message History */}
        <div className="flex-1 p-4 overflow-y-auto space-y-4 font-sans text-xs">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex items-start gap-2.5 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                msg.sender === 'user' ? 'bg-gold-500 text-obsidian-900 font-bold' : 'bg-obsidian-800 text-gold-400 border border-gold-500/20'
              }`}>
                {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>
              <div className={`max-w-[80%] p-3 rounded-2xl ${
                msg.sender === 'user' 
                  ? 'bg-gold-500 text-obsidian-900 font-medium rounded-tr-none' 
                  : 'bg-obsidian-800 text-ivory-100 border border-gold-500/10 rounded-tl-none'
              }`}>
                <p className="leading-relaxed">{msg.text}</p>
                {msg.matchedFaq && (
                  <div className="mt-2 pt-2 border-t border-gold-500/20 text-[10px] text-gold-300 font-semibold">
                    Category: {msg.matchedFaq.category}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-3 bg-obsidian-950 border-t border-gold-500/20 flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type your question (e.g. 'Do you have parking?')..."
            className="flex-1 bg-obsidian-800 border border-gold-500/20 rounded-xl px-4 py-2.5 text-xs text-ivory-100 outline-none focus:border-gold-400 placeholder:text-ivory-100/40"
          />
          <button
            onClick={handleSend}
            className="p-2.5 rounded-xl bg-gold-500 text-obsidian-900 hover:bg-gold-400 transition"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
