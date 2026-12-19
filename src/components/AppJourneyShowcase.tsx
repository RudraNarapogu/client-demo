import React from 'react';
import { Smartphone, CheckCircle, Clock, ShieldCheck } from 'lucide-react';

export const AppJourneyShowcase: React.FC = () => {
  const steps = [
    {
      num: '01',
      title: 'Booking & Happiness Manager Assigned',
      desc: 'Within 24 hours of contract signature, your dedicated Happiness Manager joins your private WhatsApp group.',
      badge: 'DAY 1',
    },
    {
      num: '02',
      title: 'Creative Crunch Call',
      desc: '30 days out, your named Shoot Lead runs your family ritual mapping & lighting window plan.',
      badge: '30 DAYS OUT',
    },
    {
      num: '03',
      title: 'OTP Event Start Verification',
      desc: 'Our lead team checks in on-site. You provide a 4-digit OTP code in the Aura Client App to initiate coverage.',
      badge: 'EVENT DAY',
    },
    {
      num: '04',
      title: '24-Hour "Few Snaps" Teaser',
      desc: '40 color-graded hero frames pushed to your phone within 24 hours of ceremony end.',
      badge: '24 HOURS',
    },
    {
      num: '05',
      title: 'Master Archive & Delivery Dates',
      desc: 'Originals in 10–15 days on SSD; edited photo monograph and 4K films on contract dates.',
      badge: '21 DAYS',
    },
  ];

  return (
    <section className="py-24 bg-[#0c0d0e] relative border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end mb-16" data-reveal>
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 mb-4">
              <Smartphone className="w-3.5 h-3.5 text-[#e4d5b7]" />
              <span className="text-[11px] font-mono-readout text-[#e4d5b7] uppercase tracking-wider">
                AURA CLIENT APP & GUARANTEES
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-white leading-tight">
              Three things we put in <span className="font-serif-italic text-[#e4d5b7]">writing</span>
            </h2>
          </div>
          <p className="text-sm text-neutral-400 font-light leading-relaxed">
            At this level every studio has nice photos. What families ask is: will it happen the way you promise? We put delivery dates, named leads, and app tracking into your contract before you pay.
          </p>
        </div>

        {/* 3 Main Guarantees Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="p-8 rounded-[28px] bg-white/[0.02] border border-white/10" data-reveal>
            <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-[#e4d5b7] mb-6">
              <Clock className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Written Delivery Dates</h3>
            <p className="text-xs text-neutral-400 font-light leading-relaxed">
              Every deliverable date goes into your contract before you pay. If we ever miss a deadline, the financial penalty is on us.
            </p>
          </div>

          <div className="p-8 rounded-[28px] bg-white/[0.02] border border-white/10" data-reveal>
            <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-[#e4d5b7] mb-6">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">A Named Shoot Lead</h3>
            <p className="text-xs text-neutral-400 font-light leading-relaxed">
              One senior lead photographer manages every event of your wedding and knows your family before day one. Zero anonymous substitutes.
            </p>
          </div>

          <div className="p-8 rounded-[28px] bg-white/[0.02] border border-white/10" data-reveal>
            <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-[#e4d5b7] mb-6">
              <Smartphone className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">The Aura Client App</h3>
            <p className="text-xs text-neutral-400 font-light leading-relaxed">
              Every status update, travel bill transparency, 24h teaser, and gallery milestone reaches you on your phone before you think to ask.
            </p>
          </div>
        </div>

        {/* 5-Step Journey Timeline */}
        <div className="mb-16" data-reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-[11px] font-mono-readout text-[#e4d5b7] uppercase tracking-wider block mb-2">
                HOW WE TAKE CARE OF IT
              </span>
              <h3 className="text-2xl sm:text-4xl font-bold text-white">
                From Booking to <span className="font-serif-italic text-[#e4d5b7]">Heirloom Album</span>
              </h3>
            </div>
            <span className="text-[11px] font-mono-readout text-neutral-500 uppercase tracking-wider">
              5 CLEAR MILESTONES
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-stretch">
            {steps.map((step, idx) => (
              <div
                key={step.num}
                data-reveal
                style={{ '--i': idx } as React.CSSProperties}
                className="h-full p-6 rounded-[24px] bg-white/[0.02] border border-white/[0.08] hover:border-[#e4d5b7]/40 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <span className="text-lg font-bold font-mono-readout text-[#e4d5b7]">
                      {step.num}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#e4d5b7]/10 border border-[#e4d5b7]/25 text-[9px] font-mono-readout text-[#e4d5b7] uppercase tracking-wider whitespace-nowrap">
                      {step.badge}
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-white mb-2 leading-snug">
                    {step.title}
                  </h4>
                  <p className="text-xs text-neutral-400 font-light leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* App Status Checklist Showcase */}
        <div className="p-8 sm:p-12 rounded-[28px] bg-gradient-to-r from-[#181a1d] to-[#0f1012] border border-[#e4d5b7]/30 shadow-2xl" data-reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-3 font-mono-readout text-xs">
              <span className="text-[#e4d5b7] uppercase font-bold tracking-wider block mb-4">
                LIVE APP CHECKLIST STATUS
              </span>
              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-between text-neutral-200">
                <span className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-400" /> Contract Signed</span>
                <span className="text-neutral-500">Delivery dates written</span>
              </div>
              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-between text-neutral-200">
                <span className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-400" /> Crunch Call Fixed</span>
                <span className="text-neutral-500">14 Feb • with Lead Director</span>
              </div>
              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-between text-neutral-200">
                <span className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-400" /> OTP Verified</span>
                <span className="text-neutral-500">3 of 3 crew on floor</span>
              </div>
              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-between text-neutral-200">
                <span className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-400" /> Few Snaps Shared</span>
                <span className="text-[#e4d5b7]">22h after ceremony</span>
              </div>
            </div>

            <div className="lg:col-span-6 text-center lg:text-left">
              <h3 className="text-2xl font-bold text-white mb-3">You Never Chase Anyone, Ever.</h3>
              <p className="text-xs text-neutral-300 font-light leading-relaxed mb-6">
                Our client app keeps your entire family updated continuously from contract signature to physical album delivery.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
