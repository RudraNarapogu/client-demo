import React, { useState } from 'react';
import { STUDIO_CONTENT } from '../content';
import { HelpCircle, ChevronDown } from 'lucide-react';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>('faq-1');

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-24 bg-[#0c0d0e] relative border-t border-white/[0.08]">
      <div className="max-w-4xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16" data-reveal>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 mb-4">
            <HelpCircle className="w-3.5 h-3.5 text-[#e4d5b7]" />
            <span className="text-[11px] font-mono-readout text-[#e4d5b7] uppercase tracking-wider">
              OPERATIONAL FAQ & TRANSPARENCY
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-4">
            Frequently Asked <span className="font-serif-italic text-[#e4d5b7]">Questions</span>
          </h2>
          <p className="text-base text-neutral-400 font-light leading-relaxed">
            Everything you need to know about our crew lead assignments, travel logistics, and 24-hour teaser delivery.
          </p>
        </div>

        {/* Accordion List (House style 28px outer card or rounded items) */}
        <div className="space-y-4">
          {STUDIO_CONTENT.faqs.map((faq, idx) => {
            const isOpen = openId === faq.id;

            return (
              <div
                key={faq.id}
                data-reveal
                style={{ '--i': idx } as React.CSSProperties}
                className="rounded-2xl bg-white/[0.02] border border-white/[0.08] overflow-hidden transition-all"
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 focus:outline-none"
                >
                  <span className="text-base font-bold text-white pr-4">
                    {faq.question}
                  </span>
                  <div className={`w-8 h-8 rounded-full bg-white/5 flex items-center justify-center shrink-0 text-[#e4d5b7] transition-transform duration-300 ${isOpen ? 'rotate-180 bg-[#e4d5b7]/20' : ''}`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 text-xs text-neutral-300 leading-relaxed font-light border-t border-white/[0.06] pt-4">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
