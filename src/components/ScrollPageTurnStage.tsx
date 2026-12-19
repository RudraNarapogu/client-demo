import React, { useRef, useEffect, useState } from 'react';
import { BookOpen, Sparkles, MapPin } from 'lucide-react';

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
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Calculate 3D page flip angle based on scroll progress (0 to -180 deg)
  // Page 1 flips from p=0.15 to p=0.5
  const page1Angle = Math.min(0, Math.max(-180, (-(scrollProgress - 0.15) / 0.35) * 180));
  // Page 2 flips from p=0.55 to p=0.9
  const page2Angle = Math.min(0, Math.max(-180, (-(scrollProgress - 0.55) / 0.35) * 180));

  const activePageIdx = scrollProgress < 0.5 ? 0 : scrollProgress < 0.85 ? 1 : 2;
  const activePage = bookPages[activePageIdx];

  return (
    <section
      ref={stageRef}
      className="relative min-h-[320svh] bg-[#08090a] border-t border-white/[0.08]"
    >
      {/* Pinned Stage Container */}
      <div className="sticky top-0 h-[100svh] flex flex-col justify-between py-12 overflow-hidden">
        {/* Stage Header */}
        <div className="max-w-7xl mx-auto px-6 w-full flex flex-col sm:flex-row sm:items-end justify-between gap-6 z-20">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 mb-3 text-[#e4d5b7]">
              <BookOpen className="w-3.5 h-3.5" />
              <span className="text-[11px] font-mono-readout uppercase tracking-wider">
                SCROLL-DRIVEN 3D PAGE TURNING ALBUM
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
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
                className="absolute top-0 bottom-0 left-0 bg-[#e4d5b7] transition-transform duration-75 origin-left"
                style={{ transform: `scaleX(${scrollProgress})` }}
              />
            </div>
          </div>
        </div>

        {/* 3D Book Stage Container */}
        <div className="max-w-5xl mx-auto px-6 w-full my-auto z-20">
          <div className="relative aspect-[16/9] rounded-[28px] bg-[#141517] border border-white/15 p-4 sm:p-8 shadow-2xl overflow-hidden perspective-card">
            {/* Base Book Underlay (Spread 3) */}
            <div className="grid grid-cols-2 gap-4 h-full relative z-0">
              <div className="relative rounded-2xl overflow-hidden bg-black border border-white/10">
                <img src={bookPages[2].leftImg} alt="Spread 3 Left" className="w-full h-full object-cover" />
              </div>
              <div className="relative rounded-2xl overflow-hidden bg-black border border-white/10">
                <img src={bookPages[2].rightImg} alt="Spread 3 Right" className="w-full h-full object-cover" />
              </div>
            </div>

            {/* Turning Page 2 (Flips on scroll) */}
            <div
              className="absolute inset-4 sm:inset-8 z-10 origin-left transition-transform duration-75 ease-out transform-style-preserve-3d"
              style={{
                transform: `rotateY(${page2Angle}deg)`,
                backfaceVisibility: 'hidden',
              }}
            >
              <div className="grid grid-cols-2 gap-4 h-full">
                <div className="relative rounded-2xl overflow-hidden bg-black border border-white/10 shadow-2xl">
                  <img src={bookPages[1].leftImg} alt="Spread 2 Left" className="w-full h-full object-cover" />
                </div>
                <div className="relative rounded-2xl overflow-hidden bg-black border border-white/10 shadow-2xl">
                  <img src={bookPages[1].rightImg} alt="Spread 2 Right" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>

            {/* Turning Page 1 (Flips on scroll) */}
            <div
              className="absolute inset-4 sm:inset-8 z-20 origin-left transition-transform duration-75 ease-out transform-style-preserve-3d"
              style={{
                transform: `rotateY(${page1Angle}deg)`,
                backfaceVisibility: 'hidden',
              }}
            >
              <div className="grid grid-cols-2 gap-4 h-full">
                <div className="relative rounded-2xl overflow-hidden bg-black border border-white/10 shadow-2xl">
                  <img src={bookPages[0].leftImg} alt="Spread 1 Left" className="w-full h-full object-cover" />
                  <span className="absolute bottom-3 left-3 px-3 py-1 rounded bg-black/70 backdrop-blur-md text-[10px] font-mono-readout text-[#e4d5b7]">
                    ALBUM SPREAD 01
                  </span>
                </div>
                <div className="relative rounded-2xl overflow-hidden bg-black border border-white/10 shadow-2xl">
                  <img src={bookPages[0].rightImg} alt="Spread 1 Right" className="w-full h-full object-cover" />
                  <span className="absolute bottom-3 right-3 px-3 py-1 rounded bg-black/70 backdrop-blur-md text-[10px] font-mono-readout text-[#e4d5b7]">
                    JAPANESE LINEN BINDING
                  </span>
                </div>
              </div>
            </div>

            {/* Book Spine Shadow Overlay */}
            <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-8 bg-gradient-to-r from-black/70 via-black/20 to-black/70 pointer-events-none z-30" />
          </div>

          {/* Active Spread Caption */}
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono-readout text-neutral-400">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#e4d5b7]" />
              <span className="text-white font-bold">{activePage.title}</span>
              <span>({activePage.location})</span>
            </div>
            <p className="text-xs text-neutral-300 font-light">{activePage.caption}</p>
          </div>
        </div>

        {/* Footer Guidance */}
        <div className="max-w-7xl mx-auto px-6 w-full flex items-center justify-between text-[11px] font-mono-readout text-neutral-500 z-20">
          <span>SCROLL DOWN TO TURN MONOGRAPH PAGES</span>
          <span className="hidden sm:inline">HAND-BOUND JAPANESE LINEN MONOGRAPH</span>
        </div>
      </div>
    </section>
  );
};
