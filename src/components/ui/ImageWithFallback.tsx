import React, { useState } from 'react';
import { ImageOff, Sparkles } from 'lucide-react';

interface ImageWithFallbackProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  fallbackText?: string;
  className?: string;
}

export const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({
  src,
  alt,
  fallbackText = "S EVENTS Visual Asset",
  className = "",
  ...props
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div 
        className={`w-full h-full min-h-[220px] bg-gradient-to-br from-obsidian-900 via-obsidian-950 to-burgundy-950/40 border border-gold-500/20 rounded-2xl flex flex-col items-center justify-center p-6 text-center text-ivory-100/60 relative overflow-hidden ${className}`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gold-500/10 via-transparent to-transparent pointer-events-none" />
        <div className="w-12 h-12 rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400 mb-3 shadow-gold-glow">
          <Sparkles className="w-6 h-6 animate-pulse" />
        </div>
        <div className="font-serif font-bold text-sm text-gold-300 tracking-wide">S EVENTS</div>
        <div className="text-xs text-ivory-100/50 mt-1 max-w-[200px] truncate">{alt || fallbackText}</div>
        <div className="text-[10px] text-gold-400/60 uppercase font-mono mt-2 tracking-widest">Real Photography</div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setHasError(true)}
      loading="lazy"
      className={className}
      {...props}
    />
  );
};
