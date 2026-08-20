import React from 'react';
import { DecorationStudio } from '../components/decoration/DecorationStudio';
import { BeforeAfterSlider } from '../components/decoration/BeforeAfterSlider';

export const Decoration: React.FC = () => {
  return (
    <div className="py-16 bg-obsidian-950 text-ivory-100 font-sans">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <DecorationStudio />
        <BeforeAfterSlider />
      </div>
    </div>
  );
};
