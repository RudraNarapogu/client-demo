import React from 'react';
import { STUDIO_CONTENT } from '../content';

interface PageProps { onOpenBooking: () => void; }

export const MaternityPage: React.FC<PageProps> = ({ onOpenBooking }) => {
  const category = STUDIO_CONTENT.categories.find((c) => c.id === 'maternity') || STUDIO_CONTENT.categories[3];

  return (
    <div className="pt-28 pb-24 bg-[#0c0d0e] text-[#e5e5e7]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="relative rounded-[28px] overflow-hidden min-h-[340px] sm:min-h-[420px] lg:aspect-[16/8] flex items-end mb-16 bg-neutral-900 border border-white/10 shadow-2xl">
          <img src={category.heroImage} alt="Maternity Hero" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c0d0e] via-[#0c0d0e]/50 to-transparent" />
          <div className="relative z-10 p-6 sm:p-10 max-w-3xl">
            <span className="px-3 py-1 rounded bg-[#e4d5b7] text-[#0c0d0e] text-[10px] font-mono-readout uppercase font-bold tracking-wider mb-3 inline-block">MATERNITY PHOTOGRAPHY</span>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white mb-3 leading-tight">Celebrating New Beginnings</h1>
          </div>
        </div>

        <div className="p-12 rounded-[28px] bg-white/[0.02] border border-white/10 text-center">
          <button onClick={onOpenBooking} className="px-8 py-4 rounded-full bg-[#e4d5b7] text-[#0c0d0e] font-bold text-xs uppercase tracking-wider hover:bg-white transition-all">Book Maternity Session</button>
        </div>
      </div>
    </div>
  );
};
