import React from 'react';
import { STUDIO_CONTENT } from '../content';
import { ServicePackage } from '../types';
import { Check, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';

interface ServicesSectionProps {
  onSelectPackage: (pkg: ServicePackage) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectPackage }) => {
  return (
    <section id="services" className="py-24 bg-[#0c0d0e] relative border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" data-reveal>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#e4d5b7]" />
            <span className="text-[11px] font-mono-readout text-[#e4d5b7] uppercase tracking-wider">
              PHOTOGRAPHY PACKAGES & PRICING
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-4">
            Hyderabad <span className="font-serif-italic text-[#e4d5b7]">Photography Packages</span>
          </h2>
          <p className="text-base text-neutral-400 font-light leading-relaxed">
            Transparent pricing packages tailored for grand Telangana weddings, pre-wedding shoots, engagements, and portraits.
          </p>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {STUDIO_CONTENT.packages.map((pkg, idx) => {
            const isFeatured = idx === 2;

            return (
              <div
                key={pkg.id}
                data-reveal
                style={{ '--i': idx } as React.CSSProperties}
                className={`rounded-[28px] p-8 flex flex-col justify-between transition-all duration-300 relative ${
                  isFeatured
                    ? 'bg-gradient-to-b from-[#1c1d20] to-[#141517] border-2 border-[#e4d5b7] shadow-2xl shadow-[#e4d5b7]/10'
                    : 'bg-white/[0.02] border border-white/[0.08] hover:border-white/20'
                }`}
              >
                {isFeatured && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#e4d5b7] text-[#0c0d0e] font-mono-readout text-[10px] font-bold uppercase tracking-wider shadow-md">
                    MOST REQUESTED
                  </span>
                )}

                <div>
                  <div className="mb-6">
                    <span className="text-xs font-mono-readout text-[#e4d5b7] uppercase block mb-1">
                      {pkg.duration}
                    </span>
                    <h3 className="text-2xl font-bold text-white mb-1">{pkg.name}</h3>
                    <p className="text-xs text-neutral-400 mb-6">{pkg.subtitle}</p>

                    <div className="flex items-baseline gap-1 py-4 border-y border-white/[0.08]">
                      <span className="text-3xl font-extrabold text-white font-mono-readout">
                        {pkg.price}
                      </span>
                    </div>
                  </div>

                  {/* Features List */}
                  <div className="space-y-3 mb-8">
                    <span className="text-[11px] font-mono-readout text-neutral-400 uppercase tracking-wider block">
                      Package Highlights:
                    </span>
                    {pkg.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-3 text-xs text-neutral-300">
                        <div className="w-4 h-4 rounded-full bg-[#e4d5b7]/20 text-[#e4d5b7] flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-2.5 h-2.5" />
                        </div>
                        <span className="leading-snug">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="mb-6 p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] text-[11px] text-neutral-400 flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#e4d5b7] shrink-0" />
                    <span>Recommended for {pkg.recommendedFor}</span>
                  </div>

                  <button
                    onClick={() => onSelectPackage(pkg)}
                    className={`w-full py-4 rounded-full font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${
                      isFeatured
                        ? 'bg-[#e4d5b7] text-[#0c0d0e] hover:bg-white shadow-xl'
                        : 'bg-white/10 text-white hover:bg-white/20 border border-white/15'
                    }`}
                  >
                    <span>Request Package</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
