import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, Eye } from 'lucide-react';

export const ParticleRainReveal: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isRevealed, setIsRevealed] = useState<boolean>(true);
  const revealedRef = useRef<boolean>(true);

  const sampleImg = 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1600&auto=format&fit=crop';

  useEffect(() => {
    revealedRef.current = isRevealed;
  }, [isRevealed]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let animationFrameId = 0;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 800);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 500);
    let curtainAlpha = revealedRef.current ? 0 : 0.9;

    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };

    window.addEventListener('resize', handleResize, { passive: true });

    const raindrops: { x: number; y: number; length: number; speed: number; opacity: number }[] = [];
    for (let i = 0; i < 45; i++) {
      raindrops.push({
        x: Math.random() * width,
        y: Math.random() * height,
        length: Math.random() * 20 + 10,
        speed: Math.random() * 4 + 2,
        opacity: Math.random() * 0.4 + 0.1,
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Smoothly transition curtain opacity without resetting raindrops
      const targetAlpha = revealedRef.current ? 0 : 0.9;
      curtainAlpha += (targetAlpha - curtainAlpha) * 0.08;

      if (curtainAlpha > 0.01) {
        ctx.fillStyle = `rgba(12, 13, 14, ${curtainAlpha.toFixed(3)})`;
        ctx.fillRect(0, 0, width, height);
      }

      for (let i = 0; i < raindrops.length; i++) {
        const drop = raindrops[i];
        ctx.beginPath();
        ctx.moveTo(drop.x, drop.y);
        ctx.lineTo(drop.x, drop.y + drop.length);
        ctx.strokeStyle = '#e4d5b7';
        ctx.globalAlpha = drop.opacity;
        ctx.lineWidth = 1.2;
        ctx.stroke();

        drop.y += drop.speed;
        if (drop.y > height) {
          drop.y = -20;
          drop.x = Math.random() * width;
        }
      }

      ctx.globalAlpha = 1;
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section className="py-24 bg-[#0c0d0e] relative border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16" data-reveal>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#e4d5b7]" />
            <span className="text-[11px] font-mono-readout text-[#e4d5b7] uppercase tracking-wider">
              PARTICLE RAIN REVEAL ANIMATION
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-4">
            Particle Rain <span className="font-serif-italic text-[#e4d5b7]">Image Reveal</span>
          </h2>
          <p className="text-base text-neutral-400 font-light leading-relaxed">
            Click to curtain or reveal Chowmahalla Palace pre-wedding heritage portraiture through falling golden particle rain.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative aspect-[16/9] rounded-[28px] overflow-hidden bg-neutral-900 border border-white/15 shadow-2xl">
            <img src={sampleImg} alt="Particle Rain Sample" className="w-full h-full object-cover filter contrast-105" />

            <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-10" />

            <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 z-20">
              <button
                onClick={() => setIsRevealed(!isRevealed)}
                className="px-5 py-2.5 sm:px-6 sm:py-3 rounded-full bg-[#e4d5b7] text-[#0c0d0e] font-bold text-xs uppercase tracking-wider flex items-center gap-2 hover:bg-white transition-all shadow-xl"
              >
                <Eye className="w-4 h-4" />
                <span>{isRevealed ? 'Hide Curtain' : 'Reveal Photo'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
