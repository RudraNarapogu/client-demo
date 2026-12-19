import React from 'react';
import { STUDIO_CONTENT } from '../content';
import { Award, Camera, Sparkles, Cpu, Clock, Sliders, MessageSquare, ShieldCheck } from 'lucide-react';

export const WhyChooseUsSection: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Award':
        return <Award className="w-6 h-6 text-[#e4d5b7]" />;
      case 'Camera':
        return <Camera className="w-6 h-6 text-[#e4d5b7]" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-[#e4d5b7]" />;
      case 'Cpu':
        return <Cpu className="w-6 h-6 text-[#e4d5b7]" />;
      case 'Clock':
        return <Clock className="w-6 h-6 text-[#e4d5b7]" />;
      case 'Sliders':
        return <Sliders className="w-6 h-6 text-[#e4d5b7]" />;
      case 'MessageSquare':
        return <MessageSquare className="w-6 h-6 text-[#e4d5b7]" />;
      default:
        return <ShieldCheck className="w-6 h-6 text-[#e4d5b7]" />;
    }
  };

  return (
    <section className="py-24 bg-[#0c0d0e] relative border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" data-reveal>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 mb-4">
            <ShieldCheck className="w-3.5 h-3.5 text-[#e4d5b7]" />
            <span className="text-[11px] font-mono-readout text-[#e4d5b7] uppercase tracking-wider">
              PILLARS OF EXCELLENCE
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-4">
            Why Choose <span className="font-serif-italic text-[#e4d5b7]">Aura Studio</span>
          </h2>
          <p className="text-base text-neutral-400 font-light leading-relaxed">
            What makes our Hyderabad photography team the trusted choice for grand South Indian celebrations and editorial portraits.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {STUDIO_CONTENT.whyChooseUs.map((pillar, idx) => (
            <div
              key={idx}
              data-reveal
              style={{ '--i': idx % 4 } as React.CSSProperties}
              className="p-8 rounded-[28px] bg-white/[0.02] border border-white/[0.08] hover:border-[#e4d5b7]/40 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6">
                {getIcon(pillar.icon)}
              </div>

              <h3 className="text-xl font-bold text-white mb-2">{pillar.title}</h3>
              <p className="text-xs text-neutral-400 font-light leading-relaxed">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
