import React from 'react';
import { CalculatorsSuite } from '../components/calculators/CalculatorsSuite';

export const Calculators: React.FC = () => {
  return (
    <div className="py-16 bg-obsidian-950 text-ivory-100 font-sans">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <CalculatorsSuite />
      </div>
    </div>
  );
};
