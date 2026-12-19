import React from 'react';
import { STUDIO_CONTENT } from '../content';
import { Calendar, MapPin } from 'lucide-react';

interface PageProps { onOpenBooking: () => void; }

export const PreWeddingPage: React.FC<PageProps> = ({ onOpenBooking }) => {
  const category = STUDIO_CONTENT.categories.find((c) => c.id === 'pre-wedding') || STUDIO_CONTENT.categories[1];

  return (
    <div className="pt-28 pb-24 bg-[#0c0d0e] text-[#e5e5e7]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="relative rounded-[28px] overflow-hidden min-h-[340px] sm:min-h-[420px] lg:aspect-[16/8] flex items-end mb-16 bg-neutral-900 border border-white/10 shadow-2xl">
          <img src={category.heroImage} alt="Pre-Wedding Hero" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c0d0e] via-[#0c0d0e]/50 to-transparent" />
          <div className="relative z-10 p-6 sm:p-10 max-w-3xl">
            <span className="px-3 py-1 rounded bg-[#e4d5b7] text-[#0c0d0e] text-[10px] font-mono-readout uppercase font-bold tracking-wider mb-3 inline-block">HYDERABAD HERITAGE PRE-WEDDING</span>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white mb-3 leading-tight">Cinematic Love Stories</h1>
            <p className="text-sm sm:text-base text-neutral-200 font-light">Chowmahalla Palace • Golconda Fort • Ramoji Film City</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-3xl font-bold text-white mb-4">Heritage Shoot Locations</h2>
            <p className="text-sm text-neutral-300 font-light leading-relaxed mb-6">We curate pre-wedding concepts across Hyderabad’s most iconic heritage landmarks. From royal Nizami architecture at Chowmahalla to dramatic twilight silhouettes at Golconda Fort.</p>
          </div>
          <div className="p-8 rounded-[28px] bg-white/[0.02] border border-white/10">
            <h3 className="text-xl font-bold text-white mb-4">Book Pre-Wedding Session</h3>
            <button onClick={onOpenBooking} className="w-full py-4 rounded-full bg-[#e4d5b7] text-[#0c0d0e] font-bold text-xs uppercase tracking-wider hover:bg-white transition-all">Schedule Pre-Wedding Session</button>
          </div>
        </div>
      </div>
    </div>
  );
};
