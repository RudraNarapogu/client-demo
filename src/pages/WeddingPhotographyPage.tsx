import React, { useState } from 'react';
import { STUDIO_CONTENT } from '../content';
import { Calendar, Sun, Sparkles, Heart, Music, Flame, Crown, X } from 'lucide-react';

interface PageProps {
  onOpenBooking: () => void;
}

export const WeddingPhotographyPage: React.FC<PageProps> = ({ onOpenBooking }) => {
  const [selectedLightboxImg, setSelectedLightboxImg] = useState<string | null>(null);

  const category = STUDIO_CONTENT.categories.find((c) => c.id === 'weddings') || STUDIO_CONTENT.categories[0];

  const getCeremonyIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sun': return <Sun className="w-5 h-5 text-[#e4d5b7]" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-[#e4d5b7]" />;
      case 'Heart': return <Heart className="w-5 h-5 text-[#e4d5b7]" />;
      case 'Music': return <Music className="w-5 h-5 text-[#e4d5b7]" />;
      case 'Flame': return <Flame className="w-5 h-5 text-[#e4d5b7]" />;
      case 'Crown': return <Crown className="w-5 h-5 text-[#e4d5b7]" />;
      default: return <Sparkles className="w-5 h-5 text-[#e4d5b7]" />;
    }
  };

  return (
    <div className="pt-28 pb-24 bg-[#0c0d0e] text-[#e5e5e7]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Full-Screen Wedding Hero */}
        <div className="relative rounded-[28px] overflow-hidden min-h-[340px] sm:min-h-[420px] lg:aspect-[16/8] flex items-end mb-16 bg-neutral-900 border border-white/10 shadow-2xl">
          <img
            src={category.heroImage}
            alt="Wedding Photography Hero"
            className="absolute inset-0 w-full h-full object-cover filter brightness-90 contrast-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c0d0e] via-[#0c0d0e]/50 to-transparent" />

          <div className="relative z-10 p-6 sm:p-10 max-w-4xl">
            <span className="px-3 py-1 rounded bg-[#e4d5b7] text-[#0c0d0e] text-[10px] font-mono-readout uppercase font-bold tracking-wider mb-3 inline-block">
              HYDERABAD WEDDING PHOTOGRAPHY
            </span>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white mb-3 leading-tight">
              Unposed Sacred Celebrations
            </h1>
            <p className="text-sm sm:text-lg text-neutral-200 font-light leading-relaxed">
              Capturing royal Telugu weddings, Talambralu, Haldi, Sangeet, and grand reception galas in medium-format clarity.
            </p>
          </div>
        </div>

        {/* Indian Wedding Ceremonies Breakdown */}
        <div className="mb-20">
          <div className="text-center max-w-3xl mx-auto mb-12" data-reveal>
            <span className="text-xs font-mono-readout text-[#e4d5b7] uppercase tracking-wider block mb-2">
              SACRED TRADITIONS & RITUALS COVERAGE
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold text-white">
              Every Ritual <span className="font-serif-italic text-[#e4d5b7]">Preserved</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {STUDIO_CONTENT.weddingCeremonies.map((ceremony, idx) => (
              <div key={idx} data-reveal style={{ '--i': idx } as React.CSSProperties} className="p-6 rounded-[24px] bg-white/[0.02] border border-white/[0.08] hover:border-[#e4d5b7]/40 transition-all">
                <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-4">
                  {getCeremonyIcon(ceremony.icon)}
                </div>
                <h3 className="text-lg font-bold text-white mb-1">{ceremony.name}</h3>
                <p className="text-xs text-neutral-400 font-light leading-relaxed">{ceremony.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Gallery */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-8">
            Wedding <span className="font-serif-italic text-[#e4d5b7]">Gallery</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {category.galleryImages.map((imgUrl, idx) => (
              <div
                key={idx}
                onClick={() => setSelectedLightboxImg(imgUrl)}
                className="group cursor-pointer rounded-2xl overflow-hidden aspect-[4/3] bg-black relative border border-white/10"
              >
                <img src={imgUrl} alt={`Wedding sample ${idx + 1}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
            ))}
          </div>
        </div>

        {/* Booking Banner */}
        <div className="p-12 rounded-[28px] bg-gradient-to-r from-[#181a1d] to-[#0c0d0e] border border-[#e4d5b7]/30 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
            Reserve Your Wedding Date in <span className="font-serif-italic text-[#e4d5b7]">Hyderabad</span>
          </h2>
          <button
            onClick={onOpenBooking}
            className="mt-6 px-8 py-4 rounded-full bg-[#e4d5b7] text-[#0c0d0e] font-bold text-xs uppercase tracking-wider hover:bg-white transition-all shadow-xl"
          >
            Book Your Wedding Session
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
            <img src={selectedLightboxImg} alt="Gallery Full" className="w-full h-auto max-h-[85vh] object-contain mx-auto" />
          </div>
        </div>
      )}
    </div>
  );
};
