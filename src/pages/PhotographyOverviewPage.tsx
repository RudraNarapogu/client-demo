import React from 'react';
import { CategoryGrid } from '../components/CategoryGrid';
import { DisciplinesScrollStage } from '../components/DisciplinesScrollStage';

interface PhotographyOverviewPageProps {
  onOpenBooking: () => void;
}

export const PhotographyOverviewPage: React.FC<PhotographyOverviewPageProps> = () => {
  return (
    <div className="pt-28 pb-24 bg-[#0c0d0e] text-[#e5e5e7]">
      <div className="max-w-7xl mx-auto px-6 mb-12 text-center" data-reveal>
        <span className="text-xs font-mono-readout text-[#e4d5b7] uppercase tracking-wider block mb-2">
          PHOTOGRAPHY SERVICES OVERVIEW
        </span>
        <h1 className="text-4xl sm:text-6xl font-bold text-white mb-4">
          Our Photography <span className="font-serif-italic text-[#e4d5b7]">Disciplines</span>
        </h1>
        <p className="text-sm text-neutral-300 font-light max-w-2xl mx-auto leading-relaxed">
          Dedicated teams specialized in royal Indian weddings, outdoor pre-wedding stories, fine art portraiture, maternity, newborn, birthdays, and fashion campaigns.
        </p>
      </div>

      <CategoryGrid />

      {/* Interactive Paper-Tear & Sparkles Reveal Deck */}
      <DisciplinesScrollStage />
    </div>
  );
};
