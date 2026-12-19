import React, { useRef, useEffect, useState } from 'react';
import { BookOpen, MapPin } from 'lucide-react';

interface BookPageData {
  id: number;
  title: string;
  location: string;
  leftImg: string;
  rightImg: string;
  caption: string;
}

const bookPages: BookPageData[] = [
  {
    id: 1,
    title: 'Taj Falaknuma Royal Vows',
    location: 'Hyderabad, Telangana',
    leftImg: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=1200&auto=format&fit=crop',
    rightImg: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop',
    caption: '101-Seat Dining Hall & Unposed Evening Ceremonies',
  },
  {
    id: 2,
    title: 'Chowmahalla Palace Heritage',
    location: 'Hyderabad, Telangana',
    leftImg: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1200&auto=format&fit=crop',
    rightImg: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?q=80&w=1200&auto=format&fit=crop',
    caption: 'Crystal Chandeliers & Talambralu Sacred Rice Shower',
  },
  {
    id: 3,
    title: 'Jubilee Hills Estate Gala',
    location: 'Hyderabad, Telangana',
    leftImg: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?q=80&w=1200&auto=format&fit=crop',
    rightImg: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?q=80&w=1200&auto=format&fit=crop',
    caption: 'Midnight Champagne Toast & Sangeet Choreography',
  },
];

export const ScrollPageTurnStage: React.FC = () => {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  useEffect(() => {
    const handleScroll = () => {
      const stage = stageRef.current;
      if (!stage) return;

      const rect = stage.getBoundingClientRect();
      const stageHeight = rect.height - window.innerHeight;
      if (stageHeight <= 0) return;

      const p = Math.min(1, Math.max(0, -rect.top / stageHeight));
      setScrollProgress(p);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  // Leaf 1 flips right→left across the center spine from p=0.15 to p=0.50
  const leaf1Progress = Math.min(1, Math.max(0, (scrollProgress - 0.15) / 0.35));
  const leaf1Angle = -leaf1Progress * 180;

  // Leaf 2 flips right→left across the center spine from p=0.55 to p=0.90
  const leaf2Progress = Math.min(1, Math.max(0, (scrollProgress - 0.55) / 0.35));
  const leaf2Angle = -leaf2Progress * 180;

  const activePageIdx = leaf2Progress > 0.5 ? 2 : leaf1Progress > 0.5 ? 1 : 0;
  const activePage = bookPages[activePageIdx];

  return (
    <section
      ref={stageRef}
      className="relative min-h-[300svh] bg-[#08090a] border-t border-white/[0.08]"
    >
      {/* Pinned Stage Container */}
      <div className="sticky top-0 h-[100svh] flex flex-col justify-between pt-20 pb-6 sm:pt-24 sm:pb-10 overflow-hidden">
        {/* Stage Header */}
        <div className="max-w-7xl mx-auto px-6 w-full flex flex-col sm:flex-row sm:items-end justify-between gap-4 z-20">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/10 mb-2 text-[#e4d5b7]">
              <BookOpen className="w-3.5 h-3.5" />
              <span className="text-[10px] sm:text-[11px] font-mono-readout uppercase tracking-wider">
                SCROLL-DRIVEN 3D PAGE TURNING ALBUM
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              Heirloom <span className="font-serif-italic text-[#e4d5b7]">Monograph Album</span>
            </h2>
          </div>

          {/* Active Page Indicator */}
          <div className="flex items-center gap-4 text-xs font-mono-readout">
            <span className="text-[#e4d5b7] font-bold text-lg">
              0{activePageIdx + 1}
            </span>
            <span className="text-neutral-500">/ 03 SPREADS</span>

            <div className="w-32 h-1 bg-white/10 rounded-full overflow-hidden relative">
              <div
                className="absolute top-0 bottom-0 left-0 bg-[#e4d5b7] origin-left will-change-transform w-full"
                style={{ transform: `scaleX(${scrollProgress})` }}
              />
            </div>
          </div>
        </div>

        {/* 3D Book Stage Container — no overflow-hidden on perspective wrapper so flips never clip */}
        <div className="max-w-5xl mx-auto px-6 w-full my-auto z-20">
          <div className="relative aspect-[16/9] max-h-[56svh] mx-auto rounded-[24px] sm:rounded-[28px] bg-[#141517] border border-white/15 p-3 sm:p-6 shadow-2xl">
            <div
              className="relative w-full h-full"
              style={{ perspective: '1600px' }}
            >
              {/* Static Base Spread: Left = Spread 1 Left, Right = Spread 3 Right */}
              <div className="grid grid-cols-2 gap-0 h-full w-full rounded-xl sm:rounded-2xl overflow-hidden shadow-inner bg-black">
                {/* Base Left Page (Spread 1 Left) */}
                <div className="relative h-full overflow-hidden border-r border-black/40">
                  <img
                    src={bookPages[0].leftImg}
                    alt="Spread 1 Left"
                    className="w-full h-full object-cover"
                  />
                  <span className="hidden sm:inline-block absolute bottom-3 left-3 px-2.5 py-1 rounded bg-black/70 backdrop-blur-md text-[10px] font-mono-readout text-[#e4d5b7]">
                    ALBUM SPREAD 01
                  </span>
                </div>

                {/* Base Right Page (Spread 3 Right) */}
                <div className="relative h-full overflow-hidden border-l border-black/40">
                  <img
                    src={bookPages[2].rightImg}
                    alt="Spread 3 Right"
                    className="w-full h-full object-cover"
                  />
                  <span className="hidden sm:inline-block absolute bottom-3 right-3 px-2.5 py-1 rounded bg-black/70 backdrop-blur-md text-[10px] font-mono-readout text-[#e4d5b7]">
                    ALBUM SPREAD 03
                  </span>
                </div>
              </div>

              {/* Turning Leaf 2 (Front: Spread 2 Right, Back: Spread 3 Left) */}
              <div
                className="absolute top-0 bottom-0 left-1/2 w-1/2 will-change-transform"
                style={{
                  transformOrigin: 'left center',
                  transformStyle: 'preserve-3d',
                  transform: `rotateY(${leaf2Angle}deg)`,
                  zIndex: leaf2Progress > 0.5 ? 25 : 10,
                }}
              >
                {/* Front Face */}
                <div
                  className="absolute inset-0 overflow-hidden rounded-r-xl sm:rounded-r-2xl bg-black border-l border-black/40 shadow-2xl"
                  style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
                >
                  <img
                    src={bookPages[1].rightImg}
                    alt="Spread 2 Right"
                    className="w-full h-full object-cover"
                  />
                  <div
                    className="absolute inset-0 bg-black pointer-events-none"
                    style={{ opacity: Math.min(0.45, leaf2Progress * 0.6) }}
                  />
                </div>
                {/* Back Face */}
                <div
                  className="absolute inset-0 overflow-hidden rounded-l-xl sm:rounded-l-2xl bg-black border-r border-black/40 shadow-2xl"
                  style={{
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                  }}
                >
                  <img
                    src={bookPages[2].leftImg}
                    alt="Spread 3 Left"
                    className="w-full h-full object-cover"
                  />
                  <div
                    className="absolute inset-0 bg-black pointer-events-none"
                    style={{ opacity: Math.min(0.45, (1 - leaf2Progress) * 0.6) }}
                  />
                </div>
              </div>

              {/* Turning Leaf 1 (Front: Spread 1 Right, Back: Spread 2 Left) */}
              <div
                className="absolute top-0 bottom-0 left-1/2 w-1/2 will-change-transform"
                style={{
                  transformOrigin: 'left center',
                  transformStyle: 'preserve-3d',
                  transform: `rotateY(${leaf1Angle}deg)`,
                  zIndex: leaf1Progress > 0.5 ? 15 : 20,
                }}
              >
                {/* Front Face */}
                <div
                  className="absolute inset-0 overflow-hidden rounded-r-xl sm:rounded-r-2xl bg-black border-l border-black/40 shadow-2xl"
                  style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
                >
                  <img
                    src={bookPages[0].rightImg}
                    alt="Spread 1 Right"
                    className="w-full h-full object-cover"
                  />
                  <span className="hidden sm:inline-block absolute bottom-3 right-3 px-2.5 py-1 rounded bg-black/70 backdrop-blur-md text-[10px] font-mono-readout text-[#e4d5b7]">
                    JAPANESE LINEN BINDING
                  </span>
                  <div
                    className="absolute inset-0 bg-black pointer-events-none"
                    style={{ opacity: Math.min(0.45, leaf1Progress * 0.6) }}
                  />
                </div>
                {/* Back Face */}
                <div
                  className="absolute inset-0 overflow-hidden rounded-l-xl sm:rounded-l-2xl bg-black border-r border-black/40 shadow-2xl"
                  style={{
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                  }}
                >
                  <img
                    src={bookPages[1].leftImg}
                    alt="Spread 2 Left"
                    className="w-full h-full object-cover"
                  />
                  <div
                    className="absolute inset-0 bg-black pointer-events-none"
                    style={{ opacity: Math.min(0.45, (1 - leaf1Progress) * 0.6) }}
                  />
                </div>
              </div>

              {/* Center Book Spine Shadow */}
              <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-6 sm:w-10 bg-gradient-to-r from-transparent via-black/70 to-transparent pointer-events-none z-30" />
            </div>
          </div>

          {/* Active Spread Caption */}
          <div className="mt-5 flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-4 text-xs font-mono-readout text-neutral-400 text-center sm:text-left">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <MapPin className="w-4 h-4 text-[#e4d5b7] shrink-0" />
              <span className="text-white font-bold">{activePage.title}</span>
              <span>({activePage.location})</span>
            </div>
            <p className="text-xs text-neutral-300 font-light">{activePage.caption}</p>
          </div>
        </div>

        {/* Footer Guidance */}
        <div className="max-w-7xl mx-auto px-6 w-full flex items-center justify-between text-[10px] sm:text-[11px] font-mono-readout text-neutral-500 z-20">
          <span>SCROLL DOWN TO TURN MONOGRAPH PAGES</span>
          <span className="hidden sm:inline">HAND-BOUND JAPANESE LINEN MONOGRAPH</span>
        </div>
      </div>
    </section>
  );
};
