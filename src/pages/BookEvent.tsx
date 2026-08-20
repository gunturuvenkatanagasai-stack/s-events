import React from 'react';
import { StepBookingWizard } from '../components/booking/StepBookingWizard';

export const BookEvent: React.FC = () => {
  return (
    <div className="py-16 bg-obsidian-950 text-ivory-100 font-sans">
      <StepBookingWizard />
    </div>
  );
};
