import React from 'react';
import { MapPin } from 'lucide-react';

const venues = [
  'Taj Falaknuma Palace',
  'Chowmahalla Palace',
  'Golconda Fort',
  'Ramoji Film City',
  'N Convention',
  'Statue of Equality',
  'Momentous Weddings Convention',
  'JPL Convention',
  'Sapthaa Conventions',
  'Ayana Resorts',
  'Jubilee Hills Estates',
  'Banjara Hills Palaces',
  'Novotel Vijayawada',
  'Kurnool Convention Centre',
];

export const VenueMarquee: React.FC = () => {
  return (
    <div className="py-8 bg-[#0a0b0c] border-y border-white/[0.08] overflow-hidden select-none">
      <div className="animate-marquee whitespace-nowrap">
        {[0, 1].map((copyIdx) => (
          <div
            key={copyIdx}
            aria-hidden={copyIdx === 1}
            className="flex shrink-0 items-center gap-8 pr-8"
          >
            {venues.map((venue, idx) => (
              <div
                key={`${copyIdx}-${idx}`}
                className="flex items-center gap-3 text-xs font-mono-readout text-neutral-400 uppercase tracking-widest shrink-0"
              >
                <MapPin className="w-3.5 h-3.5 text-[#e4d5b7]" />
                <span className="text-white font-medium">{venue}</span>
                <span className="text-[#e4d5b7]/40 font-bold">•</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};
