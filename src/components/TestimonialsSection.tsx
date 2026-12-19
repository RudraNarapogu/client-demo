import React from 'react';
import { STUDIO_CONTENT } from '../content';
import { Quote, Star, MapPin } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-24 bg-[#0c0d0e] relative border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" data-reveal>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 mb-4">
            <Quote className="w-3.5 h-3.5 text-[#e4d5b7]" />
            <span className="text-[11px] font-mono-readout text-[#e4d5b7] uppercase tracking-wider">
              CLIENT TESTIMONIALS & REVIEWS
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-4">
            How the day <span className="font-serif-italic text-[#e4d5b7]">felt</span>
          </h2>
          <p className="text-base text-neutral-400 font-light leading-relaxed">
            Unfiltered notes from families and couples across Hyderabad, Jubilee Hills, Telangana, and Andhra Pradesh.
          </p>
        </div>

        {/* Testimonials Grid (House style 28px card radius) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {STUDIO_CONTENT.testimonials.map((item, idx) => (
            <div
              key={item.id}
              data-reveal
              style={{ '--i': idx } as React.CSSProperties}
              className="p-8 rounded-[28px] bg-white/[0.02] border border-white/[0.08] hover:border-[#e4d5b7]/40 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* 5-Star Rating Indicator */}
                <div className="flex items-center gap-1 text-[#e4d5b7] mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#e4d5b7]" />
                  ))}
                </div>

                <p className="text-sm text-neutral-200 font-light leading-relaxed italic mb-8">
                  "{item.quote}"
                </p>
              </div>

              <div className="pt-6 border-t border-white/[0.06] flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-white mb-0.5">{item.clientNames}</h3>
                  <span className="text-[11px] font-mono-readout text-[#e4d5b7] block">
                    {item.eventTitle}
                  </span>
                </div>
                <span className="text-[10px] font-mono-readout text-neutral-500">
                  {item.location}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
