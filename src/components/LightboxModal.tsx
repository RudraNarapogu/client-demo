import React, { useEffect, useCallback } from 'react';
import { PortfolioItem } from '../types';
import { getLenis } from '../hooks/useLenis';
import { X, ChevronLeft, ChevronRight, Camera, MapPin } from 'lucide-react';

interface LightboxModalProps {
  item: PortfolioItem | null;
  itemsList: PortfolioItem[];
  onClose: () => void;
  onNavigate: (newItem: PortfolioItem) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  item,
  itemsList,
  onClose,
  onNavigate,
}) => {
  const currentIndex = item ? itemsList.findIndex((i) => i.id === item.id) : -1;

  const handlePrev = useCallback(() => {
    if (!item || itemsList.length === 0) return;
    const prevIdx = currentIndex > 0 ? currentIndex - 1 : itemsList.length - 1;
    onNavigate(itemsList[prevIdx]);
  }, [item, currentIndex, itemsList, onNavigate]);

  const handleNext = useCallback(() => {
    if (!item || itemsList.length === 0) return;
    const nextIdx = currentIndex < itemsList.length - 1 ? currentIndex + 1 : 0;
    onNavigate(itemsList[nextIdx]);
  }, [item, currentIndex, itemsList, onNavigate]);

  // Lock body scroll & pause Lenis when open; keyboard navigation (always called before early return)
  useEffect(() => {
    if (!item) return;

    const lenis = getLenis();
    document.body.style.overflow = 'hidden';
    lenis?.stop();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
      lenis?.start();
    };
  }, [item, onClose, handlePrev, handleNext]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/95 backdrop-blur-2xl animate-house"
    >
      {/* Close button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        className="absolute top-4 right-4 sm:top-6 sm:right-6 z-30 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/70 border border-white/20 text-white flex items-center justify-center hover:bg-white hover:text-black transition-all"
        title="Close (Esc)"
        aria-label="Close lightbox"
      >
        <X className="w-5 h-5" />
      </button>

      {/* Prev / Next Buttons (Desktop edge overlay) */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          handlePrev();
        }}
        className="hidden sm:flex absolute left-4 lg:left-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-black/70 border border-white/20 text-white items-center justify-center hover:bg-[#e4d5b7] hover:text-[#0c0d0e] transition-all"
        title="Previous (Left Arrow)"
        aria-label="Previous image"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        onClick={(e) => {
          e.stopPropagation();
          handleNext();
        }}
        className="hidden sm:flex absolute right-4 lg:right-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-black/70 border border-white/20 text-white items-center justify-center hover:bg-[#e4d5b7] hover:text-[#0c0d0e] transition-all"
        title="Next (Right Arrow)"
        aria-label="Next image"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Main Image Stage */}
      <div
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-[28px] bg-[#141517] border border-white/15 grid grid-cols-1 lg:grid-cols-12 shadow-2xl"
      >
        <div className="lg:col-span-8 bg-black flex items-center justify-center min-h-[260px] sm:min-h-[380px] lg:min-h-[550px]">
          <img
            src={item.imageUrl}
            alt={item.title}
            className="w-full h-full max-h-[55vh] lg:max-h-[82vh] object-contain"
          />
        </div>

        {/* Details Column */}
        <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <span className="px-3 py-1 rounded bg-[#e4d5b7]/15 text-[#e4d5b7] text-[10px] font-mono-readout uppercase tracking-wider inline-block">
              {item.category} • {currentIndex + 1} / {itemsList.length}
            </span>

            <h3 className="text-2xl font-bold text-white mt-4 mb-2">{item.title}</h3>

            <p className="text-xs text-neutral-300 font-light leading-relaxed mb-6">
              {item.description}
            </p>

            <div className="space-y-3 border-t border-white/10 pt-4 text-xs font-mono-readout text-neutral-400">
              <div className="flex justify-between gap-2">
                <span>Client:</span>
                <span className="text-white font-medium text-right">{item.client}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span>Location:</span>
                <span className="text-white font-medium flex items-center gap-1 text-right">
                  <MapPin className="w-3 h-3 text-[#e4d5b7] shrink-0" />
                  {item.location}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span>Year:</span>
                <span className="text-white font-medium">{item.year}</span>
              </div>
            </div>

            <div className="mt-6 p-4 rounded-xl bg-white/[0.03] border border-white/10 text-xs font-mono-readout">
              <h4 className="text-[11px] text-[#e4d5b7] uppercase mb-2 flex items-center gap-1.5">
                <Camera className="w-3.5 h-3.5" /> Technical EXIF Log
              </h4>
              <div className="grid grid-cols-2 gap-2 text-neutral-300 text-[11px]">
                <div><span className="text-neutral-500">Camera:</span> {item.specs.camera}</div>
                <div><span className="text-neutral-500">Lens:</span> {item.specs.lens}</div>
                <div><span className="text-neutral-500">Exposure:</span> {item.specs.exposure}</div>
                <div><span className="text-neutral-500">ISO:</span> {item.specs.iso}</div>
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            {/* Mobile Prev / Next Controls */}
            <div className="flex sm:hidden items-center gap-3">
              <button
                onClick={handlePrev}
                className="flex-1 py-2.5 rounded-full bg-white/5 border border-white/15 text-white text-xs font-mono-readout flex items-center justify-center gap-1"
              >
                <ChevronLeft className="w-4 h-4 text-[#e4d5b7]" /> Prev
              </button>
              <button
                onClick={handleNext}
                className="flex-1 py-2.5 rounded-full bg-white/5 border border-white/15 text-white text-xs font-mono-readout flex items-center justify-center gap-1"
              >
                Next <ChevronRight className="w-4 h-4 text-[#e4d5b7]" />
              </button>
            </div>

            <button
              onClick={onClose}
              className="w-full py-3 rounded-full bg-[#e4d5b7] text-[#0c0d0e] font-bold text-xs uppercase tracking-wider hover:bg-white transition-all"
            >
              Close Lightbox
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
