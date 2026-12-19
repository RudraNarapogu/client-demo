import React from 'react';
import { Link } from 'react-router-dom';
import { STUDIO_CONTENT } from '../content';
import { CategoryGrid } from '../components/CategoryGrid';
import { DisciplinesScrollStage } from '../components/DisciplinesScrollStage';
import { ScrollPageTurnStage } from '../components/ScrollPageTurnStage';
import { VenueMarquee } from '../components/VenueMarquee';
import { AvailabilityChecker } from '../components/AvailabilityChecker';
import { AppJourneyShowcase } from '../components/AppJourneyShowcase';
import { TeamSection } from '../components/TeamSection';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { WhyChooseUsSection } from '../components/WhyChooseUsSection';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { ArrowRight, Film, Camera } from 'lucide-react';

interface HomePageProps {
  onOpenBooking: () => void;
  onOpenLightbox: (id: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenBooking, onOpenLightbox }) => {
  const featuredPortfolio = STUDIO_CONTENT.portfolio.slice(0, 6);

  const whatsappUrl = `https://wa.me/${STUDIO_CONTENT.brand.whatsappPhone}?text=${encodeURIComponent(
    'Hello Aura Studio! I would like to enquire about photoshoot availability in Hyderabad.'
  )}`;

  return (
    <div className="bg-[#0c0d0e] text-[#e5e5e7]">
      {/* SECTION 1 — CINEMATIC HERO */}
      <section className="relative min-h-[100svh] flex flex-col justify-between pt-32 pb-16 overflow-hidden bg-[#0c0d0e]">
        <div className="absolute inset-0 pointer-events-none opacity-45">
          <img
            src={STUDIO_CONTENT.hero.heroImage}
            alt="Hero Cinematic Background"
            className="w-full h-full object-cover filter contrast-125 brightness-75 transform scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c0d0e] via-[#0c0d0e]/60 to-[#0c0d0e]/80" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full flex-1 flex flex-col justify-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 w-fit mb-6 backdrop-blur-sm">
            <Camera className="w-3.5 h-3.5 text-[#e4d5b7]" />
            <span className="text-[11px] font-mono-readout tracking-widest text-[#e4d5b7] uppercase">
              {STUDIO_CONTENT.hero.eyebrow}
            </span>
          </div>

          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight text-white max-w-5xl leading-[1.02] mb-8">
            {STUDIO_CONTENT.hero.headlineMain}{' '}
            <span className="font-serif-italic text-[#e4d5b7] block sm:inline">
              {STUDIO_CONTENT.hero.italicWord}
            </span>
          </h1>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-8 pt-4 border-t border-white/10 max-w-5xl">
            <p className="text-base sm:text-lg text-neutral-300 max-w-xl font-light leading-relaxed">
              {STUDIO_CONTENT.hero.subline}
            </p>

            <div className="flex items-center gap-4">
              <Link
                to="/portfolio"
                className="px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs uppercase tracking-widest font-semibold transition-all backdrop-blur-md"
              >
                Explore Our Work
              </Link>
              <button
                onClick={onOpenBooking}
                className="px-6 py-3.5 rounded-full bg-[#e4d5b7] hover:bg-white text-[#0c0d0e] text-xs uppercase tracking-widest font-bold transition-all shadow-xl"
              >
                Book Your Session
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* REPEATING HYDERABAD VENUE MARQUEE TICKER */}
      <VenueMarquee />

      {/* SECTION 2 — STUDIO INTRODUCTION */}
      <section className="py-24 bg-[#0c0d0e] border-t border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6" data-reveal>
            <div className="relative rounded-[28px] overflow-hidden aspect-[4/3] bg-neutral-900 border border-white/10 shadow-2xl">
              <img
                src={STUDIO_CONTENT.introduction.editorialImage}
                alt="Studio Story"
                className="w-full h-full object-cover filter contrast-105"
              />
            </div>
          </div>

          <div className="lg:col-span-6" data-reveal>
            <span className="text-xs font-mono-readout text-[#e4d5b7] uppercase tracking-wider block mb-2">
              JUBILEE HILLS STUDIO
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Rooted in Heritage. <span className="font-serif-italic text-[#e4d5b7]">Driven by Emotion.</span>
            </h2>
            <p className="text-sm text-neutral-300 font-light leading-relaxed mb-8">
              {STUDIO_CONTENT.introduction.description}
            </p>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-xs font-bold text-[#e4d5b7] hover:text-white uppercase tracking-wider transition-colors"
            >
              <span>Discover Our Story</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SCROLL-DRIVEN 3D PAGE TURNING ALBUM STAGE ON HOMEPAGE */}
      <ScrollPageTurnStage />

      {/* PINNED SEQUENTIAL SPLIT DECK — PHOTOGRAPHY DISCIPLINES */}
      <DisciplinesScrollStage />

      {/* INSTANT AVAILABILITY CHECKER GATE */}
      <AvailabilityChecker onOpenBooking={onOpenBooking} />

      {/* SECTION 3 — EXPLORE OUR PHOTOGRAPHY (CATEGORIES GRID) */}
      <CategoryGrid />

      {/* SECTION 4 — FEATURED PORTFOLIO MASONRY */}
      <section className="py-24 bg-[#0c0d0e] border-t border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-6" data-reveal>
            <div>
              <span className="text-xs font-mono-readout text-[#e4d5b7] uppercase tracking-wider block mb-2">
                FEATURED ARCHIVE
              </span>
              <h2 className="text-4xl sm:text-5xl font-bold text-white">
                Selected <span className="font-serif-italic text-[#e4d5b7]">Portfolio</span>
              </h2>
            </div>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 text-xs font-bold text-[#e4d5b7] hover:text-white uppercase tracking-wider transition-colors"
            >
              <span>Explore Full Portfolio</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredPortfolio.map((item) => (
              <div
                key={item.id}
                data-reveal
                onClick={() => onOpenLightbox(item.id)}
                className="group cursor-pointer rounded-[28px] bg-white/[0.02] border border-white/[0.08] overflow-hidden hover:border-[#e4d5b7]/50 transition-all duration-500"
              >
                <div className="aspect-[4/3] overflow-hidden bg-black relative">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-house"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0c0d0e] via-transparent to-transparent opacity-60" />
                </div>
                <div className="p-6">
                  <span className="text-[10px] font-mono-readout text-[#e4d5b7] uppercase block mb-1">
                    {item.category} • {item.location}
                  </span>
                  <h3 className="text-xl font-bold text-white group-hover:text-[#e4d5b7] transition-colors mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-neutral-400 font-light line-clamp-2">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 — CINEMATOGRAPHY PREVIEW */}
      <section className="py-24 bg-[#08090a] border-t border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-6 text-center" data-reveal>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 mb-6">
            <Film className="w-3.5 h-3.5 text-[#e4d5b7]" />
            <span className="text-[11px] font-mono-readout text-[#e4d5b7] uppercase tracking-wider">
              4K CINEMATOGRAPHY & TRAILERS
            </span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-bold text-white mb-6 max-w-3xl mx-auto">
            Beyond Photographs. <span className="font-serif-italic text-[#e4d5b7]">Stories in Motion.</span>
          </h2>

          <p className="text-sm text-neutral-300 font-light max-w-xl mx-auto mb-10 leading-relaxed">
            High-definition 4K wedding films, drone aerial cinematography, and vertical teaser reels captured with natural audio design.
          </p>

          <Link
            to="/films"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#e4d5b7] text-[#0c0d0e] font-bold text-xs uppercase tracking-wider hover:bg-white transition-all shadow-xl"
          >
            <span>Explore Our Films</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* BEFORE AFTER RETOUCH COMPARISON */}
      <BeforeAfterSlider />

      {/* APP JOURNEY & GUARANTEES SHOWCASE */}
      <AppJourneyShowcase />

      {/* NAMED TEAM & SHOOT LEADS */}
      <TeamSection />

      {/* SECTION 6 — WHY CHOOSE US */}
      <WhyChooseUsSection />

      {/* SECTION 8 — CUSTOMER TESTIMONIALS */}
      <TestimonialsSection />

      {/* SECTION 9 — FINAL BOOKING SECTION */}
      <section className="py-24 bg-[#0c0d0e] relative border-t border-white/[0.08] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 text-center relative z-10" data-reveal>
          <h2 className="text-4xl sm:text-6xl font-bold text-white mb-6">
            Let's Create Something <span className="font-serif-italic text-[#e4d5b7]">Worth Remembering.</span>
          </h2>
          <p className="text-base text-neutral-300 font-light max-w-xl mx-auto mb-10 leading-relaxed">
            Reserve your date with our Jubilee Hills team for grand weddings, pre-wedding films, and milestone celebrations.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={onOpenBooking}
              className="px-8 py-4 rounded-full bg-[#e4d5b7] text-[#0c0d0e] font-bold text-xs uppercase tracking-wider hover:bg-white transition-all shadow-2xl"
            >
              Book Your Photoshoot
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 font-bold text-xs uppercase tracking-wider flex items-center gap-2 hover:bg-emerald-500/30 transition-all"
            >
              <span>WhatsApp Consultation</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
