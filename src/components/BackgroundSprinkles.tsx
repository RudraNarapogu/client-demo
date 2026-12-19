import React, { useEffect, useRef } from 'react';

interface StarParticle {
  x: number;
  y: number;
  radius: number;
  baseAlpha: number;
  twinkleSpeed: number;
  twinkleOffset: number;
  color: string;
  speedY: number;
}

export const BackgroundSprinkles: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize, { passive: true });

    // Subtle star colors (Champagne Gold, Diamond White, Soft Platinum)
    const starColors = ['#e4d5b7', '#ffffff', '#f2eee6', '#d8ceb9'];

    // Generate 90 micro stardust star particles
    const starCount = 90;
    const stars: StarParticle[] = [];

    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.5 + 0.5, // 0.5px to 2px small micro sparkles
        baseAlpha: Math.random() * 0.5 + 0.15,
        twinkleSpeed: Math.random() * 0.03 + 0.01,
        twinkleOffset: Math.random() * Math.PI * 2,
        color: starColors[Math.floor(Math.random() * starColors.length)],
        speedY: -(Math.random() * 0.15 + 0.05), // Ultra gentle drift
      });
    }

    let time = 0;

    const render = () => {
      time += 1;
      ctx.clearRect(0, 0, width, height);

      // 1. Faint cosmic ambient radial nebula glows in background (3-5% opacity)
      const grad1 = ctx.createRadialGradient(width * 0.2, height * 0.3, 0, width * 0.2, height * 0.3, width * 0.5);
      grad1.addColorStop(0, 'rgba(228, 213, 183, 0.035)'); // Subtle champagne nebula glow
      grad1.addColorStop(1, 'rgba(12, 13, 14, 0)');
      ctx.fillStyle = grad1;
      ctx.fillRect(0, 0, width, height);

      const grad2 = ctx.createRadialGradient(width * 0.8, height * 0.7, 0, width * 0.8, height * 0.7, width * 0.5);
      grad2.addColorStop(0, 'rgba(30, 28, 45, 0.06)'); // Soft deep cosmic dusk tint
      grad2.addColorStop(1, 'rgba(12, 13, 14, 0)');
      ctx.fillStyle = grad2;
      ctx.fillRect(0, 0, width, height);

      // 2. Render small sparkling/twinkling stardust points
      for (let i = 0; i < stars.length; i++) {
        const star = stars[i];

        // Sine wave opacity twinkling calculation
        const alpha = star.baseAlpha + Math.sin(time * star.twinkleSpeed + star.twinkleOffset) * 0.25;
        const currentAlpha = Math.max(0.05, Math.min(0.8, alpha));

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = star.color;
        ctx.globalAlpha = currentAlpha;
        ctx.shadowBlur = star.radius * 3;
        ctx.shadowColor = '#e4d5b7';
        ctx.fill();

        // Slow upward floating drift
        star.y += star.speedY;
        if (star.y < -10) {
          star.y = height + 10;
          star.x = Math.random() * width;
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
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden opacity-70">
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
};
