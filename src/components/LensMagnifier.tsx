import React, { useState, useRef } from 'react';
import { Camera } from 'lucide-react';

export const LensMagnifier: React.FC = () => {
  const [lensPos, setLensPos] = useState<{ x: number; y: number; px: number; py: number; w: number; h: number }>({
    x: 50,
    y: 50,
    px: 0,
    py: 0,
    w: 0,
    h: 0,
  });
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const sampleImg = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1600&auto=format&fit=crop';
  const zoom = 2.5;
  const lensSize = 176; // 44 * 4px

  const updateLens = (clientX: number, clientY: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const px = Math.max(0, Math.min(rect.width, clientX - rect.left));
    const py = Math.max(0, Math.min(rect.height, clientY - rect.top));
    setLensPos({
      x: (px / rect.width) * 100,
      y: (py / rect.height) * 100,
      px,
      py,
      w: rect.width,
      h: rect.height,
    });
  };

  const handleMouseMove = (e: React.MouseEvent) => updateLens(e.clientX, e.clientY);

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length > 0) {
      updateLens(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  return (
    <section className="py-24 bg-[#0c0d0e] relative border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" data-reveal>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 mb-4">
            <Camera className="w-3.5 h-3.5 text-[#e4d5b7]" />
            <span className="text-[11px] font-mono-readout text-[#e4d5b7] uppercase tracking-wider">
              100MP MACRO LENS MAGNIFIER
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-4">
            Medium Format <span className="font-serif-italic text-[#e4d5b7]">Clarity & Detail</span>
          </h2>
          <p className="text-base text-neutral-400 font-light leading-relaxed">
            Move your cursor over the fine art bridal portrait to inspect Kundan gold embroidery and Hasselblad 100MP detail sharpness.
          </p>
        </div>

        {/* Magnifier Stage */}
        <div className="max-w-3xl mx-auto">
          <div
            ref={containerRef}
            onMouseEnter={(e) => {
              setIsHovered(true);
              updateLens(e.clientX, e.clientY);
            }}
            onMouseLeave={() => setIsHovered(false)}
            onMouseMove={handleMouseMove}
            onTouchStart={(e) => {
              setIsHovered(true);
              if (e.touches.length > 0) updateLens(e.touches[0].clientX, e.touches[0].clientY);
            }}
            onTouchMove={handleTouchMove}
            onTouchEnd={() => setIsHovered(false)}
            className="relative aspect-[4/5] rounded-[28px] overflow-hidden bg-neutral-900 border border-white/15 cursor-crosshair shadow-2xl touch-none"
          >
            <img
              src={sampleImg}
              alt="Medium Format Bridal Detail"
              draggable={false}
              className="w-full h-full object-cover filter contrast-105 select-none pointer-events-none"
            />

            {/* Lens Glass Magnifier Circle */}
            {isHovered && lensPos.w > 0 && (
              <div
                className="absolute rounded-full border-2 border-[#e4d5b7] shadow-2xl pointer-events-none overflow-hidden z-20"
                style={{
                  width: `${lensSize}px`,
                  height: `${lensSize}px`,
                  left: `${lensPos.x}%`,
                  top: `${lensPos.y}%`,
                  transform: 'translate(-50%, -50%)',
                  backgroundImage: `url(${sampleImg})`,
                  backgroundRepeat: 'no-repeat',
                  backgroundSize: `${lensPos.w * zoom}px ${lensPos.h * zoom}px`,
                  backgroundPosition: `${-(lensPos.px * zoom - lensSize / 2)}px ${-(lensPos.py * zoom - lensSize / 2)}px`,
                }}
              >
                <div className="absolute top-3 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded bg-black/80 text-[8px] font-mono-readout text-[#e4d5b7] whitespace-nowrap">
                  2.5X MACRO LENS
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
