import React, { useRef, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { STUDIO_CONTENT } from '../content';
import { Scissors, Sparkles, ArrowRight, Grid } from 'lucide-react';

interface SparkleParticle {
  id: number;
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
      const stepP = rawIdx - idx;

      setActiveIdx(idx);
      setStepProgress(stepP);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [totalCategories]);

  // Canvas Sparkles Effect Generator along the paper tear seam
  useEffect(() => {
    const canvas = sparkCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 800);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 500);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };

    window.addEventListener('resize', handleResize);

    const sparkles: SparkleParticle[] = [];
    let particleId = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // If paper is tearing (stepProgress between 0.45 and 0.95), emit sparkles along diagonal seam
      const isTearing = stepProgress > 0.45 && stepProgress < 0.95;

      if (isTearing) {
        // Emit 3 new sparkles per frame along the diagonal tear line
        for (let k = 0; k < 3; k++) {
          const t = Math.random(); // 0 to 1 along diagonal
          const tearX = t * width;
          const tearY = (1 - t) * height; // Diagonal line from bottom-left to top-right

          sparkles.push({
            id: particleId++,
            x: tearX + (Math.random() - 0.5) * 30,
            y: tearY + (Math.random() - 0.5) * 30,
            vx: (Math.random() - 0.5) * 3,
            vy: (Math.random() - 0.5) * 3 - 1,
            size: Math.random() * 3.5 + 1.5,
            alpha: 1,
            color: Math.random() > 0.3 ? '#e4d5b7' : '#ffffff',
          });
        }
      }

      // Render and update sparkles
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
        sp.alpha -= 0.025;

        if (sp.alpha <= 0) {
          sparkles.splice(i, 1);
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [stepProgress]);

  const activeCategory = categories[activeIdx];

  return (
    <section
      ref={stageRef}
      className="relative min-h-[380svh] bg-[#0c0d0e] border-t border-white/[0.08]"
    >
      {/* Pinned Viewport Container */}
      <div className="sticky top-0 h-[100svh] flex flex-col justify-between py-12 overflow-hidden">
        {/* Stage Header */}
        <div className="max-w-7xl mx-auto px-6 w-full flex flex-col sm:flex-row sm:items-end justify-between gap-6 z-20">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#e4d5b7]/10 border border-[#e4d5b7]/30 mb-3 text-[#e4d5b7]">
              <Sparkles className="w-3.5 h-3.5" />
              <span className="text-[11px] font-mono-readout uppercase tracking-wider">
                PAPER TEARING & SPARKLES REVEAL DECK
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
              Photography <span className="font-serif-italic text-[#e4d5b7]">Disciplines</span>
            </h2>
          </div>

          {/* Counter & Progress */}
          <div className="flex items-center gap-4 text-xs font-mono-readout">
            <span className="text-[#e4d5b7] font-bold text-lg">
              {String(activeIdx + 1).padStart(2, '0')}
            </span>
            <span className="text-neutral-500">/ {String(totalCategories).padStart(2, '0')}</span>

            <div className="w-36 h-1 bg-white/10 rounded-full overflow-hidden relative">
              <div
                className="absolute top-0 bottom-0 left-0 bg-[#e4d5b7] transition-transform duration-75 origin-left"
                style={{ transform: `scaleX(${stageProgress})` }}
              />
            </div>
          </div>
        </div>

        {/* Paper Tearing Stage with Sparkles Burst Canvas */}
        <div className="max-w-7xl mx-auto px-6 w-full flex-1 flex flex-col lg:flex-row items-center justify-between gap-12 my-auto z-20">
          {/* Paper Frame Stage Container */}
          <div className="relative w-full lg:w-3/5 aspect-[16/10] rounded-[28px] overflow-hidden bg-black border border-white/15 shadow-2xl">
            {/* Sparkles Emitter Canvas along paper tear seam */}
            <canvas
              ref={sparkCanvasRef}
              className="absolute inset-0 pointer-events-none z-30"
            />

            {categories.map((cat, idx) => {
              const isCurrent = idx === activeIdx;
              const isNext = idx === activeIdx + 1;

              // Paper tearing parameters
              // Starts tearing at stepProgress > 0.45
              const tearProgress = isCurrent && stepProgress > 0.45 ? (stepProgress - 0.45) * 1.8 : 0;
              const tearAmount = Math.min(100, tearProgress * 100);

              const nextScale = isCurrent ? 0.85 + Math.min(0.15, stepProgress * 0.3) : 0.85;
              const nextOpacity = isCurrent ? Math.min(1, stepProgress * 1.8) : 0;

              if (idx !== activeIdx && idx !== activeIdx + 1) return null;

              // Jagged paper fiber polygon clip paths
              const topPaperMask = 'polygon(0 0, 100% 0, 100% 46%, 88% 52%, 74% 45%, 60% 54%, 46% 47%, 32% 53%, 18% 46%, 0 52%)';
              const bottomPaperMask = 'polygon(0 52%, 18% 46%, 32% 53%, 46% 47%, 60% 54%, 74% 45%, 88% 52%, 100% 46%, 100% 100%, 0 100%)';

              return (
                <div key={cat.id} className="absolute inset-0">
                  {/* Next Image Behind (Emerging through paper tear) */}
                  {isNext && (
                    <div
                      className="absolute inset-0 z-0 transition-all duration-100 ease-out"
                      style={{
                        transform: `scale(${nextScale})`,
                        opacity: nextOpacity,
                      }}
                    >
                      <img
                        src={cat.heroImage || cat.imageUrl}
                        alt={cat.title}
                        className="w-full h-full object-cover filter contrast-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0c0d0e] via-transparent to-transparent opacity-60" />
                    </div>
                  )}

                  {/* Active Paper Top Half (Tears, rotates & curls up-left) */}
                  {isCurrent && (
                    <div
                      className="absolute inset-0 z-10 transition-transform duration-75 ease-out filter drop-shadow-2xl"
                      style={{
                        clipPath: topPaperMask,
                        transform: `translate3d(${-tearAmount * 0.7}%, ${-tearAmount * 0.5}%, 0) rotate(${-tearAmount * 0.08}deg)`,
                        opacity: tearAmount > 95 ? 0 : 1,
                      }}
                    >
                      <img
                        src={cat.heroImage || cat.imageUrl}
                        alt={cat.title}
                        className="w-full h-full object-cover filter contrast-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0c0d0e] via-transparent to-transparent opacity-60 pointer-events-none" />

                      <span className="absolute top-6 left-6 px-3.5 py-1.5 rounded-full bg-black/70 backdrop-blur-md text-[10px] font-mono-readout text-[#e4d5b7] border border-white/10 uppercase shadow-lg">
                        DISCIPLINE 0{idx + 1} • {cat.id}
                      </span>
                    </div>
                  )}

                  {/* Active Paper Bottom Half (Tears, rotates & curls down-right) */}
                  {isCurrent && (
                    <div
                      className="absolute inset-0 z-10 transition-transform duration-75 ease-out filter drop-shadow-2xl"
                      style={{
                        clipPath: bottomPaperMask,
                        transform: `translate3d(${tearAmount * 0.7}%, ${tearAmount * 0.5}%, 0) rotate(${tearAmount * 0.08}deg)`,
                        opacity: tearAmount > 95 ? 0 : 1,
                      }}
                    >
                      <img
                        src={cat.heroImage || cat.imageUrl}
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
          <div className="w-full lg:w-2/5 space-y-6">
            <span className="px-3.5 py-1 rounded-full bg-[#e4d5b7]/15 text-[#e4d5b7] text-[10px] font-mono-readout uppercase font-bold tracking-wider inline-block">
              {activeCategory.subtitle}
            </span>

            <h3 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
              {activeCategory.title}
            </h3>

            <p className="text-xs sm:text-sm text-neutral-300 font-light leading-relaxed">
              {activeCategory.description}
            </p>

            <div className="pt-4">
              <button
                onClick={() => navigate(activeCategory.route)}
                className="px-8 py-4 rounded-full bg-[#e4d5b7] text-[#0c0d0e] font-bold text-xs uppercase tracking-wider flex items-center gap-2 hover:bg-white transition-all shadow-xl"
              >
                <span>Explore Dedicated Page</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="max-w-7xl mx-auto px-6 w-full flex items-center justify-between text-[11px] font-mono-readout text-neutral-500 z-20">
          <span className="flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-[#e4d5b7]" />
            SCROLL TO TEAR PAPER & EMIT SPARKLES
          </span>
          <span className="hidden sm:inline">9 DISCIPLINES IN SEQUENCE</span>
        </div>
      </div>
    </section>
  );
};
