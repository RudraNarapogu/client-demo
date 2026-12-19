import React from 'react';
import { STUDIO_CONTENT } from '../content';
import { Zap, Clock, Smartphone, CheckCircle } from 'lucide-react';

export const WorkflowSection: React.FC = () => {
  return (
    <section className="py-24 bg-[#0c0d0e] relative border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end mb-16" data-reveal>
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 mb-4">
              <Zap className="w-3.5 h-3.5 text-[#e4d5b7]" />
              <span className="text-[11px] font-mono-readout text-[#e4d5b7] uppercase tracking-wider">
                7-STEP CLIENT EXPERIENCE TIMELINE
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
              Our Photography <span className="font-serif-italic text-[#e4d5b7]">Process</span>
            </h2>
          </div>

          <p className="text-base text-neutral-400 font-light leading-relaxed">
            From your initial WhatsApp enquiry to on-site natural light documentation and 24-hour express teaser delivery.
          </p>
        </div>

        {/* Workflow Grid & App Mockup */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4">
            {STUDIO_CONTENT.processTimeline.map((step) => (
              <div
                key={step.stepNumber}
                data-reveal
                className="flex items-start gap-6 p-6 rounded-[24px] bg-white/[0.02] border border-white/[0.08] hover:border-[#e4d5b7]/40 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-full bg-[#141517] border border-[#e4d5b7]/50 text-[#e4d5b7] font-mono-readout text-xs font-bold flex items-center justify-center shrink-0">
                  {step.stepNumber}
                </div>

                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h3 className="text-lg font-bold text-white">{step.title}</h3>
                    <span className="text-[10px] font-mono-readout text-[#e4d5b7] flex items-center gap-1">
                      <Clock className="w-3 h-3 text-[#e4d5b7]" />
                      {step.timeline}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-300 font-light leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* 24-Hour Express Teaser App Live Preview Mockup */}
          <div className="lg:col-span-5 sticky top-28" data-reveal>
            <div className="p-8 rounded-[28px] bg-gradient-to-b from-[#181a1d] to-[#0f1012] border border-[#e4d5b7]/30 shadow-2xl relative overflow-hidden">
              <div className="flex items-center justify-between mb-6 border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <Smartphone className="w-5 h-5 text-[#e4d5b7]" />
                  <span className="text-xs font-mono-readout text-white font-bold tracking-wider">
                    AURA CLIENT APP
                  </span>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-mono-readout uppercase">
                  LIVE 24H TEASER
                </span>
              </div>

              <div className="rounded-2xl bg-black/60 border border-white/10 p-4 mb-6">
                <div className="aspect-[16/9] rounded-xl overflow-hidden mb-3 relative">
                  <img
                    src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=800&auto=format&fit=crop"
                    alt="24h Teaser Sample"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-2 left-2 px-2 py-1 rounded bg-black/70 text-[9px] font-mono-readout text-[#e4d5b7]">
                    DELIVERED 07:30 AM
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-white">Taj Falaknuma Vows • 40 Snaps</span>
                  <span className="text-neutral-400 font-mono-readout">READY TO SHARE</span>
                </div>
              </div>

              <div className="space-y-3 text-xs text-neutral-300">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#e4d5b7] shrink-0" />
                  <span>40 Color-graded hero frames delivered within 24 hours</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#e4d5b7] shrink-0" />
                  <span>One-click high-res download for bride & groom family</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
