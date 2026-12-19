import React, { useState, useRef } from 'react';
import { SlidersHorizontal } from 'lucide-react';

interface BeforeAfterSample {
  id: string;
  title: string;
  location: string;
  beforeImg: string;
  afterImg: string;
  description: string;
}

const samples: BeforeAfterSample[] = [
  {
    id: 'sample-1',
    title: 'Taj Falaknuma Royal Bridal Portrait',
    location: 'Hyderabad, Telangana',
    beforeImg: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=1200&auto=format&fit=crop&sat=-40&con=90',
    afterImg: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=1200&auto=format&fit=crop',
    description: 'Custom color grading preserving natural skin tones and rich crimson Kanjivaram silk hues.',
  },
  {
    id: 'sample-2',
    title: 'Chowmahalla Palace Twilight Pre-Wedding',
    location: 'Hyderabad, Telangana',
    beforeImg: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1200&auto=format&fit=crop&sat=-30&bri=-10',
    afterImg: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1200&auto=format&fit=crop',
    description: 'Chiaroscuro shadow recovery under vintage crystal palace chandeliers.',
  },
];

export const BeforeAfterSlider: React.FC = () => {
  const [activeSampleIdx, setActiveSampleIdx] = useState<number>(0);
  const [sliderPos, setSliderPos] = useState<number>(50);
  const isDraggingRef = useRef<boolean>(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const sample = samples[activeSampleIdx];

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    if (rect.width <= 0) return;
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(percentage);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    handleMove(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    handleMove(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') setSliderPos((p) => Math.max(0, p - 5));
    if (e.key === 'ArrowRight') setSliderPos((p) => Math.min(100, p + 5));
  };

  return (
    <section className="py-24 bg-[#0c0d0e] relative border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" data-reveal>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 mb-4">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#e4d5b7]" />
            <span className="text-[11px] font-mono-readout text-[#e4d5b7] uppercase tracking-wider">
              BEFORE & AFTER COLOR GRADING SLIDER
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-4">
            Hand-Crafted <span className="font-serif-italic text-[#e4d5b7]">Master Retouching</span>
          </h2>
          <p className="text-base text-neutral-400 font-light leading-relaxed">
            Drag the slider horizontally to compare raw medium-format camera captures against our final color-graded master deliverables.
          </p>
        </div>

        {/* Sample Selection Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {samples.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => {
                setActiveSampleIdx(idx);
                setSliderPos(50);
              }}
              className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all ${
                activeSampleIdx === idx
                  ? 'bg-[#e4d5b7] text-[#0c0d0e] font-bold shadow-lg'
                  : 'bg-white/5 text-neutral-300 hover:text-white border border-white/10'
              }`}
            >
              {s.title}
            </button>
          ))}
        </div>

        {/* Before / After Interactive Comparison Slider Stage */}
        <div className="max-w-5xl mx-auto rounded-[28px] bg-[#141517] border border-white/15 p-4 sm:p-6 shadow-2xl overflow-hidden">
          <div
            ref={containerRef}
            role="slider"
            tabIndex={0}
            aria-label="Before and after comparison slider"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(sliderPos)}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onKeyDown={handleKeyDown}
            className="relative aspect-[16/9] rounded-2xl overflow-hidden cursor-ew-resize select-none bg-black touch-none focus:outline-none focus:ring-2 focus:ring-[#e4d5b7]/60"
          >
            {/* AFTER Image (Full background) */}
            <img
              src={sample.afterImg}
              alt={`${sample.title} After Retouch`}
              draggable={false}
              className="absolute inset-0 w-full h-full object-cover filter contrast-105 pointer-events-none"
            />
            <span className="absolute top-3 right-3 sm:top-4 sm:right-4 px-2.5 sm:px-3 py-1 rounded bg-black/70 backdrop-blur-md text-[9px] sm:text-[10px] font-mono-readout text-[#e4d5b7] uppercase border border-white/10 z-10 pointer-events-none">
              AURA MASTER RETOUCH
            </span>

            {/* BEFORE Image (Clip-path overlay — never squishes on mount or resize) */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <img
                src={sample.beforeImg}
                alt={`${sample.title} Before Retouch`}
                draggable={false}
                className="w-full h-full object-cover filter brightness-90"
              />
              <span className="absolute top-3 left-3 sm:top-4 sm:left-4 px-2.5 sm:px-3 py-1 rounded bg-black/70 backdrop-blur-md text-[9px] sm:text-[10px] font-mono-readout text-neutral-300 uppercase border border-white/10 z-10">
                RAW CAPTURE
              </span>
            </div>

            {/* Vertical Divider Line with Handle */}
            <div
              className="absolute inset-y-0 w-0.5 bg-[#e4d5b7] shadow-2xl z-20 pointer-events-none"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#e4d5b7] text-[#0c0d0e] flex items-center justify-center shadow-2xl border-2 border-white">
                <SlidersHorizontal className="w-5 h-5" />
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono-readout text-neutral-400">
            <div>
              <span className="text-white font-bold block">{sample.title}</span>
              <span>{sample.location}</span>
            </div>
            <p className="text-xs text-neutral-300 font-light max-w-md">{sample.description}</p>
          </div>
        </div>
      </div>
    </section>
  );
};
