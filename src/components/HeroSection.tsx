import React, { useEffect, useState } from 'react';
import { ArrowDown, Aperture, Layers, Sparkles } from 'lucide-react';
import { STUDIO_CONTENT } from '../content';

interface HeroSectionProps {
  onOpenBooking: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenBooking }) => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Parallax transform calculations based on scroll progress
  const parallaxOffset = scrollY * 0.35;
  const imageScale = 1 + Math.min(0.25, scrollY * 0.0005);
  const opacityFade = Math.max(0, 1 - scrollY / 600);

  const scrollToPortfolio = () => {
    document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[100svh] flex flex-col justify-between pt-32 pb-16 overflow-hidden bg-[#0c0d0e]">
      {/* Background Architectural Parallax Layer */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40 transition-transform ease-out"
        style={{
          transform: `translateY(${parallaxOffset}px) scale(${imageScale})`,
        }}
      >
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2000&auto=format&fit=crop"
          alt="Architectural Geometry"
          className="w-full h-full object-cover filter contrast-125 brightness-75"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0c0d0e] via-[#0c0d0e]/60 to-[#0c0d0e]/80" />
      </div>

      {/* Decorative Grid Lines */}
      <div className="absolute inset-0 pointer-events-none border-x border-white/[0.04] max-w-7xl mx-auto" />

      {/* Main Content Stage */}
      <div
        className="relative z-10 max-w-7xl mx-auto px-6 w-full flex-1 flex flex-col justify-center"
        style={{ opacity: opacityFade }}
      >
        {/* Eyebrow Pill Tag */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 w-fit mb-8 backdrop-blur-sm">
          <Aperture className="w-3.5 h-3.5 text-[#e4d5b7]" />
          <span className="text-[11px] font-mono-readout tracking-widest text-[#e4d5b7] uppercase">
            {STUDIO_CONTENT.hero.eyebrow}
          </span>
        </div>

        {/* Main Fluid Display Headline */}
        <h1 className="text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight text-white max-w-4xl leading-[1.02] mb-8">
          {STUDIO_CONTENT.hero.headlineMain}{' '}
          <span className="font-serif-italic text-[#e4d5b7] font-normal block sm:inline">
            {STUDIO_CONTENT.hero.italicWord}.
          </span>
        </h1>

        {/* Subline & Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-8 pt-4 border-t border-white/10 max-w-5xl">
          <p className="text-base sm:text-lg text-neutral-300 max-w-xl font-light leading-relaxed">
            {STUDIO_CONTENT.hero.subline}
          </p>

          <div className="flex items-center gap-4">
            <button
              onClick={scrollToPortfolio}
              className="px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs uppercase tracking-widest font-semibold transition-all backdrop-blur-md"
            >
              {STUDIO_CONTENT.hero.primaryCta}
            </button>
            <button
              onClick={onOpenBooking}
              className="px-6 py-3.5 rounded-full bg-[#e4d5b7] hover:bg-white text-[#0c0d0e] text-xs uppercase tracking-widest font-bold transition-all shadow-xl shadow-[#e4d5b7]/15"
            >
              {STUDIO_CONTENT.hero.secondaryCta}
            </button>
          </div>
        </div>
      </div>

      {/* Hero Bottom Bar: Studio Metrics Readouts & Scroll Indicator */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pt-12 grid grid-cols-1 md:grid-cols-4 gap-6 border-t border-white/[0.08]">
        {STUDIO_CONTENT.hero.metrics.map((metric, idx) => (
          <div
            key={idx}
            className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] backdrop-blur-sm"
          >
            <span className="text-2xl lg:text-3xl font-bold font-mono-readout text-white block">
              {metric.value}
            </span>
            <span className="text-xs text-neutral-400 tracking-wider uppercase mt-1 block">
              {metric.label}
            </span>
          </div>
        ))}

        <div
          onClick={scrollToPortfolio}
          className="cursor-pointer p-4 rounded-2xl bg-[#e4d5b7]/10 border border-[#e4d5b7]/20 flex items-center justify-between group hover:bg-[#e4d5b7]/20 transition-all"
        >
          <div>
            <span className="text-xs font-mono-readout text-[#e4d5b7] uppercase tracking-wider block">
              Scroll to explore
            </span>
            <span className="text-xs text-neutral-300 mt-0.5 block">148 Selected Works</span>
          </div>
          <div className="w-8 h-8 rounded-full bg-[#e4d5b7] text-[#0c0d0e] flex items-center justify-center group-hover:translate-y-1 transition-transform">
            <ArrowDown className="w-4 h-4" />
          </div>
        </div>
      </div>
    </section>
  );
};
