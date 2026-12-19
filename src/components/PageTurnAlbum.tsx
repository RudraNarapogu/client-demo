import React, { useState } from 'react';
import { BookOpen, ChevronRight, ChevronLeft } from 'lucide-react';

interface AlbumPage {
  pageNumber: number;
  title: string;
  leftImg: string;
  rightImg: string;
  caption: string;
}

const albumPages: AlbumPage[] = [
  {
    pageNumber: 1,
    title: 'Sacred Haldi & Mehendi Rituals',
    leftImg: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=1000&auto=format&fit=crop',
    rightImg: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1000&auto=format&fit=crop',
    caption: 'Taj Falaknuma Palace • Haldi Ceremony Morning',
  },
  {
    pageNumber: 2,
    title: 'Traditional Telugu Pelli & Talambralu',
    leftImg: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?q=80&w=1000&auto=format&fit=crop',
    rightImg: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1000&auto=format&fit=crop',
    caption: 'Chowmahalla Palace • Talambralu Sacred Rice Shower',
  },
  {
    pageNumber: 3,
    title: 'Grand Reception & Twilight Toasts',
    leftImg: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?q=80&w=1000&auto=format&fit=crop',
    rightImg: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?q=80&w=1000&auto=format&fit=crop',
    caption: 'Jubilee Hills Private Estate • Midnight Reception Gala',
  },
];

export const PageTurnAlbum: React.FC = () => {
  const [currentPageIdx, setCurrentPageIdx] = useState<number>(0);
  const [isFlipping, setIsFlipping] = useState<boolean>(false);
  const [flipDirection, setFlipDirection] = useState<'next' | 'prev'>('next');

  const currentPage = albumPages[currentPageIdx];
  const nextPageIdx = currentPageIdx < albumPages.length - 1 ? currentPageIdx + 1 : 0;
  const prevPageIdx = currentPageIdx > 0 ? currentPageIdx - 1 : albumPages.length - 1;
  const targetPage = flipDirection === 'next' ? albumPages[nextPageIdx] : albumPages[prevPageIdx];

  const handleTurn = (direction: 'next' | 'prev') => {
    if (isFlipping) return;
    setFlipDirection(direction);
    setIsFlipping(true);
    setTimeout(() => {
      setCurrentPageIdx((prev) =>
        direction === 'next'
          ? prev < albumPages.length - 1 ? prev + 1 : 0
          : prev > 0 ? prev - 1 : albumPages.length - 1
      );
      setIsFlipping(false);
    }, 600);
  };

  return (
    <section className="py-24 bg-[#08090a] relative border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" data-reveal>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 mb-4">
            <BookOpen className="w-3.5 h-3.5 text-[#e4d5b7]" />
            <span className="text-[11px] font-mono-readout text-[#e4d5b7] uppercase tracking-wider">
              3D PAGE TURNING MONOGRAPH ALBUM
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-4">
            3D Page-Turning <span className="font-serif-italic text-[#e4d5b7]">Album Spread</span>
          </h2>
          <p className="text-base text-neutral-400 font-light leading-relaxed">
            Click next or previous to turn the 3D monograph pages and view real wedding album spreads in Japanese linen binding.
          </p>
        </div>

        {/* 3D Book Container */}
        <div className="max-w-5xl mx-auto">
          <div className="relative aspect-[16/9] rounded-[24px] sm:rounded-[28px] bg-[#141517] border border-white/15 p-3 sm:p-6 shadow-2xl">
            <div className="relative w-full h-full" style={{ perspective: '1600px' }}>
              {/* Base Spread Underlay */}
              <div className="grid grid-cols-2 h-full w-full rounded-xl sm:rounded-2xl overflow-hidden bg-black">
                <div className="relative h-full overflow-hidden border-r border-black/40">
                  <img
                    src={isFlipping && flipDirection === 'prev' ? targetPage.leftImg : currentPage.leftImg}
                    alt={`${currentPage.title} Left`}
                    className="w-full h-full object-cover filter contrast-105"
                  />
                  <span className="hidden sm:inline-block absolute bottom-3 left-3 px-2.5 py-1 rounded bg-black/70 backdrop-blur-md text-[9px] font-mono-readout text-[#e4d5b7]">
                    LEFT SPREAD • PAGE {(isFlipping && flipDirection === 'prev' ? targetPage : currentPage).pageNumber * 2 - 1}
                  </span>
                </div>

                <div className="relative h-full overflow-hidden border-l border-black/40">
                  <img
                    src={isFlipping && flipDirection === 'next' ? targetPage.rightImg : currentPage.rightImg}
                    alt={`${currentPage.title} Right`}
                    className="w-full h-full object-cover filter contrast-105"
                  />
                  <span className="hidden sm:inline-block absolute bottom-3 right-3 px-2.5 py-1 rounded bg-black/70 backdrop-blur-md text-[9px] font-mono-readout text-[#e4d5b7]">
                    RIGHT SPREAD • PAGE {(isFlipping && flipDirection === 'next' ? targetPage : currentPage).pageNumber * 2}
                  </span>
                </div>
              </div>

              {/* Animated Turning Leaf */}
              {isFlipping && flipDirection === 'next' && (
                <div
                  className="absolute top-0 bottom-0 left-1/2 w-1/2 z-20"
                  style={{
                    transformOrigin: 'left center',
                    transformStyle: 'preserve-3d',
                    animation: 'pageFlipNext 0.6s cubic-bezier(0.645, 0.045, 0.355, 1) forwards',
                  }}
                >
                  <div
                    className="absolute inset-0 overflow-hidden rounded-r-xl sm:rounded-r-2xl bg-black border-l border-black/40 shadow-2xl"
                    style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
                  >
                    <img src={currentPage.rightImg} alt="" className="w-full h-full object-cover filter contrast-105" />
                  </div>
                  <div
                    className="absolute inset-0 overflow-hidden rounded-l-xl sm:rounded-l-2xl bg-black border-r border-black/40 shadow-2xl"
                    style={{
                      backfaceVisibility: 'hidden',
                      WebkitBackfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)',
                    }}
                  >
                    <img src={targetPage.leftImg} alt="" className="w-full h-full object-cover filter contrast-105" />
                  </div>
                </div>
              )}

              {isFlipping && flipDirection === 'prev' && (
                <div
                  className="absolute top-0 bottom-0 left-0 w-1/2 z-20"
                  style={{
                    transformOrigin: 'right center',
                    transformStyle: 'preserve-3d',
                    animation: 'pageFlipPrev 0.6s cubic-bezier(0.645, 0.045, 0.355, 1) forwards',
                  }}
                >
                  <div
                    className="absolute inset-0 overflow-hidden rounded-l-xl sm:rounded-l-2xl bg-black border-r border-black/40 shadow-2xl"
                    style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
                  >
                    <img src={currentPage.leftImg} alt="" className="w-full h-full object-cover filter contrast-105" />
                  </div>
                  <div
                    className="absolute inset-0 overflow-hidden rounded-r-xl sm:rounded-r-2xl bg-black border-l border-black/40 shadow-2xl"
                    style={{
                      backfaceVisibility: 'hidden',
                      WebkitBackfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)',
                    }}
                  >
                    <img src={targetPage.rightImg} alt="" className="w-full h-full object-cover filter contrast-105" />
                  </div>
                </div>
              )}

              {/* Book Spine Center Divider Shadow */}
              <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-6 sm:w-10 bg-gradient-to-r from-transparent via-black/65 to-transparent pointer-events-none z-30" />
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono-readout text-xs text-neutral-400">
            <button
              onClick={() => handleTurn('prev')}
              disabled={isFlipping}
              className="px-5 py-2.5 rounded-full bg-white/5 border border-white/10 hover:border-[#e4d5b7] text-white flex items-center gap-2 transition-all disabled:opacity-50"
            >
              <ChevronLeft className="w-4 h-4 text-[#e4d5b7]" />
              <span>Previous Page</span>
            </button>

            <div className="text-center">
              <span className="text-white font-bold block">{currentPage.title}</span>
              <span className="text-[10px] text-neutral-500">{currentPage.caption}</span>
            </div>

            <button
              onClick={() => handleTurn('next')}
              disabled={isFlipping}
              className="px-5 py-2.5 rounded-full bg-white/5 border border-white/10 hover:border-[#e4d5b7] text-white flex items-center gap-2 transition-all disabled:opacity-50"
            >
              <span>Next Page</span>
              <ChevronRight className="w-4 h-4 text-[#e4d5b7]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
