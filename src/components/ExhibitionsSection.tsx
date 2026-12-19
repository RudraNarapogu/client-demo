import React from 'react';
import { STUDIO_CONTENT } from '../content';
import { Compass, MapPin } from 'lucide-react';

export const ExhibitionsSection: React.FC = () => {
  return (
    <section className="py-24 bg-[#0c0d0e] relative border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="max-w-3xl mb-16" data-reveal>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 mb-4">
            <Compass className="w-3.5 h-3.5 text-[#e4d5b7]" />
            <span className="text-[11px] font-mono-readout text-[#e4d5b7] uppercase tracking-wider">
              HYDERABAD HERITAGE & VENUE MILESTONES
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-4">
            Palaces & <span className="font-serif-italic text-[#e4d5b7]">Heritage Venues</span>
          </h2>
          <p className="text-base text-neutral-400 font-light leading-relaxed">
            A timeline of major wedding retrospectives and heritage photography campaigns across Hyderabad's most regal landmarks.
          </p>
        </div>

        {/* Timeline Trajectory */}
        <div className="relative pt-4 pb-12">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#e4d5b7] via-white/20 to-transparent transform -translate-x-1/2 hidden md:block" />

          <div className="space-y-12">
            {STUDIO_CONTENT.exhibitions.map((item, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={idx}
                  data-reveal
                  style={{ '--i': idx } as React.CSSProperties}
                  className={`relative flex flex-col md:flex-row items-center gap-8 ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  <div className="absolute left-4 md:left-1/2 top-8 -translate-x-1/2 z-10 hidden md:flex items-center justify-center w-8 h-8 rounded-full bg-[#0c0d0e] border-2 border-[#e4d5b7]">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#e4d5b7]" />
                  </div>

                  <div className="w-full md:w-1/2 px-0 md:px-8">
                    <div className="p-8 rounded-[28px] bg-white/[0.02] border border-white/[0.08] hover:border-[#e4d5b7]/40 transition-all duration-300">
                      <div className="flex items-center justify-between mb-4">
                        <span className="px-3.5 py-1 rounded-full bg-[#e4d5b7]/15 text-[#e4d5b7] font-mono-readout text-xs font-bold">
                          {item.year}
                        </span>
                        <span className="text-xs font-mono-readout text-neutral-400 flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#e4d5b7]" />
                          {item.city}
                        </span>
                      </div>

                      <h3 className="text-2xl font-bold text-white mb-2">{item.title}</h3>
                      <h4 className="text-sm font-medium text-[#e4d5b7] mb-4">{item.venue}</h4>
                      <p className="text-xs text-neutral-400 leading-relaxed font-light">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="w-full md:w-1/2 hidden md:block" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
