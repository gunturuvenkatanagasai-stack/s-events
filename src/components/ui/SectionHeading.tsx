import React from 'react';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  badge?: string;
  align?: 'left' | 'center' | 'right';
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  title,
  subtitle,
  badge,
  align = 'center',
  className = ''
}) => {
  const alignment = align === 'center' ? 'text-center' : align === 'right' ? 'text-right' : 'text-left';
  const flexAlign = align === 'center' ? 'justify-center' : align === 'right' ? 'justify-end' : 'justify-start';

  return (
    <div className={`mb-12 ${alignment} ${className}`}>
      {badge && (
        <div className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold tracking-wider text-gold-400 bg-gold-500/10 border border-gold-500/20 mb-3`}>
          <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-ping" />
          {badge.toUpperCase()}
        </div>
      )}
      <h2 className="text-3xl md:text-5xl font-serif font-bold text-ivory-100 tracking-tight leading-tight">
        {title}
      </h2>
      <div className={`flex items-center ${flexAlign} gap-3 my-3`}>
        <div className="w-12 h-px bg-gradient-to-r from-transparent via-gold-500 to-transparent" />
        <div className="w-2 h-2 rotate-45 border border-gold-400 bg-gold-500/20" />
        <div className="w-12 h-px bg-gradient-to-r from-transparent via-gold-500 to-transparent" />
      </div>
      {subtitle && (
        <p className="max-w-2xl mx-auto text-ivory-100/70 text-sm md:text-base leading-relaxed font-sans">
          {subtitle}
        </p>
      )}
    </div>
  );
};
