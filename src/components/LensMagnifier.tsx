import React, { useState, useRef } from 'react';
import { Camera, Sparkles } from 'lucide-react';

export const LensMagnifier: React.FC = () => {
  const [lensPos, setLensPos] = useState<{ x: number; y: number }>({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const sampleImg = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1600&auto=format&fit=crop';

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setLensPos({ x: Math.max(0, Math.min(100, x)), y: Math.max(0, Math.min(100, y)) });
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
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onMouseMove={handleMouseMove}
            className="relative aspect-[4/5] rounded-[28px] overflow-hidden bg-neutral-900 border border-white/15 cursor-crosshair shadow-2xl"
          >
            <img
              src={sampleImg}
              alt="Medium Format Bridal Detail"
              className="w-full h-full object-cover filter contrast-105"
            />

            {/* Lens Glass Magnifier Circle */}
            {isHovered && (
              <div
                className="absolute w-44 h-44 rounded-full border-2 border-[#e4d5b7] shadow-2xl pointer-events-none overflow-hidden transform -translate-x-1/2 -translate-y-1/2 z-20 backdrop-blur-sm"
                style={{
                  left: `${lensPos.x}%`,
                  top: `${lensPos.y}%`,
                  backgroundImage: `url(${sampleImg})`,
                  backgroundPosition: `${lensPos.x}% ${lensPos.y}%`,
                  backgroundSize: '280%',
                }}
              >
                <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/80 text-[8px] font-mono-readout text-[#e4d5b7]">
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
