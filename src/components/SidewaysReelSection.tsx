import React, { useRef, useEffect, useState } from 'react';
import { STUDIO_CONTENT } from '../content';
import { Sparkles, MapPin } from 'lucide-react';

export const SidewaysReelSection: React.FC = () => {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [progress, setProgress] = useState<number>(0);

  useEffect(() => {
    const handleScroll = () => {
      const stage = stageRef.current;
      const track = trackRef.current;
      if (!stage || !track) return;

      const rect = stage.getBoundingClientRect();
      const stageHeight = rect.height - window.innerHeight;
      if (stageHeight <= 0) return;

      // Scroll progress within pinned stage (0 to 1)
      const scrollProgress = Math.min(1, Math.max(0, -rect.top / stageHeight));
      setProgress(scrollProgress);

      // Travel stops precisely when the last card aligns inside the viewport right padding
      const travel = Math.max(0, track.scrollWidth - window.innerWidth);
      const translateX = scrollProgress * travel;

      track.style.transform = `translate3d(${-translateX}px, 0, 0)`;

      const totalItems = STUDIO_CONTENT.sidewaysReel.length;
      const currentIdx = Math.min(totalItems - 1, Math.floor(scrollProgress * totalItems));
      setActiveIdx(currentIdx);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <section
      ref={stageRef}
      className="relative min-h-[260svh] bg-[#0c0d0e] border-t border-white/[0.08]"
    >
      {/* Pinned Stage Container */}
      <div className="sticky top-0 h-[100svh] flex flex-col justify-center overflow-hidden pt-20 pb-8">
        {/* Intro Header & Progress Bar */}
        <div className="max-w-7xl mx-auto px-6 w-full mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6 z-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#e4d5b7]" />
              <span className="text-[11px] font-mono-readout text-[#e4d5b7] uppercase tracking-wider">
                SIDEWAYS CINEMATIC REEL
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
              Four Moments in <span className="font-serif-italic text-[#e4d5b7]">Four Frames</span>
            </h2>
          </div>

          {/* Active Frame Counter & Progress Bar */}
          <div className="flex items-center gap-4 text-xs font-mono-readout">
            <span className="font-bold text-lg text-[#e4d5b7]">
              0{activeIdx + 1}
            </span>
            <span className="text-neutral-500">/ 0{STUDIO_CONTENT.sidewaysReel.length}</span>

            <div className="w-32 h-1 bg-white/10 rounded-full overflow-hidden relative">
              <div
                className="absolute top-0 bottom-0 left-0 bg-[#e4d5b7] origin-left will-change-transform w-full"
                style={{ transform: `scaleX(${progress})` }}
              />
            </div>
          </div>
        </div>

        {/* Sideways Track - Transforms sideways directly during scroll */}
        <div className="w-full overflow-hidden">
          <div
            ref={trackRef}
            className="flex gap-6 sm:gap-8 px-6 sm:px-16 w-max will-change-transform"
          >
            {STUDIO_CONTENT.sidewaysReel.map((item, idx) => {
              const isActive = idx === activeIdx;

              return (
                <div
                  key={item.id}
                  className={`shrink-0 w-[82vw] sm:w-[480px] lg:w-[560px] rounded-[28px] bg-white/[0.02] border overflow-hidden transition-all duration-500 ${
                    isActive
                      ? 'border-[#e4d5b7] scale-100 opacity-100 shadow-2xl shadow-[#e4d5b7]/10'
                      : 'border-white/[0.08] scale-95 opacity-55 filter grayscale-[25%]'
                  }`}
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-black">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="w-full h-full object-cover transform scale-105 transition-transform duration-700 ease-house"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0c0d0e] via-transparent to-transparent opacity-60" />

                    <span className="absolute top-4 left-4 px-3 py-1 rounded-md bg-black/70 backdrop-blur-md text-[10px] font-mono-readout text-[#e4d5b7] border border-white/10">
                      FRAME {item.number}
                    </span>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs font-mono-readout text-neutral-400 mb-2">
                      <MapPin className="w-3.5 h-3.5 text-[#e4d5b7]" />
                      <span>{item.location}</span>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-xs text-neutral-400 font-light leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
