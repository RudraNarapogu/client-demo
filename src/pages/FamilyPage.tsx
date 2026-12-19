import React from 'react';
import { STUDIO_CONTENT } from '../content';

interface PageProps { onOpenBooking: () => void; }

export const FamilyPage: React.FC<PageProps> = ({ onOpenBooking }) => {
  const category = STUDIO_CONTENT.categories.find((c) => c.id === 'family') || STUDIO_CONTENT.categories[5];

  return (
    <div className="pt-28 pb-24 bg-[#0c0d0e] text-[#e5e5e7]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="relative rounded-[28px] overflow-hidden aspect-[16/8] mb-16 bg-neutral-900 border border-white/10 shadow-2xl">
          <img src={category.heroImage} alt="Family Hero" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c0d0e] via-[#0c0d0e]/40 to-transparent" />
          <div className="absolute bottom-10 left-8 right-8 max-w-3xl">
            <span className="px-3 py-1 rounded bg-[#e4d5b7] text-[#0c0d0e] text-[10px] font-mono-readout uppercase font-bold tracking-wider mb-3 inline-block">FAMILY & GENERATIONAL BONDS</span>
            <h1 className="text-4xl sm:text-6xl font-bold text-white mb-3">Generational Togetherness</h1>
          </div>
        </div>

        <div className="p-12 rounded-[28px] bg-white/[0.02] border border-white/10 text-center">
          <button onClick={onOpenBooking} className="px-8 py-4 rounded-full bg-[#e4d5b7] text-[#0c0d0e] font-bold text-xs uppercase tracking-wider hover:bg-white transition-all">Book Family Session</button>
        </div>
      </div>
    </div>
  );
};
