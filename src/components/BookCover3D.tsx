import React, { useState } from 'react';
import { BookOpen, Sparkles, Check } from 'lucide-react';

export const BookCover3D: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <section className="py-24 bg-[#0c0d0e] relative border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" data-reveal>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 mb-4">
            <BookOpen className="w-3.5 h-3.5 text-[#e4d5b7]" />
            <span className="text-[11px] font-mono-readout text-[#e4d5b7] uppercase tracking-wider">
              HAND-BOUND 3D MONOGRAPH ALBUM
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-4">
            Physical <span className="font-serif-italic text-[#e4d5b7]">Heirloom Monograph</span>
          </h2>
          <p className="text-base text-neutral-400 font-light leading-relaxed">
            Hover or click to open the 3D coffee table monograph cover and inspect the inner archival print layout.
          </p>
        </div>

        {/* 3D Book Interactive Container */}
        <div className="max-w-4xl mx-auto flex flex-col items-center">
          <div
            onClick={() => setIsOpen(!isOpen)}
            className="group cursor-pointer perspective-card w-full max-w-xl aspect-[16/10] relative mb-8"
          >
            <div
              className={`w-full h-full relative transition-transform duration-700 ease-house transform-style-preserve-3d ${
                isOpen ? 'rotate-y-[-160deg]' : 'group-hover:rotate-y-[-25deg]'
              }`}
            >
              {/* Cover Front */}
              <div className="absolute inset-0 rounded-[24px] bg-[#1c1d20] border-2 border-[#e4d5b7]/50 shadow-2xl p-8 flex flex-col justify-between overflow-hidden">
                <div className="flex justify-between items-center text-xs font-mono-readout text-[#e4d5b7]">
                  <span>AURA ARCHIVAL EDITIONS</span>
                  <span>VOL. IV</span>
                </div>

                <div className="text-center my-auto">
                  <span className="text-xs font-mono-readout text-neutral-400 uppercase tracking-widest block mb-2">
                    HAND-BOUND LINEN ALBUM
                  </span>
                  <h3 className="text-3xl font-bold text-white tracking-wider mb-2">
                    TAJ FALAKNUMA PALACE
                  </h3>
                  <p className="text-xs font-serif-italic text-[#e4d5b7]">
                    A Royal Celebration Monograph
                  </p>
                </div>

                <div className="text-center text-[10px] font-mono-readout text-neutral-500 uppercase tracking-widest">
                  CLICK TO OPEN ALBUM SPREAD
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 text-center max-w-lg text-xs font-mono-readout text-neutral-400">
            <span className="text-[#e4d5b7] font-bold block mb-1">
              ARCHIVAL SPECIFICATIONS
            </span>
            <span>Non-tearable silk paper • 30×40cm • Genuine Japanese linen binding • Gold foil embossing</span>
          </div>
        </div>
      </div>
    </section>
  );
};
