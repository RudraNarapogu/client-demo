import React from 'react';
import { STUDIO_CONTENT } from '../content';
import { Camera, Award, ShieldCheck, MapPin, Sparkles } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-[#0c0d0e] relative border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          <div className="lg:col-span-6" data-reveal>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 mb-4">
              <Camera className="w-3.5 h-3.5 text-[#e4d5b7]" />
              <span className="text-[11px] font-mono-readout text-[#e4d5b7] uppercase tracking-wider">
                ABOUT AURA STUDIO • JUBILEE HILLS
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-6 leading-tight">
              {STUDIO_CONTENT.introduction.title}{' '}
              <span className="font-serif-italic text-[#e4d5b7] block">
                {STUDIO_CONTENT.introduction.serifHighlight}.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 font-light leading-relaxed mb-8">
              {STUDIO_CONTENT.introduction.description}
            </p>

            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10">
              {STUDIO_CONTENT.introduction.stats.map((s, idx) => (
                <div key={idx} className="p-3 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
                  <span className="text-2xl font-bold font-mono-readout text-[#e4d5b7] block">
                    {s.value}
                  </span>
                  <span className="text-[10px] font-mono-readout text-neutral-400 uppercase tracking-wider block mt-1">
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Editorial Image Stage */}
          <div className="lg:col-span-6" data-reveal>
            <div className="relative rounded-[28px] overflow-hidden aspect-[4/3] bg-neutral-900 border border-white/10 shadow-2xl group">
              <img
                src={STUDIO_CONTENT.introduction.editorialImage}
                alt="Studio Philosophy Editorial"
                className="w-full h-full object-cover filter contrast-105 group-hover:scale-105 transition-transform duration-700 ease-house"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0c0d0e] via-transparent to-transparent opacity-60" />

              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-black/70 backdrop-blur-md border border-white/10 text-xs font-mono-readout text-neutral-300">
                <span className="text-[#e4d5b7] font-bold block mb-1">
                  HYDERABAD HERITAGE ARCHIVE
                </span>
                <span>Unscripted bridal portraits captured in ambient natural light.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Hyderabad Heritage Locations Badge Strip (Prompt Section 7 Requirement) */}
        <div className="p-8 rounded-[28px] bg-white/[0.02] border border-white/[0.08] text-center" data-reveal>
          <span className="text-xs font-mono-readout text-[#e4d5b7] uppercase tracking-wider block mb-4">
            HYDERABAD HERITAGE & VENUE COVERAGE
          </span>
          <p className="text-xs text-neutral-300 max-w-3xl mx-auto leading-relaxed mb-6 font-light">
            We regularly shoot at Hyderabad’s most iconic locations: <strong className="text-white">Charminar, Golconda Fort, Chowmahalla Palace, Taj Falaknuma Palace, Ramoji Film City</strong>, and premier luxury estates in Jubilee Hills & Banjara Hills.
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {STUDIO_CONTENT.serviceAreas.map((area, idx) => (
              <span key={idx} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-mono-readout text-neutral-400">
                📍 {area}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
