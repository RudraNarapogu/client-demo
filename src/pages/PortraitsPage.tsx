import React, { useState } from 'react';
import { STUDIO_CONTENT } from '../content';
import { Camera, Calendar, Sparkles, X } from 'lucide-react';

interface PageProps { onOpenBooking: () => void; }

export const PortraitsPage: React.FC<PageProps> = ({ onOpenBooking }) => {
  const [selectedLightboxImg, setSelectedLightboxImg] = useState<string | null>(null);

  const category = STUDIO_CONTENT.categories.find((c) => c.id === 'portraits') || STUDIO_CONTENT.categories[2];

  const portraitSamples = [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1200&auto=format&fit=crop',
  ];

  return (
    <div className="pt-28 pb-24 bg-[#0c0d0e] text-[#e5e5e7]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Full Hero */}
        <div className="relative rounded-[28px] overflow-hidden min-h-[340px] sm:min-h-[420px] lg:aspect-[16/8] flex items-end mb-16 bg-neutral-900 border border-white/10 shadow-2xl">
          <img src={category.heroImage} alt="Portraits Hero" className="absolute inset-0 w-full h-full object-cover filter brightness-90 contrast-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c0d0e] via-[#0c0d0e]/50 to-transparent" />
          <div className="relative z-10 p-6 sm:p-10 max-w-3xl">
            <span className="px-3 py-1 rounded bg-[#e4d5b7] text-[#0c0d0e] text-[10px] font-mono-readout uppercase font-bold tracking-wider mb-3 inline-block">
              FINE ART & CHIAROSCURO PORTRAITURE
            </span>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white mb-3 leading-tight">Sculptural Character Portraits</h1>
            <p className="text-sm sm:text-base text-neutral-200 font-light">Medium format Hasselblad capture with continuous ambient tungsten lighting.</p>
          </div>
        </div>

        {/* Grayscale to Color Hover Interactive Gallery Section (Prompt C Requirement) */}
        <div className="mb-20">
          <div className="text-center max-w-3xl mx-auto mb-12" data-reveal>
            <span className="text-xs font-mono-readout text-[#e4d5b7] uppercase tracking-wider block mb-2">
              INTERACTIVE HOVER REVEALS
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold text-white">
              Hover to Reveal <span className="font-serif-italic text-[#e4d5b7]">Natural Tone</span>
            </h2>
            <p className="text-xs text-neutral-400 font-light mt-2">
              Hover over monochrome portrait studies to reveal rich, hand-graded skin and silk color depth.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {portraitSamples.map((imgUrl, idx) => (
              <div
                key={idx}
                data-reveal
                style={{ '--i': idx } as React.CSSProperties}
                onClick={() => setSelectedLightboxImg(imgUrl)}
                className="group cursor-pointer rounded-[24px] overflow-hidden aspect-[3/4] bg-black relative border border-white/10 shadow-xl"
              >
                <img
                  src={imgUrl}
                  alt={`Portrait ${idx + 1}`}
                  className="w-full h-full object-cover img-grayscale-reveal"
                />
                <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 text-[10px] font-mono-readout text-[#e4d5b7] opacity-0 group-hover:opacity-100 transition-opacity">
                  CLICK TO VIEW FULLSCREEN EXIF
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="p-12 rounded-[28px] bg-gradient-to-r from-[#181a1d] to-[#0c0d0e] border border-[#e4d5b7]/30 text-center">
          <h2 className="text-3xl font-bold text-white mb-3">Book Your Fine Art Portrait Session</h2>
          <button
            onClick={onOpenBooking}
            className="mt-4 px-8 py-4 rounded-full bg-[#e4d5b7] text-[#0c0d0e] font-bold text-xs uppercase tracking-wider hover:bg-white transition-all shadow-xl"
          >
            Schedule Studio Session
          </button>
        </div>
      </div>

      {selectedLightboxImg && (
        <div
          onClick={() => setSelectedLightboxImg(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl animate-house"
        >
          <div onClick={(e) => e.stopPropagation()} className="relative max-w-4xl w-full rounded-2xl overflow-hidden">
            <button onClick={() => setSelectedLightboxImg(null)} aria-label="Close image" className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-white hover:text-black transition-all"><X className="w-5 h-5" /></button>
            <img src={selectedLightboxImg} alt="Portrait Full" className="w-full h-auto max-h-[85vh] object-contain mx-auto" />
          </div>
        </div>
      )}
    </div>
  );
};
