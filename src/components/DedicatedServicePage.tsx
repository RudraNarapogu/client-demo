import React, { useState } from 'react';
import { STUDIO_CONTENT } from '../content';
import { CategoryId } from '../types';
import { Calendar, Check, Sun, Sparkles, Heart, Music, Flame, Crown, X } from 'lucide-react';

interface DedicatedServicePageProps {
  categoryId: CategoryId;
  onBack: () => void;
  onOpenBooking: () => void;
}

export const DedicatedServicePage: React.FC<DedicatedServicePageProps> = ({ categoryId, onBack, onOpenBooking }) => {
  const [selectedLightboxImg, setSelectedLightboxImg] = useState<string | null>(null);

  const category = STUDIO_CONTENT.categories.find((c) => c.id === categoryId) || STUDIO_CONTENT.categories[0];
  const isWeddingRelated = categoryId === 'weddings' || categoryId === 'pre-wedding';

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
    <div className="pt-28 pb-24 bg-[#0c0d0e] min-h-screen text-[#e5e5e7]">
      <div className="max-w-7xl mx-auto px-6">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-mono-readout text-neutral-300 hover:text-white hover:bg-white/10 transition-all mb-8"
        >
          ← Back to All Services
        </button>

        <div className="relative rounded-[28px] overflow-hidden min-h-[340px] sm:min-h-[420px] lg:aspect-[16/8] flex items-end mb-12 bg-neutral-900 border border-white/10 shadow-2xl">
          <img
            src={category.imageUrl}
            alt={category.title}
            className="absolute inset-0 w-full h-full object-cover filter brightness-90 contrast-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c0d0e] via-[#0c0d0e]/50 to-transparent" />

          <div className="relative z-10 p-6 sm:p-10 max-w-3xl">
            <span className="px-3 py-1 rounded-md bg-[#e4d5b7] text-[#0c0d0e] text-[10px] font-mono-readout uppercase font-bold tracking-wider mb-3 sm:mb-4 inline-block">
              SPECIALIZED SERVICE PAGE
            </span>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white mb-3 leading-tight">
              {category.title}
            </h1>
            <p className="text-sm sm:text-lg text-neutral-200 font-light leading-relaxed">
              {category.description}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20 items-center">
          <div className="lg:col-span-7">
            <span className="text-xs font-mono-readout text-[#e4d5b7] uppercase tracking-wider block mb-2">
              WHY OUR CLIENTS TRUST US
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Preserving <span className="font-serif-italic text-[#e4d5b7]">Cultural Authenticity</span>
            </h2>
            <p className="text-sm text-neutral-300 leading-relaxed font-light mb-6">
              In South India, every ceremony carries deep spiritual significance. We respect the tempo of traditional rituals, ensuring family elders are honored and candid emotions are documented without forced posing or disruptive studio lighting.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {category.features.map((feat, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-white/[0.03] border border-white/10 flex items-center gap-3 text-xs text-white font-medium">
                  <div className="w-5 h-5 rounded-full bg-[#e4d5b7]/20 text-[#e4d5b7] flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3" />
                  </div>
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 p-8 rounded-[28px] bg-gradient-to-b from-[#1a1b1e] to-[#121315] border border-[#e4d5b7]/30 shadow-2xl">
            <h3 className="text-xl font-bold text-white mb-2">Book This Service</h3>
            <p className="text-xs text-neutral-400 mb-6">
              Connect with our Jubilee Hills team to secure your event date.
            </p>

            <button
              onClick={onOpenBooking}
              className="w-full py-4 rounded-full bg-[#e4d5b7] text-[#0c0d0e] font-bold text-xs uppercase tracking-wider hover:bg-white transition-all shadow-xl flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              <span>Request Photoshoot Booking</span>
            </button>
          </div>
        </div>

        {isWeddingRelated && (
          <div className="mb-20">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-xs font-mono-readout text-[#e4d5b7] uppercase tracking-wider block mb-2">
                SACRED TRADITIONS COVERAGE
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white">
                Comprehensive <span className="font-serif-italic text-[#e4d5b7]">Indian Wedding</span> Ceremonies
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {STUDIO_CONTENT.weddingCeremonies.map((ceremony, idx) => (
                <div key={idx} className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.08] hover:border-[#e4d5b7]/40 transition-all">
                  <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-4">
                    {getCeremonyIcon(ceremony.icon)}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-1">{ceremony.name}</h3>
                  <p className="text-xs text-neutral-400 font-light leading-relaxed">{ceremony.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}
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
