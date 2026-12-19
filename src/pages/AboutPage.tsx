import React from 'react';
import { STUDIO_CONTENT } from '../content';
import { AboutSection } from '../components/AboutSection';
import { WhyChooseUsSection } from '../components/WhyChooseUsSection';
import { Calendar, Award, ShieldCheck } from 'lucide-react';

interface AboutPageProps {
  onOpenBooking: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenBooking }) => {
  return (
    <div className="pt-28 pb-24 bg-[#0c0d0e] text-[#e5e5e7]">
      <AboutSection />
      <WhyChooseUsSection />

      {/* Studio Team & Credentials */}
      <section className="py-20 border-t border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-6 text-center" data-reveal>
          <span className="text-xs font-mono-readout text-[#e4d5b7] uppercase tracking-wider block mb-2">
            EXPERIENCED LEAD DIRECTORS
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold text-white mb-6">
            Named Leads. <span className="font-serif-italic text-[#e4d5b7]">Zero Substitutes.</span>
          </h2>
          <p className="text-sm text-neutral-300 font-light max-w-2xl mx-auto leading-relaxed mb-12">
            When you hire Aura Studio, you receive senior photographers assigned during your consultation who understand South Indian rituals, continuous ambient light management, and high-speed strobe sync.
          </p>

          <button
            onClick={onOpenBooking}
            className="px-8 py-4 rounded-full bg-[#e4d5b7] text-[#0c0d0e] font-bold text-xs uppercase tracking-wider hover:bg-white transition-all shadow-xl"
          >
            Schedule Studio Consultation
          </button>
        </div>
      </section>
    </div>
  );
};
