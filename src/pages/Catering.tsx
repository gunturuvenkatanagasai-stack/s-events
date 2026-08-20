import React from 'react';
import { CateringMenuBuilder } from '../components/catering/CateringMenuBuilder';
import { SectionHeading } from '../components/ui/SectionHeading';

export const Catering: React.FC = () => {
  return (
    <div className="py-16 bg-obsidian-950 text-ivory-100 font-sans">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <SectionHeading
          badge="MASTER CHEF FEASTS"
          title="Gourmet Catering & Live Food Stalls"
          subtitle="Authentic Hyderabadi Dum Biryani, South Indian Banana Leaf Feasts, Live Barbecue, and Artisanal Sweets."
        />
        <CateringMenuBuilder />
      </div>
    </div>
  );
};
