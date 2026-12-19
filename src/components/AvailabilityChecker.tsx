import React, { useState } from 'react';
import { CheckCircle2, MessageSquare, ArrowRight, Shield } from 'lucide-react';
import { STUDIO_CONTENT } from '../content';

interface AvailabilityCheckerProps {
  onOpenBooking: () => void;
}

export const AvailabilityChecker: React.FC<AvailabilityCheckerProps> = ({ onOpenBooking }) => {
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [isChecked, setIsChecked] = useState<boolean>(false);

  const handleCheckDate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDate) return;
    setIsChecked(true);
  };

  const whatsappUrl = `https://wa.me/${STUDIO_CONTENT.brand.whatsappPhone}?text=${encodeURIComponent(
    `Hello Aura Studio! I would like to check date availability for ${selectedDate || 'my wedding'} in Hyderabad.`
  )}`;

  return (
    <section id="availability" className="py-20 bg-[#08090a] relative border-t border-white/[0.08] scroll-mt-24">
      <div className="max-w-5xl mx-auto px-6" data-reveal>
        <div className="rounded-[28px] bg-gradient-to-b from-[#181a1d] to-[#0f1012] border border-[#e4d5b7]/30 p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#e4d5b7]/5 rounded-full blur-3xl pointer-events-none" />

          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e4d5b7]/10 text-[#e4d5b7] text-[10px] font-mono-readout uppercase font-bold tracking-wider mb-4 border border-[#e4d5b7]/20">
              <Shield className="w-3.5 h-3.5" /> INSTANT AVAILABILITY CHECKER
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold text-white mb-3">
              Is your wedding date <span className="font-serif-italic text-[#e4d5b7]">free?</span>
            </h2>
            <p className="text-xs sm:text-sm text-neutral-300 font-light leading-relaxed">
              Families who choose us invest <strong className="text-white">₹3–6 lakh</strong> for full multi-day documentation. Check your date in ten seconds—no automated spam calls.
            </p>
          </div>

          {isChecked ? (
            <div className="py-6 text-center space-y-4 animate-house">
              <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-500/50 text-emerald-400 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold text-white">Date Reserved for Priority Review</h3>
              <p className="text-xs font-mono-readout text-[#e4d5b7]">
                DATE CHECKED: {selectedDate} • HYDERABAD TEAM AVAILABLE
              </p>
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 rounded-full bg-emerald-500 text-[#0c0d0e] font-bold text-xs uppercase tracking-wider flex items-center gap-2 hover:bg-emerald-400 transition-all shadow-xl"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Connect Instantly on WhatsApp</span>
                </a>
                <button
                  onClick={onOpenBooking}
                  className="px-6 py-3.5 rounded-full bg-[#e4d5b7] text-[#0c0d0e] font-bold text-xs uppercase tracking-wider hover:bg-white transition-all shadow-xl"
                >
                  Build Your Custom Quote
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleCheckDate} className="max-w-xl mx-auto flex flex-col sm:flex-row items-center gap-3">
              <div className="w-full relative">
                <input
                  id="wedding-date"
                  name="weddingDate"
                  aria-label="Wedding Date"
                  type="date"
                  required
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full px-5 py-4 rounded-full bg-white/[0.05] border border-white/15 text-white text-xs font-mono-readout focus:outline-none focus:border-[#e4d5b7]"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#e4d5b7] text-[#0c0d0e] font-bold text-xs uppercase tracking-wider shrink-0 hover:bg-white transition-all shadow-xl flex items-center justify-center gap-2"
              >
                <span>Check My Date</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          <div className="mt-8 text-center text-[11px] font-mono-readout text-neutral-400">
            <span>Nobody calls until you ask • Custom quote built around your crowd &amp; ritual crew needs</span>
          </div>
        </div>
      </div>
    </section>
  );
};
