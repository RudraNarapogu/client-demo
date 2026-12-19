import React from 'react';
import { Link } from 'react-router-dom';
import { STUDIO_CONTENT } from '../content';
import { ScrollPageTurnStage } from '../components/ScrollPageTurnStage';
import { DisciplinesScrollStage } from '../components/DisciplinesScrollStage';
import { VenueMarquee } from '../components/VenueMarquee';
import { AvailabilityChecker } from '../components/AvailabilityChecker';
import { AppJourneyShowcase } from '../components/AppJourneyShowcase';
import { TeamSection } from '../components/TeamSection';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { FaqSection } from '../components/FaqSection';
import { getLenis } from '../hooks/useLenis';
import { ArrowRight, Film, Camera, MapPin, MessageSquare } from 'lucide-react';

interface HomePageProps {
  onOpenBooking: () => void;
  onOpenLightbox: (id: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenBooking, onOpenLightbox }) => {
  const featuredPortfolio = STUDIO_CONTENT.portfolio.slice(0, 6);

  const whatsappUrl = `https://wa.me/${STUDIO_CONTENT.brand.whatsappPhone}?text=${encodeURIComponent(
    'Hello Aura Studio! I would like to enquire about photoshoot availability in Hyderabad.'
  )}`;

  const scrollToAvailability = () => {
    const target = document.getElementById('availability');
    if (!target) return;
    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(target, { offset: -40 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-[#0c0d0e] text-[#e5e5e7]">
      {/* 1. OUTCOME HERO + LOCAL SCALE PROOF */}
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

          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight text-white max-w-5xl leading-[1.02] mb-6">
            {STUDIO_CONTENT.hero.headlineMain}{' '}
            <span className="font-serif-italic text-[#e4d5b7] block sm:inline">
              {STUDIO_CONTENT.hero.italicWord}
            </span>
          </h1>

          <p className="text-xs sm:text-sm font-mono-readout text-[#e4d5b7]/90 tracking-wider uppercase mb-8">
            Jubilee Hills, Hyderabad • 500+ Weddings Captured • Both Families in the Frame
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-8 pt-6 border-t border-white/10 max-w-5xl">
            <p className="text-base sm:text-lg text-neutral-300 max-w-xl font-light leading-relaxed">
              Natural, alive, unposed celebrations from a team that puts your named crew and delivery dates in writing.
            </p>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4 shrink-0">
              <button
                onClick={scrollToAvailability}
                className="px-6 py-3.5 rounded-full bg-[#e4d5b7] hover:bg-white text-[#0c0d0e] text-xs uppercase tracking-widest font-bold transition-all shadow-xl"
              >
                Check My Date
              </button>
              <Link
                to="/portfolio"
                className="px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs uppercase tracking-widest font-semibold transition-all backdrop-blur-md"
              >
                Explore Our Work
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. IMMEDIATE VISUAL PROOF — SELECTED WEDDINGS & FILMS */}
      <section className="py-24 bg-[#0c0d0e] border-t border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-14 gap-6" data-reveal>
            <div>
              <span className="text-xs font-mono-readout text-[#e4d5b7] uppercase tracking-wider block mb-2">
                REAL WEDDINGS &amp; STORIES
              </span>
              <h2 className="text-4xl sm:text-5xl font-bold text-white">
                Selected <span className="font-serif-italic text-[#e4d5b7]">Portfolio</span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/films"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.04] border border-white/10 hover:border-[#e4d5b7]/50 text-xs font-semibold text-white uppercase tracking-wider transition-all"
              >
                <Film className="w-3.5 h-3.5 text-[#e4d5b7]" />
                <span>Watch 4K Films</span>
              </Link>
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-2 text-xs font-bold text-[#e4d5b7] hover:text-white uppercase tracking-wider transition-colors"
              >
                <span>Full Archive</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredPortfolio.map((item, idx) => (
              <div
                key={item.id}
                data-reveal
                style={{ '--i': idx % 3 } as React.CSSProperties}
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

      {/* 3. ANTI-PAIN PHILOSOPHY — "WE NEVER ASK YOU TO POSE" */}
      <section className="py-24 bg-[#08090a] border-t border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6" data-reveal>
            <div className="relative rounded-[28px] overflow-hidden aspect-[4/3] bg-neutral-900 border border-white/10 shadow-2xl">
              <img
                src={STUDIO_CONTENT.introduction.editorialImage}
                alt="Unposed Telugu Wedding Moments"
                className="w-full h-full object-cover filter contrast-105"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6" data-reveal>
            <div>
              <span className="text-xs font-mono-readout text-[#e4d5b7] uppercase tracking-wider block mb-2">
                OUR APPROACH
              </span>
              <h2 className="text-4xl sm:text-5xl font-bold text-white leading-tight">
                We never ask you to <span className="font-serif-italic text-[#e4d5b7]">pose.</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-6 rounded-[24px] bg-white/[0.02] border border-white/[0.08]">
                <h3 className="text-xs font-mono-readout text-[#e4d5b7] uppercase tracking-wider mb-2">
                  What It Means
                </h3>
                <p className="text-xs text-neutral-300 font-light leading-relaxed">
                  We don’t stop a ritual for a photo or make your elders wait under harsh lights. Your wedding runs at the tempo it was meant to.
                </p>
              </div>

              <div className="p-6 rounded-[24px] bg-white/[0.02] border border-white/[0.08]">
                <h3 className="text-xs font-mono-readout text-[#e4d5b7] uppercase tracking-wider mb-2">
                  How It Works
                </h3>
                <p className="text-xs text-neutral-300 font-light leading-relaxed">
                  Portraits still happen—fast, natural, in flattering light. The rest of the day we blend in with your family and catch the moment as it unfolds.
                </p>
              </div>
            </div>

            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-xs font-bold text-[#e4d5b7] hover:text-white uppercase tracking-wider transition-colors pt-2"
            >
              <span>Discover Our Studio Story</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. HARD RISK REVERSAL + 5-STEP OPERATIONAL JOURNEY */}
      <AppJourneyShowcase />

      {/* 5. HUMAN ACCOUNTABILITY — NAMED LEADS & HAPPINESS MANAGER */}
      <TeamSection />

      {/* 6. HYPER-LOCAL SOCIAL PROOF — WHERE WE'VE SHOT */}
      <section className="pt-20 bg-[#0a0b0c] border-t border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-6 mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4" data-reveal>
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 mb-3">
              <MapPin className="w-3.5 h-3.5 text-[#e4d5b7]" />
              <span className="text-[10px] font-mono-readout text-[#e4d5b7] uppercase tracking-wider">
                WHERE WE’VE SHOT
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Trusted Across <span className="font-serif-italic text-[#e4d5b7]">Iconic Venues</span>
            </h2>
          </div>
          <span className="text-[11px] font-mono-readout text-neutral-500 uppercase tracking-wider">
            HYDERABAD • TELANGANA • ANDHRA PRADESH
          </span>
        </div>
        <VenueMarquee />
      </section>

      {/* 7. SIGNATURE INTERACTIVE SHOWCASES — 3D MONOGRAPH & PAPER-TEAR DECK */}
      <ScrollPageTurnStage />

      <DisciplinesScrollStage />

      {/* COMPACT DISCIPLINES STRIP (Full grid lives on /photography) */}
      <section className="py-16 bg-[#0c0d0e] border-t border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-6" data-reveal>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <span className="text-[10px] font-mono-readout text-[#e4d5b7] uppercase tracking-wider block mb-1">
                EXPLORE ALL SERVICES
              </span>
              <h3 className="text-2xl font-bold text-white">
                Beyond Weddings — <span className="font-serif-italic text-[#e4d5b7]">Every Milestone</span>
              </h3>
            </div>
            <Link
              to="/photography"
              className="inline-flex items-center gap-2 text-xs font-bold text-[#e4d5b7] hover:text-white uppercase tracking-wider transition-colors"
            >
              <span>View Interactive Deck</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {STUDIO_CONTENT.categories.map((cat) => (
              <Link
                key={cat.id}
                to={cat.route}
                className="px-4 py-2.5 rounded-full bg-white/[0.03] border border-white/10 hover:border-[#e4d5b7]/60 hover:bg-[#e4d5b7]/10 text-xs font-medium text-neutral-200 hover:text-white transition-all"
              >
                {cat.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CLIENT TESTIMONIALS */}
      <TestimonialsSection />

      {/* 9. OBJECTION-HANDLING FAQ */}
      <FaqSection />

      {/* 10. LOW-FRICTION AVAILABILITY CHECKER (After trust & objections are handled) */}
      <AvailabilityChecker onOpenBooking={onOpenBooking} />

      {/* 11. FINAL BOOKING & WHATSAPP CLOSE */}
      <section className="py-24 bg-[#0c0d0e] relative border-t border-white/[0.08] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 text-center relative z-10" data-reveal>
          <h2 className="text-4xl sm:text-6xl font-bold text-white mb-6">
            Let’s Create Something <span className="font-serif-italic text-[#e4d5b7]">Worth Remembering.</span>
          </h2>
          <p className="text-base text-neutral-300 font-light max-w-xl mx-auto mb-10 leading-relaxed">
            Reserve your date with our Jubilee Hills team for grand weddings, pre-wedding films, and milestone celebrations—nobody calls until you ask.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={onOpenBooking}
              className="px-8 py-4 rounded-full bg-[#e4d5b7] text-[#0c0d0e] font-bold text-xs uppercase tracking-wider hover:bg-white transition-all shadow-2xl"
            >
              Build Your Custom Quote
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2 hover:bg-emerald-500/30 transition-all"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp Consultation</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
