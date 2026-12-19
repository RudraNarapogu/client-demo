import React, { useEffect } from 'react';
import { PortfolioItem } from '../types';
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
  if (!item) return null;

  const currentIndex = itemsList.findIndex((i) => i.id === item.id);

  const handlePrev = () => {
    const prevIdx = currentIndex > 0 ? currentIndex - 1 : itemsList.length - 1;
    onNavigate(itemsList[prevIdx]);
  };

  const handleNext = () => {
    const nextIdx = currentIndex < itemsList.length - 1 ? currentIndex + 1 : 0;
    onNavigate(itemsList[nextIdx]);
  };

  // Keyboard navigation support (Escape, ArrowLeft, ArrowRight)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, itemsList]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-2xl animate-house">
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 z-20 w-11 h-11 rounded-full bg-black/60 border border-white/20 text-white flex items-center justify-center hover:bg-white hover:text-black transition-all"
        title="Close (Esc)"
      >
        <X className="w-5 h-5" />
      </button>

      {/* Prev / Next Buttons */}
      <button
        onClick={handlePrev}
        className="absolute left-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-black/60 border border-white/20 text-white flex items-center justify-center hover:bg-[#e4d5b7] hover:text-[#0c0d0e] transition-all"
        title="Previous (Left Arrow)"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        onClick={handleNext}
        className="absolute right-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-black/60 border border-white/20 text-white flex items-center justify-center hover:bg-[#e4d5b7] hover:text-[#0c0d0e] transition-all"
        title="Next (Right Arrow)"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Main Image Stage */}
      <div className="relative w-full max-w-5xl rounded-[28px] bg-[#141517] border border-white/15 overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-2xl">
        <div className="lg:col-span-8 bg-black flex items-center justify-center min-h-[350px] lg:min-h-[550px]">
          <img
            src={item.imageUrl}
            alt={item.title}
            className="w-full h-full max-h-[80vh] object-contain"
          />
        </div>

        {/* Details Column */}
        <div className="lg:col-span-4 p-8 flex flex-col justify-between">
          <div>
            <span className="px-3 py-1 rounded bg-[#e4d5b7]/15 text-[#e4d5b7] text-[10px] font-mono-readout uppercase tracking-wider">
              {item.category} • {currentIndex + 1} / {itemsList.length}
            </span>

            <h3 className="text-2xl font-bold text-white mt-4 mb-2">{item.title}</h3>

            <p className="text-xs text-neutral-300 font-light leading-relaxed mb-6">
              {item.description}
            </p>

            <div className="space-y-3 border-t border-white/10 pt-4 text-xs font-mono-readout text-neutral-400">
              <div className="flex justify-between">
                <span>Client:</span>
                <span className="text-white font-medium">{item.client}</span>
              </div>
              <div className="flex justify-between">
                <span>Location:</span>
                <span className="text-white font-medium flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-[#e4d5b7]" />
                  {item.location}
                </span>
              </div>
              <div className="flex justify-between">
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

          <button
            onClick={onClose}
            className="mt-6 w-full py-3 rounded-full bg-[#e4d5b7] text-[#0c0d0e] font-bold text-xs uppercase tracking-wider hover:bg-white transition-all"
          >
            Close Lightbox
          </button>
        </div>
      </div>
    </div>
  );
};
