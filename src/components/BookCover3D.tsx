import React, { useState } from 'react';
import { BookOpen } from 'lucide-react';

export const BookCover3D: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isHovered, setIsHovered] = useState<boolean>(false);

  const coverRotation = isOpen ? -158 : isHovered ? -22 : 0;

  return (
    <section className="py-24 bg-[#0c0d0e] relative border-t border-white/[0.08] overflow-x-clip">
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
            role="button"
            tabIndex={0}
            aria-expanded={isOpen}
            aria-label={isOpen ? 'Close monograph cover' : 'Open monograph cover'}
            onClick={() => setIsOpen((prev) => !prev)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setIsOpen((prev) => !prev);
              }
            }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="cursor-pointer w-full max-w-md sm:max-w-lg aspect-[4/3] relative mb-10 focus:outline-none"
            style={{ perspective: '1600px' }}
          >
            <div
              className="w-full h-full relative transition-transform duration-700 ease-house"
              style={{
                transformStyle: 'preserve-3d',
                transform: isOpen ? 'translateX(12%)' : 'translateX(0%)',
              }}
            >
              {/* Inner Archival Print Spread Underneath Cover */}
              <div className="absolute inset-0 rounded-[24px] bg-[#efe9df] text-[#141517] border border-[#e4d5b7]/50 shadow-2xl overflow-hidden flex flex-col">
                <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between">
                  <div className="flex justify-between items-center text-[9px] sm:text-[10px] font-mono-readout text-neutral-600 uppercase tracking-widest">
                    <span>Plate 01 • Archival Silk</span>
                    <span>Hyderabad</span>
                  </div>
                  <div className="my-3 flex-1 rounded-xl overflow-hidden border border-black/10 shadow-inner min-h-0">
                    <img
                      src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=1000&auto=format&fit=crop"
                      alt="Monograph Inner Archival Spread"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="text-center">
                    <span className="font-serif-italic text-lg sm:text-xl text-[#1c1d20]">
                      Taj Falaknuma Royal Vows
                    </span>
                    <span className="block text-[9px] font-mono-readout text-neutral-500 uppercase tracking-widest mt-0.5">
                      Click anywhere to close cover
                    </span>
                  </div>
                </div>
              </div>

              {/* Hinged 3D Front Cover */}
              <div
                className="absolute inset-0 transition-transform duration-700 ease-house"
                style={{
                  transformOrigin: 'left center',
                  transformStyle: 'preserve-3d',
                  transform: `rotateY(${coverRotation}deg)`,
                }}
              >
                {/* Cover Front Face */}
                <div
                  className="absolute inset-0 rounded-[24px] bg-gradient-to-br from-[#232428] via-[#1a1b1f] to-[#121316] border-2 border-[#e4d5b7]/50 shadow-2xl p-6 sm:p-8 flex flex-col justify-between overflow-hidden"
                  style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
                >
                  <div className="flex justify-between items-center text-[10px] sm:text-xs font-mono-readout text-[#e4d5b7]">
                    <span>AURA ARCHIVAL EDITIONS</span>
                    <span>VOL. IV</span>
                  </div>

                  <div className="text-center my-auto px-2">
                    <span className="text-[10px] sm:text-xs font-mono-readout text-neutral-400 uppercase tracking-widest block mb-2">
                      HAND-BOUND LINEN ALBUM
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-wider mb-2">
                      TAJ FALAKNUMA PALACE
                    </h3>
                    <p className="text-xs sm:text-sm font-serif-italic text-[#e4d5b7]">
                      A Royal Celebration Monograph
                    </p>
                  </div>

                  <div className="text-center text-[10px] font-mono-readout text-neutral-400 uppercase tracking-widest">
                    CLICK TO OPEN ALBUM SPREAD
                  </div>
                </div>

                {/* Cover Inside Back Face (Linen Endpaper) */}
                <div
                  className="absolute inset-0 rounded-[24px] bg-[#e6dfd2] border border-[#c8bda8] shadow-inner p-6 flex flex-col items-center justify-center text-center"
                  style={{
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                  }}
                >
                  <span className="text-[10px] font-mono-readout text-neutral-500 uppercase tracking-[0.25em] mb-2">
                    Japanese Linen Endpaper
                  </span>
                  <span className="font-serif-italic text-xl text-neutral-700">
                    Aura Studio Hyderabad
                  </span>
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
