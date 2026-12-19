import React, { useState } from 'react';
import { STUDIO_CONTENT } from '../content';
import { Sparkles, X } from 'lucide-react';

interface PageProps { onOpenBooking: () => void; }

export const FashionPage: React.FC<PageProps> = ({ onOpenBooking }) => {
  const [selectedLightboxImg, setSelectedLightboxImg] = useState<string | null>(null);

  const category = STUDIO_CONTENT.categories.find((c) => c.id === 'fashion') || STUDIO_CONTENT.categories[7];

  const fashionSamples = [
    'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop',
  ];

  return (
    <div className="pt-28 pb-24 bg-[#0c0d0e] text-[#e5e5e7]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="relative rounded-[28px] overflow-hidden min-h-[340px] sm:min-h-[420px] lg:aspect-[16/8] flex items-end mb-16 bg-neutral-900 border border-white/10 shadow-2xl">
          <img src={category.heroImage} alt="Fashion Hero" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c0d0e] via-[#0c0d0e]/50 to-transparent" />
          <div className="relative z-10 p-6 sm:p-10 max-w-3xl">
            <span className="px-3 py-1 rounded bg-[#e4d5b7] text-[#0c0d0e] text-[10px] font-mono-readout uppercase font-bold tracking-wider mb-3 inline-block">HIGH FASHION & LOOKBOOKS</span>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white mb-3 leading-tight">Editorial & Runway Aesthetics</h1>
          </div>
        </div>

        {/* Fashion Asymmetric Clip-Path Mask Gallery */}
        <div className="mb-20">
          <div className="text-center max-w-3xl mx-auto mb-12" data-reveal>
            <span className="text-xs font-mono-readout text-[#e4d5b7] uppercase tracking-wider block mb-2">
              ASYMMETRIC MASK REVEALS
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold text-white">
              Dynamic Fashion <span className="font-serif-italic text-[#e4d5b7]">Compositions</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {fashionSamples.map((imgUrl, idx) => (
              <div
                key={idx}
                data-reveal
                style={{ '--i': idx } as React.CSSProperties}
                onClick={() => setSelectedLightboxImg(imgUrl)}
                className="group cursor-pointer rounded-2xl overflow-hidden aspect-[3/4] bg-black relative border border-white/10 shadow-2xl"
              >
                <img
                  src={imgUrl}
                  alt={`Fashion ${idx + 1}`}
                  className="w-full h-full object-cover fashion-clip-mask"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="p-12 rounded-[28px] bg-white/[0.02] border border-white/10 text-center">
          <button onClick={onOpenBooking} className="px-8 py-4 rounded-full bg-[#e4d5b7] text-[#0c0d0e] font-bold text-xs uppercase tracking-wider hover:bg-white transition-all">Book Fashion Campaign</button>
        </div>
      </div>

      {selectedLightboxImg && (
        <div
          onClick={() => setSelectedLightboxImg(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl animate-house"
        >
          <div onClick={(e) => e.stopPropagation()} className="relative max-w-4xl w-full rounded-2xl overflow-hidden">
            <button onClick={() => setSelectedLightboxImg(null)} aria-label="Close image" className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-white hover:text-black transition-all"><X className="w-5 h-5" /></button>
            <img src={selectedLightboxImg} alt="Fashion Full" className="w-full h-auto max-h-[85vh] object-contain mx-auto" />
          </div>
        </div>
      )}
    </div>
  );
};
