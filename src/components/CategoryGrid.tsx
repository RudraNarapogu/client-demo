import React from 'react';
import { useNavigate } from 'react-router-dom';
import { STUDIO_CONTENT } from '../content';
import { ArrowRight, Grid } from 'lucide-react';

export const CategoryGrid: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section id="categories" className="py-24 bg-[#0c0d0e] relative border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" data-reveal>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 mb-4">
            <Grid className="w-3.5 h-3.5 text-[#e4d5b7]" />
            <span className="text-[11px] font-mono-readout text-[#e4d5b7] uppercase tracking-wider">
              EXPLORE OUR PHOTOGRAPHY DISCIPLINES
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-4">
            Our Photography <span className="font-serif-italic text-[#e4d5b7]">Disciplines</span>
          </h2>
          <p className="text-base text-neutral-400 font-light leading-relaxed">
            From grand royal weddings in Hyderabad to intimate portraits and high fashion editorials.
          </p>
        </div>

        {/* Category Cards Grid with Alternating Distinct Hover Animations */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {STUDIO_CONTENT.categories.map((cat, idx) => {
            const isEven = idx % 2 === 0;

            return (
              <div
                key={cat.id}
                data-reveal
                style={{ '--i': idx % 3 } as React.CSSProperties}
                onClick={() => navigate(cat.route)}
                className="group cursor-pointer rounded-[28px] bg-white/[0.02] border border-white/[0.08] overflow-hidden hover:border-[#e4d5b7]/50 transition-all duration-500 hover:shadow-2xl hover:shadow-[#e4d5b7]/10 flex flex-col justify-between"
              >
                <div>
                  {/* Image Lens Container with Alternating Animation Effects */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-neutral-900">
                    <img
                      src={cat.imageUrl}
                      alt={cat.title}
                      className={`w-full h-full object-cover transition-transform duration-700 ease-house filter contrast-105 ${
                        isEven
                          ? 'group-hover:scale-110 group-hover:rotate-1'
                          : 'group-hover:scale-108 group-hover:-rotate-1 fashion-clip-mask'
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0c0d0e] via-transparent to-transparent opacity-80 group-hover:opacity-30 transition-opacity duration-500" />

                    <span className="absolute top-4 left-4 px-2.5 py-1 rounded bg-black/70 backdrop-blur-md text-[9px] font-mono-readout text-[#e4d5b7] border border-white/10 uppercase shadow-lg">
                      0{idx + 1} • {cat.id}
                    </span>
                  </div>

                  {/* Content Meta */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white group-hover:text-[#e4d5b7] transition-colors mb-1">
                      {cat.title}
                    </h3>
                    <h4 className="text-xs font-mono-readout text-[#e4d5b7]/80 mb-3">
                      {cat.subtitle}
                    </h4>
                    <p className="text-xs text-neutral-400 line-clamp-3 leading-relaxed font-light">
                      {cat.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2">
                  <span className="inline-flex items-center gap-2 text-xs font-bold text-[#e4d5b7] group-hover:text-white transition-colors">
                    <span>Explore Dedicated Page</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
