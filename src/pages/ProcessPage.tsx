import React from 'react';
import { WorkflowSection } from '../components/WorkflowSection';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { BookCover3D } from '../components/BookCover3D';
import { QuoteCalculator } from '../components/QuoteCalculator';
import { FaqSection } from '../components/FaqSection';

interface PageProps { onOpenBooking: () => void; }

export const ProcessPage: React.FC<PageProps> = ({ onOpenBooking }) => {
  return (
    <div className="pt-20 bg-[#0c0d0e] text-[#e5e5e7]">
      <WorkflowSection />
      <BeforeAfterSlider />
      <BookCover3D />
      <QuoteCalculator onProceedWithQuote={() => onOpenBooking()} />
      <FaqSection />
    </div>
  );
};
