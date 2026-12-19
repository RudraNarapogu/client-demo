import React, { useState, useEffect } from 'react';
import { PortfolioItem } from '../types';
import { StudioApi } from '../services/api';
import { getLenis } from '../hooks/useLenis';
import { Maximize2, Loader2, X, Camera, MapPin, Layers } from 'lucide-react';

export const PortfolioSection: React.FC = () => {
  const [items, setItems] = useState<PortfolioItem[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  const categories = [
    { id: 'all', label: 'All Archives' },
    { id: 'weddings', label: 'Weddings' },
    { id: 'pre-wedding', label: 'Pre-Wedding' },
    { id: 'portraits', label: 'Portraits' },
    { id: 'events', label: 'Events & Galas' },
    { id: 'maternity', label: 'Maternity' },
  ];

  useEffect(() => {
    if (!selectedItem) return;
    const lenis = getLenis();
    document.body.style.overflow = 'hidden';
    lenis?.stop();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
      lenis?.start();
    };
  }, [selectedItem]);

  useEffect(() => {
    fetchWorks(activeCategory);
  }, [activeCategory]);

  const fetchWorks = async (cat: string) => {
    setIsLoading(true);
    const response = await StudioApi.getPortfolio(cat);
    if (response.success && response.data) {
      setItems(response.data);
    }
    setIsLoading(false);
  };

  return (
    <section id="portfolio" className="py-24 bg-[#0c0d0e] relative border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6" data-reveal>
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 mb-4">
              <Layers className="w-3.5 h-3.5 text-[#e4d5b7]" />
              <span className="text-[11px] font-mono-readout text-[#e4d5b7] uppercase tracking-wider">
                CURATED COMMISSIONS ARCHIVE
              </span>
            </div>
            <h2 className="text-4xl sm:text-6xl font-bold tracking-tight text-white leading-tight">
              Curated <span className="font-serif-italic text-[#e4d5b7]">Commissions</span>
            </h2>
          </div>

          {/* Interactive Category Filters */}
          <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-full bg-white/[0.03] border border-white/10">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 ${
                  activeCategory === cat.id
                    ? 'bg-[#e4d5b7] text-[#0c0d0e] shadow-lg shadow-[#e4d5b7]/20 scale-105'
                    : 'text-neutral-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Loading Spinner */}
        {isLoading ? (
          <div className="py-24 flex flex-col items-center justify-center text-neutral-400">
            <Loader2 className="w-8 h-8 animate-spin text-[#e4d5b7] mb-3" />
            <span className="text-xs font-mono-readout tracking-widest uppercase">
              Querying API Archive...
            </span>
          </div>
        ) : items.length === 0 ? (
          <div className="py-20 text-center rounded-[28px] bg-white/[0.02] border border-white/[0.08]">
            <p className="text-sm text-neutral-400 font-light">
              No archived commissions found for this category yet.
            </p>
          </div>
        ) : (
          /* Portfolio Cards Grid with Animated Lens Pan & 3D Tilt */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {items.map((item, idx) => (
              <div
                key={item.id}
                data-reveal
                style={{ '--i': idx % 6 } as React.CSSProperties}
                onClick={() => setSelectedItem(item)}
                className="group cursor-pointer rounded-[28px] bg-white/[0.02] border border-white/[0.08] overflow-hidden hover:border-[#e4d5b7]/60 transition-all duration-500 hover:shadow-2xl hover:shadow-[#e4d5b7]/10 flex flex-col transform hover:-translate-y-1.5"
              >
                {/* Image Lens Container */}
                <div className="relative aspect-[4/3] overflow-hidden bg-neutral-900">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 group-hover:rotate-1 transition-transform duration-700 ease-house filter contrast-105 brightness-95 group-hover:brightness-105"
                  />
                  {/* Subtle Aperture Mask Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0c0d0e] via-transparent to-transparent opacity-75 group-hover:opacity-40 transition-opacity duration-500" />

                  {/* Category Chip */}
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-md bg-black/70 backdrop-blur-md text-[10px] font-mono-readout text-[#e4d5b7] uppercase border border-white/10 shadow-md">
                    {item.category}
                  </span>

                  {/* Zoom Action Icon */}
                  <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300 shadow-xl">
                    <Maximize2 className="w-4 h-4 text-[#e4d5b7]" />
                  </div>
                </div>

                {/* Card Content Meta */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs font-mono-readout text-neutral-400 mb-2">
                      <span className="flex items-center gap-1.5 text-neutral-300">
                        <MapPin className="w-3.5 h-3.5 text-[#e4d5b7]" />
                        {item.location}
                      </span>
                      <span className="text-[#e4d5b7]">{item.year}</span>
                    </div>

                    <h3 className="text-xl font-bold text-white group-hover:text-[#e4d5b7] transition-colors duration-300 mb-2">
                      {item.title}
                    </h3>

                    <p className="text-xs text-neutral-400 line-clamp-2 leading-relaxed font-light">
                      {item.description}
                    </p>
                  </div>

                  {/* Technical Meta Readout */}
                  <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-mono-readout text-neutral-400">
                    <span className="truncate max-w-[150px]">{item.client}</span>
                    <span className="text-[#e4d5b7]/90 font-medium">{item.specs.camera}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* High Resolution Lightbox & Camera Capture Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          onClick={() => setSelectedItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-2xl animate-house"
        >
          <div
            data-lenis-prevent
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[28px] bg-[#141517] border border-white/20 shadow-2xl"
          >
            <button
              onClick={() => setSelectedItem(null)}
              aria-label="Close specs view"
              className="absolute top-4 right-4 sm:top-6 sm:right-6 z-10 w-10 h-10 rounded-full bg-black/70 text-white border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="relative bg-black aspect-square md:aspect-auto">
                <img
                  src={selectedItem.imageUrl}
                  alt={selectedItem.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-8 flex flex-col justify-between">
                <div>
                  <span className="px-3 py-1 rounded-md bg-[#e4d5b7]/15 text-[#e4d5b7] text-[10px] font-mono-readout uppercase tracking-wider">
                    {selectedItem.category} • MASTER ARCHIVE
                  </span>

                  <h3 className="text-3xl font-bold text-white mt-4 mb-2">
                    {selectedItem.title}
                  </h3>

                  <p className="text-sm text-neutral-300 leading-relaxed font-light mb-6">
                    {selectedItem.description}
                  </p>

                  <div className="space-y-3 border-t border-white/10 pt-6 text-xs">
                    <div className="flex justify-between text-neutral-400">
                      <span>Commission Client:</span>
                      <span className="text-white font-medium">{selectedItem.client}</span>
                    </div>
                    <div className="flex justify-between text-neutral-400">
                      <span>Location:</span>
                      <span className="text-white font-medium">{selectedItem.location}</span>
                    </div>
                    <div className="flex justify-between text-neutral-400">
                      <span>Year:</span>
                      <span className="text-white font-medium">{selectedItem.year}</span>
                    </div>
                  </div>

                  <div className="mt-8 p-4 rounded-2xl bg-white/[0.03] border border-white/10">
                    <h4 className="text-xs font-mono-readout text-[#e4d5b7] uppercase tracking-wider mb-3 flex items-center gap-2">
                      <Camera className="w-4 h-4" /> Technical EXIF Log
                    </h4>
                    <div className="grid grid-cols-2 gap-3 text-xs font-mono-readout text-neutral-300">
                      <div>
                        <span className="text-neutral-500 block">Camera:</span>
                        {selectedItem.specs.camera}
                      </div>
                      <div>
                        <span className="text-neutral-500 block">Lens:</span>
                        {selectedItem.specs.lens}
                      </div>
                      <div>
                        <span className="text-neutral-500 block">Exposure:</span>
                        {selectedItem.specs.exposure}
                      </div>
                      <div>
                        <span className="text-neutral-500 block">ISO:</span>
                        {selectedItem.specs.iso}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <button
                    onClick={() => setSelectedItem(null)}
                    className="w-full py-3.5 rounded-full bg-[#e4d5b7] text-[#0c0d0e] font-bold text-xs uppercase tracking-wider hover:bg-white transition-all"
                  >
                    Close Specs View
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
