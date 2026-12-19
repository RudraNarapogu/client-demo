import React, { useState } from 'react';
import { Calculator, ArrowRight, Check, Sparkles, Sliders } from 'lucide-react';
import { ServicePackage } from '../types';

interface QuoteCalculatorProps {
  onProceedWithQuote: (estimatedAmount: string, summary: string) => void;
}

export const QuoteCalculator: React.FC<QuoteCalculatorProps> = ({ onProceedWithQuote }) => {
  const [eventType, setEventType] = useState<'wedding' | 'editorial' | 'architecture'>('wedding');
  const [days, setDays] = useState<number>(2);
  const [crewSize, setCrewSize] = useState<number>(2);
  const [includeExpressTeaser, setIncludeExpressTeaser] = useState<boolean>(true);
  const [includeDrone, setIncludeDrone] = useState<boolean>(true);
  const [includeMonograph, setIncludeMonograph] = useState<boolean>(true);

  // Dynamic price calculation engine (INR)
  const baseRates = {
    wedding: 120000,
    editorial: 85000,
    architecture: 75000,
  };

  const perDayRate = baseRates[eventType];
  const crewCostPerMemberPerDay = 25000;

  const addOnExpressTeaser = includeExpressTeaser ? 15000 : 0;
  const addOnDrone = includeDrone ? 25000 : 0;
  const addOnMonograph = includeMonograph ? 35000 : 0;

  const totalCalculated =
    perDayRate * days + (crewSize - 1) * crewCostPerMemberPerDay * days + addOnExpressTeaser + addOnDrone + addOnMonograph;

  const formattedTotal = `₹${totalCalculated.toLocaleString('en-IN')}`;
  const summaryText = `${days}-Day ${eventType.toUpperCase()} Commission • ${crewSize} Crew Leads • ${
    includeExpressTeaser ? '24h Teaser • ' : ''
  }${includeDrone ? 'Aerial Drone • ' : ''}${includeMonograph ? 'Archival Monograph' : ''}`;

  return (
    <section id="calculator" className="py-24 bg-[#0c0d0e] relative border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 mb-4">
            <Calculator className="w-3.5 h-3.5 text-[#e4d5b7]" />
            <span className="text-[11px] font-mono-readout text-[#e4d5b7] uppercase tracking-wider">
              INTERACTIVE ESTIMATOR
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-4">
            Build your <span className="font-serif-italic text-[#e4d5b7]">commission quote</span>
          </h2>
          <p className="text-base text-neutral-400 font-light leading-relaxed">
            Configure your event scope, crew size, and deliverables to calculate a instant transparent estimate.
          </p>
        </div>

        {/* Calculator Widget Container - House Style 28px card radius */}
        <div className="max-w-4xl mx-auto rounded-[28px] bg-[#141517] border border-white/15 p-8 sm:p-12 shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Input Parameters Controls */}
            <div className="space-y-6">
              {/* Event Type Select */}
              <div>
                <label className="text-xs font-mono-readout text-neutral-400 uppercase tracking-wider block mb-3">
                  1. Discipline / Commission Type
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['wedding', 'editorial', 'architecture'] as const).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setEventType(type)}
                      className={`py-3 px-2 rounded-xl text-xs font-semibold capitalize border transition-all ${
                        eventType === type
                          ? 'bg-[#e4d5b7] text-[#0c0d0e] border-[#e4d5b7] font-bold shadow-md'
                          : 'bg-white/[0.03] text-neutral-300 border-white/10 hover:border-white/20'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Number of Days Slider */}
              <div>
                <div className="flex justify-between items-center text-xs font-mono-readout mb-2">
                  <span className="text-neutral-400 uppercase">2. Duration (Days):</span>
                  <span className="text-[#e4d5b7] font-bold">{days} {days === 1 ? 'Day' : 'Days'}</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="5"
                  value={days}
                  onChange={(e) => setDays(Number(e.target.value))}
                  className="w-full accent-[#e4d5b7] bg-neutral-800 rounded-lg cursor-pointer h-2"
                />
              </div>

              {/* Crew Size Slider */}
              <div>
                <div className="flex justify-between items-center text-xs font-mono-readout mb-2">
                  <span className="text-neutral-400 uppercase">3. Lead Crew Members:</span>
                  <span className="text-[#e4d5b7] font-bold">{crewSize} Leads</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="4"
                  value={crewSize}
                  onChange={(e) => setCrewSize(Number(e.target.value))}
                  className="w-full accent-[#e4d5b7] bg-neutral-800 rounded-lg cursor-pointer h-2"
                />
              </div>

              {/* Add-ons Checklist */}
              <div>
                <label className="text-xs font-mono-readout text-neutral-400 uppercase tracking-wider block mb-3">
                  4. Deliverables & Add-ons
                </label>
                <div className="space-y-2 text-xs">
                  <label className="flex items-center justify-between p-3 rounded-xl bg-white/[0.03] border border-white/10 cursor-pointer hover:border-white/20">
                    <span className="text-neutral-300">24-Hour Express Teaser Gallery (+₹15,000)</span>
                    <input
                      type="checkbox"
                      checked={includeExpressTeaser}
                      onChange={(e) => setIncludeExpressTeaser(e.target.checked)}
                      className="accent-[#e4d5b7] w-4 h-4"
                    />
                  </label>

                  <label className="flex items-center justify-between p-3 rounded-xl bg-white/[0.03] border border-white/10 cursor-pointer hover:border-white/20">
                    <span className="text-neutral-300">Aerial Drone Spatial Cinematography (+₹25,000)</span>
                    <input
                      type="checkbox"
                      checked={includeDrone}
                      onChange={(e) => setIncludeDrone(e.target.checked)}
                      className="accent-[#e4d5b7] w-4 h-4"
                    />
                  </label>

                  <label className="flex items-center justify-between p-3 rounded-xl bg-white/[0.03] border border-white/10 cursor-pointer hover:border-white/20">
                    <span className="text-neutral-300">Hand-bound Japanese Monograph Album (+₹35,000)</span>
                    <input
                      type="checkbox"
                      checked={includeMonograph}
                      onChange={(e) => setIncludeMonograph(e.target.checked)}
                      className="accent-[#e4d5b7] w-4 h-4"
                    />
                  </label>
                </div>
              </div>
            </div>

            {/* Calculated Output Card */}
            <div className="p-8 rounded-2xl bg-gradient-to-b from-[#1c1d20] to-[#0f1012] border border-[#e4d5b7]/30 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono-readout text-[#e4d5b7] uppercase tracking-wider block mb-2">
                  ESTIMATED COMMISSION TOTAL
                </span>
                <div className="text-5xl font-extrabold text-white font-mono-readout mb-4">
                  {formattedTotal}
                </div>
                <p className="text-xs text-neutral-400 font-mono-readout leading-relaxed border-t border-white/10 pt-4 mb-6">
                  {summaryText}
                </p>

                <div className="space-y-2 text-xs text-neutral-300">
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#e4d5b7]" />
                    <span>Includes high-res digital printing rights</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#e4d5b7]" />
                    <span>Zero hidden travel fees inside Hyderabad ORR</span>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <button
                  onClick={() => onProceedWithQuote(formattedTotal, summaryText)}
                  className="w-full py-4 rounded-full bg-[#e4d5b7] text-[#0c0d0e] font-bold text-xs uppercase tracking-wider hover:bg-white transition-all flex items-center justify-center gap-2 shadow-xl shadow-[#e4d5b7]/10"
                >
                  <span>Proceed with this Estimate</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
