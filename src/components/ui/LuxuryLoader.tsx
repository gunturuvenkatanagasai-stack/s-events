import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LuxuryLoaderProps {
  onComplete: () => void;
}

export const LuxuryLoader: React.FC<LuxuryLoaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsDone(true);
            setTimeout(onComplete, 600);
          }, 300);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 5;
      });
    }, 120);

    return () => clearInterval(timer);
  }, [onComplete]);

  const handleSkip = () => {
    setIsDone(true);
    onComplete();
  };

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6 } }}
          className="fixed inset-0 z-[100] bg-obsidian-900 flex flex-col items-center justify-center px-4"
        >
          {/* Skip Intro Button */}
          <button
            onClick={handleSkip}
            className="absolute top-8 right-8 text-xs tracking-widest text-gold-400/70 hover:text-gold-400 border border-gold-500/20 px-4 py-2 rounded-full backdrop-blur-md transition"
          >
            SKIP INTRO &#x2715;
          </button>

          {/* S EVENTS Logo Animation */}
          <div className="relative mb-8 text-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="w-24 h-24 mx-auto mb-4 relative flex items-center justify-center rounded-full border border-gold-500/40 bg-obsidian-800/80 shadow-gold-glow"
            >
              <span className="font-serif text-4xl font-bold bg-gradient-to-r from-gold-300 via-gold-500 to-gold-600 bg-clip-text text-transparent">
                S
              </span>
            </motion.div>
            <h1 className="font-serif text-2xl md:text-3xl font-bold tracking-[0.25em] text-ivory-100 uppercase">
              S EVENTS
            </h1>
            <p className="font-sans text-xs tracking-[0.3em] text-gold-400/80 uppercase mt-1">
              Luxury Event Platform
            </p>
          </div>

          {/* Gold Progress Bar */}
          <div className="w-64 max-w-full h-1 bg-obsidian-700 rounded-full overflow-hidden relative mb-4">
            <motion.div
              className="h-full bg-gradient-to-r from-gold-600 via-gold-400 to-gold-300 shadow-gold-glow"
              style={{ width: `${progress}%` }}
              transition={{ ease: "easeOut" }}
            />
          </div>

          {/* Percentage Indicator */}
          <span className="font-mono text-xs text-gold-400 tracking-widest">
            {progress}% CRAFTING OPULENCE
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
