import React, { useState, useEffect } from 'react';
import { ShieldCheck, X } from 'lucide-react';

export const CookieConsent: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('sevents_cookie_consent');
    if (!consent) {
      setIsVisible(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('sevents_cookie_consent', 'accepted');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-16 sm:bottom-6 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-md z-50 p-4 rounded-2xl bg-obsidian-900/95 border border-gold-500/30 shadow-luxury backdrop-blur-xl animate-slideUp text-xs">
      <div className="flex items-start gap-3">
        <ShieldCheck className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
        <div className="flex-1">
          <h4 className="font-serif font-bold text-ivory-100 mb-1">Privacy & Preference Notice</h4>
          <p className="text-ivory-100/70 text-[11px] leading-relaxed mb-3">
            S EVENTS uses browser local storage to save your wishlist, customized event quotes, countdown timers, and planner checklists locally on your device.
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={handleAccept}
              className="px-4 py-1.5 rounded-lg bg-gold-500 text-obsidian-900 font-bold text-xs hover:bg-gold-400 transition"
            >
              Accept Preferences
            </button>
            <button
              onClick={() => setIsVisible(false)}
              className="px-3 py-1.5 text-ivory-100/60 hover:text-ivory-100 transition"
            >
              Dismiss
            </button>
          </div>
        </div>
        <button onClick={() => setIsVisible(false)} className="text-ivory-100/40 hover:text-ivory-100">
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
