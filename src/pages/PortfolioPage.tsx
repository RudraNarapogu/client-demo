import React from 'react';
import { PortfolioSection } from '../components/PortfolioSection';
import { SidewaysReelSection } from '../components/SidewaysReelSection';
import { PageTurnAlbum } from '../components/PageTurnAlbum';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { ParticleRainReveal } from '../components/ParticleRainReveal';
import { LensMagnifier } from '../components/LensMagnifier';
import { ExhibitionsSection } from '../components/ExhibitionsSection';

interface PageProps { onOpenBooking: () => void; }

export const PortfolioPage: React.FC<PageProps> = () => {
  return (
    <div className="pt-20 bg-[#0c0d0e] text-[#e5e5e7]">
      <SidewaysReelSection />
      <PortfolioSection />
      <PageTurnAlbum />
      <BeforeAfterSlider />
      <ParticleRainReveal />
      <LensMagnifier />
      <ExhibitionsSection />
    </div>
  );
};
