import React from 'react';
import { STUDIO_CONTENT } from '../content';
import { Film, Play, ArrowRight } from 'lucide-react';

interface PageProps { onOpenBooking: () => void; }

export const FilmsPage: React.FC<PageProps> = ({ onOpenBooking }) => {
  return (
    <div className="pt-28 pb-24 bg-[#0c0d0e] text-[#e5e5e7]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16" data-reveal>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 mb-4">
            <Film className="w-3.5 h-3.5 text-[#e4d5b7]" />
            <span className="text-[11px] font-mono-readout text-[#e4d5b7] uppercase tracking-wider">
              4K CINEMATOGRAPHY & FILMS
            </span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-bold text-white mb-4">
            Beyond Photographs. <span className="font-serif-italic text-[#e4d5b7]">Stories in Motion.</span>
          </h1>
          <p className="text-sm text-neutral-300 font-light max-w-xl mx-auto leading-relaxed">
            High-definition 4K wedding films, drone aerial cinematography, and vertical teaser reels captured with natural audio design.
          </p>
        </div>

        {/* Films Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {STUDIO_CONTENT.films.map((film, idx) => (
            <div
              key={film.id}
              data-reveal
              style={{ '--i': idx } as React.CSSProperties}
              className="group cursor-pointer rounded-[28px] bg-white/[0.02] border border-white/[0.08] overflow-hidden hover:border-[#e4d5b7]/50 transition-all duration-300"
            >
              <div className="aspect-[16/9] overflow-hidden relative bg-black">
                <img src={film.thumbnailUrl} alt={film.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-[#e4d5b7] text-[#0c0d0e] flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                    <Play className="w-6 h-6 fill-[#0c0d0e] ml-1" />
                  </div>
                </div>
                <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded bg-black/80 text-[10px] font-mono-readout text-white">
                  {film.duration}
                </span>
              </div>

              <div className="p-6">
                <span className="text-[10px] font-mono-readout text-[#e4d5b7] uppercase block mb-1">
                  {film.category} • {film.location}
                </span>
                <h3 className="text-xl font-bold text-white mb-2">{film.title}</h3>
                <p className="text-xs text-neutral-400 font-light leading-relaxed">{film.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="p-12 rounded-[28px] bg-gradient-to-r from-[#181a1d] to-[#0c0d0e] border border-[#e4d5b7]/30 text-center">
          <h2 className="text-3xl font-bold text-white mb-3">Inquire 4K Wedding Cinematography</h2>
          <button onClick={onOpenBooking} className="mt-4 px-8 py-4 rounded-full bg-[#e4d5b7] text-[#0c0d0e] font-bold text-xs uppercase tracking-wider hover:bg-white transition-all">Book Film Director</button>
        </div>
      </div>
    </div>
  );
};
