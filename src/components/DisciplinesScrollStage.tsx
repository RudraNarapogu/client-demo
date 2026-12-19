import React, { useRef, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { STUDIO_CONTENT } from '../content';
import { Sparkles, ArrowRight } from 'lucide-react';

interface SparkleParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  color: string;
}

export const DisciplinesScrollStage: React.FC = () => {
  const navigate = useNavigate();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const sparkCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const tearingRef = useRef<boolean>(false);

  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [stepProgress, setStepProgress] = useState<number>(0);
  const [stageProgress, setStageProgress] = useState<number>(0);

  const categories = STUDIO_CONTENT.categories;
  const totalCategories = categories.length;

  useEffect(() => {
    const handleScroll = () => {
      const stage = stageRef.current;
      if (!stage) return;

      const rect = stage.getBoundingClientRect();
      const stageHeight = rect.height - window.innerHeight;
      if (stageHeight <= 0) return;

      const p = Math.min(1, Math.max(0, -rect.top / stageHeight));
      setStageProgress(p);

      const rawIdx = p * totalCategories;
      const idx = Math.min(totalCategories - 1, Math.floor(rawIdx));
      const stepP = idx === totalCategories - 1 ? 0 : rawIdx - idx;

      setActiveIdx(idx);
      setStepProgress(stepP);

      // Update ref without restarting the sparkle canvas effect
      tearingRef.current = idx < totalCategories - 1 && stepP > 0.45 && stepP < 0.95;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [totalCategories]);

  // Canvas Sparkles Effect Generator along the horizontal jagged tear seam
  useEffect(() => {
    const canvas = sparkCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let animationFrameId = 0;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 800);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 500);

    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };

    window.addEventListener('resize', handleResize, { passive: true });

    const sparkles: SparkleParticle[] = [];

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      if (tearingRef.current && sparkles.length < 180) {
        // Emit sparkles along the middle horizontal jagged paper tear seam
        for (let k = 0; k < 3; k++) {
          const t = Math.random();
          const tearX = t * width;
          const tearY = height * 0.49 + (Math.random() - 0.5) * 34;

          sparkles.push({
            x: tearX,
            y: tearY,
            vx: (Math.random() - 0.5) * 2.8,
            vy: (Math.random() - 0.5) * 2.8 - 0.6,
            size: Math.random() * 2.8 + 1.2,
            alpha: 1,
            color: Math.random() > 0.3 ? '#e4d5b7' : '#ffffff',
          });
        }
      }

      for (let i = sparkles.length - 1; i >= 0; i--) {
        const sp = sparkles[i];
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2);
        ctx.fillStyle = sp.color;
        ctx.globalAlpha = sp.alpha;
        ctx.shadowBlur = sp.size * 3;
        ctx.shadowColor = '#e4d5b7';
        ctx.fill();

        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.alpha -= 0.028;

        if (sp.alpha <= 0) {
          sparkles.splice(i, 1);
        }
      }

      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const activeCategory = categories[activeIdx];
  const isLastActive = activeIdx === totalCategories - 1;

  // Paper tearing parameters for the current active card (never tear the final card)
  const tearProgress = !isLastActive && stepProgress > 0.45 ? (stepProgress - 0.45) / 0.5 : 0;
  const tearAmount = Math.min(100, Math.max(0, tearProgress * 100));

  // Next image emerging cleanly behind the tear
  const nextScale = 0.88 + Math.min(0.12, Math.max(0, stepProgress - 0.2) * 0.2);
  const nextOpacity = Math.min(1, Math.max(0, (stepProgress - 0.2) / 0.45));

  // Jagged paper fiber polygon clip paths
  const topPaperMask =
    'polygon(0 0, 100% 0, 100% 46%, 88% 52%, 74% 45%, 60% 54%, 46% 47%, 32% 53%, 18% 46%, 0 52%)';
  const bottomPaperMask =
    'polygon(0 52%, 18% 46%, 32% 53%, 46% 47%, 60% 54%, 74% 45%, 88% 52%, 100% 46%, 100% 100%, 0 100%)';

  return (
    <section
      ref={stageRef}
      className="relative min-h-[380svh] bg-[#0c0d0e] border-t border-white/[0.08]"
    >
      {/* Pinned Viewport Container */}
      <div className="sticky top-0 h-[100svh] flex flex-col justify-between pt-20 pb-6 sm:pt-24 sm:pb-10 overflow-hidden">
        {/* Stage Header */}
        <div className="max-w-7xl mx-auto px-6 w-full flex flex-col sm:flex-row sm:items-end justify-between gap-4 z-20">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#e4d5b7]/10 border border-[#e4d5b7]/30 mb-2 text-[#e4d5b7]">
              <Sparkles className="w-3.5 h-3.5" />
              <span className="text-[10px] sm:text-[11px] font-mono-readout uppercase tracking-wider">
                PAPER TEARING & SPARKLES REVEAL DECK
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              Photography <span className="font-serif-italic text-[#e4d5b7]">Disciplines</span>
            </h2>
          </div>

          {/* Counter & Progress */}
          <div className="flex items-center gap-4 text-xs font-mono-readout">
            <span className="text-[#e4d5b7] font-bold text-lg">
              {String(activeIdx + 1).padStart(2, '0')}
            </span>
            <span className="text-neutral-500">/ {String(totalCategories).padStart(2, '0')}</span>

            <div className="w-32 sm:w-36 h-1 bg-white/10 rounded-full overflow-hidden relative">
              <div
                className="absolute top-0 bottom-0 left-0 bg-[#e4d5b7] origin-left will-change-transform w-full"
                style={{ transform: `scaleX(${stageProgress})` }}
              />
            </div>
          </div>
        </div>

        {/* Paper Tearing Stage with Sparkles Burst Canvas */}
        <div className="max-w-7xl mx-auto px-6 w-full flex-1 min-h-0 flex flex-col lg:flex-row items-center justify-center lg:justify-between gap-6 lg:gap-12 my-4 z-20">
          {/* Paper Frame Stage Container */}
          <div className="relative w-full lg:w-3/5 aspect-[16/10] max-h-[42svh] lg:max-h-[58svh] rounded-[24px] sm:rounded-[28px] overflow-hidden bg-black border border-white/15 shadow-2xl">
            {/* Sparkles Emitter Canvas along paper tear seam */}
            <canvas
              ref={sparkCanvasRef}
              className="absolute inset-0 pointer-events-none z-30"
            />

            {/* Static Discipline Badge so it never clips during tear rotation */}
            <span className="absolute top-4 left-4 sm:top-6 sm:left-6 z-40 pointer-events-none px-3 py-1 rounded-full bg-black/70 backdrop-blur-md text-[10px] font-mono-readout text-[#e4d5b7] border border-white/10 uppercase shadow-lg">
              DISCIPLINE {String(activeIdx + 1).padStart(2, '0')} • {activeCategory.id}
            </span>

            {categories.map((cat, idx) => {
              const isCurrent = idx === activeIdx;
              const isNext = idx === activeIdx + 1;

              if (!isCurrent && !isNext) return null;

              const heroSrc = cat.heroImage || cat.imageUrl;

              return (
                <div key={cat.id} className="absolute inset-0">
                  {/* Next Image Behind (Emerging through paper tear) */}
                  {isNext && (
                    <div
                      className="absolute inset-0 z-0 will-change-transform"
                      style={{
                        transform: `scale(${nextScale})`,
                        opacity: nextOpacity,
                      }}
                    >
                      <img
                        src={heroSrc}
                        alt={cat.title}
                        className="w-full h-full object-cover filter contrast-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0c0d0e] via-transparent to-transparent opacity-60" />
                    </div>
                  )}

                  {/* Active Paper Top Half (Tears, rotates & curls up-left) */}
                  {isCurrent && (
                    <div
                      className="absolute inset-0 z-10 will-change-transform"
                      style={{
                        clipPath: tearAmount > 0 ? topPaperMask : 'none',
                        transform:
                          tearAmount > 0
                            ? `translate3d(${-tearAmount * 0.65}%, ${-tearAmount * 0.45}%, 0) rotate(${-tearAmount * 0.08}deg)`
                            : 'translate3d(0, 0, 0)',
                        opacity: tearAmount >= 98 ? 0 : 1,
                      }}
                    >
                      <img
                        src={heroSrc}
                        alt={cat.title}
                        className="w-full h-full object-cover filter contrast-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0c0d0e] via-transparent to-transparent opacity-60 pointer-events-none" />
                    </div>
                  )}

                  {/* Active Paper Bottom Half (Tears, rotates & curls down-right) */}
                  {isCurrent && tearAmount > 0 && (
                    <div
                      className="absolute inset-0 z-10 will-change-transform"
                      style={{
                        clipPath: bottomPaperMask,
                        transform: `translate3d(${tearAmount * 0.65}%, ${tearAmount * 0.45}%, 0) rotate(${tearAmount * 0.08}deg)`,
                        opacity: tearAmount >= 98 ? 0 : 1,
                      }}
                    >
                      <img
                        src={heroSrc}
                        alt={cat.title}
                        className="w-full h-full object-cover filter contrast-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0c0d0e] via-transparent to-transparent opacity-60 pointer-events-none" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Active Category Story Content */}
          <div className="w-full lg:w-2/5 space-y-3 sm:space-y-5">
            <span className="px-3.5 py-1 rounded-full bg-[#e4d5b7]/15 text-[#e4d5b7] text-[10px] font-mono-readout uppercase font-bold tracking-wider inline-block">
              {activeCategory.subtitle}
            </span>

            <h3 className="text-2xl sm:text-4xl font-bold text-white leading-tight">
              {activeCategory.title}
            </h3>

            <p className="text-xs sm:text-sm text-neutral-300 font-light leading-relaxed line-clamp-3 sm:line-clamp-none">
              {activeCategory.description}
            </p>

            <div className="pt-2">
              <button
                onClick={() => navigate(activeCategory.route)}
                className="px-7 py-3.5 rounded-full bg-[#e4d5b7] text-[#0c0d0e] font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2 hover:bg-white transition-all shadow-xl"
              >
                <span>Explore Dedicated Page</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="max-w-7xl mx-auto px-6 w-full flex items-center justify-between text-[10px] sm:text-[11px] font-mono-readout text-neutral-500 z-20">
          <span className="flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-[#e4d5b7]" />
            SCROLL TO TEAR PAPER & EMIT SPARKLES
          </span>
          <span className="hidden sm:inline">{totalCategories} DISCIPLINES IN SEQUENCE</span>
        </div>
      </div>
    </section>
  );
};
