import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Camera, Calendar, ChevronDown, Menu, X, MessageSquare } from 'lucide-react';
import { STUDIO_CONTENT } from '../content';
import { getLenis } from '../hooks/useLenis';

interface HeaderProps {
  onOpenBooking: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenBooking }) => {
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [isPhotoDropdownOpen, setIsPhotoDropdownOpen] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  const isHomepage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsPhotoDropdownOpen(false);
  }, [location.pathname]);

  // Close mobile drawer / dropdown on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false);
        setIsPhotoDropdownOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Lock body scroll & pause Lenis when mobile menu is open
  useEffect(() => {
    const lenis = getLenis();
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      lenis?.stop();
    } else {
      document.body.style.overflow = '';
      lenis?.start();
    }
    return () => {
      document.body.style.overflow = '';
      lenis?.start();
    };
  }, [isMobileMenuOpen]);

  const photographyCategories = STUDIO_CONTENT.categories;

  const whatsappUrl = `https://wa.me/${STUDIO_CONTENT.brand.whatsappPhone}?text=${encodeURIComponent(
    'Hello Aura Studio! I would like to enquire about photoshoot availability in Hyderabad.'
  )}`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isMobileMenuOpen || !isHomepage || isScrolled
          ? 'bg-[#0c0d0e] border-b border-white/10 py-3.5 shadow-2xl'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between relative z-50">
        {/* Studio Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full bg-white/5 border border-white/15 flex items-center justify-center text-[#e4d5b7] group-hover:border-[#e4d5b7] transition-colors">
            <Camera className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xl font-bold tracking-widest text-white block leading-none">
              {STUDIO_CONTENT.brand.name}
            </span>
            <span className="text-[10px] font-mono-readout text-neutral-400 block tracking-wider mt-1">
              HYDERABAD • JUBILEE HILLS
            </span>
          </div>
        </Link>

        {/* Global Desktop Navigation Links */}
        <nav className="hidden xl:flex items-center gap-6">
          <Link
            to="/"
            className={`text-xs uppercase tracking-widest transition-all py-1 relative ${
              location.pathname === '/' ? 'text-[#e4d5b7] font-bold' : 'text-neutral-300 hover:text-white font-medium'
            }`}
          >
            Home
            {location.pathname === '/' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#e4d5b7] rounded-full" />}
          </Link>

          <Link
            to="/about"
            className={`text-xs uppercase tracking-widest transition-all py-1 relative ${
              location.pathname === '/about' ? 'text-[#e4d5b7] font-bold' : 'text-neutral-300 hover:text-white font-medium'
            }`}
          >
            About
            {location.pathname === '/about' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#e4d5b7] rounded-full" />}
          </Link>

          {/* Functional Photography Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setIsPhotoDropdownOpen(true)}
            onMouseLeave={() => setIsPhotoDropdownOpen(false)}
          >
            <Link
              to="/photography"
              className={`text-xs uppercase tracking-widest transition-all py-1 flex items-center gap-1 relative ${
                location.pathname.startsWith('/photography') ? 'text-[#e4d5b7] font-bold' : 'text-neutral-300 hover:text-white font-medium'
              }`}
            >
              <span>Photography</span>
              <ChevronDown className="w-3.5 h-3.5 text-[#e4d5b7]" />
              {location.pathname.startsWith('/photography') && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#e4d5b7] rounded-full" />}
            </Link>

            {/* Dropdown Menu Box */}
            {isPhotoDropdownOpen && (
              <div className="absolute top-full left-0 w-64 pt-2">
                <div className="p-3 rounded-2xl bg-[#141517] border border-white/15 shadow-2xl backdrop-blur-2xl grid grid-cols-1 gap-1">
                  <Link
                    to="/photography"
                    className="px-3 py-2 rounded-lg text-xs font-bold text-[#e4d5b7] hover:bg-white/5 uppercase font-mono-readout block"
                  >
                    All Photography Services →
                  </Link>
                  <div className="h-px bg-white/10 my-1" />
                  {photographyCategories.map((cat) => (
                    <Link
                      key={cat.id}
                      to={cat.route}
                      className="px-3 py-2 rounded-lg text-xs font-medium text-neutral-300 hover:text-white hover:bg-white/5 transition-colors block"
                    >
                      {cat.title}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            to="/films"
            className={`text-xs uppercase tracking-widest transition-all py-1 relative ${
              location.pathname === '/films' ? 'text-[#e4d5b7] font-bold' : 'text-neutral-300 hover:text-white font-medium'
            }`}
          >
            Films
            {location.pathname === '/films' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#e4d5b7] rounded-full" />}
          </Link>

          <Link
            to="/portfolio"
            className={`text-xs uppercase tracking-widest transition-all py-1 relative ${
              location.pathname === '/portfolio' ? 'text-[#e4d5b7] font-bold' : 'text-neutral-300 hover:text-white font-medium'
            }`}
          >
            Portfolio
            {location.pathname === '/portfolio' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#e4d5b7] rounded-full" />}
          </Link>

          <Link
            to="/process"
            className={`text-xs uppercase tracking-widest transition-all py-1 relative ${
              location.pathname === '/process' ? 'text-[#e4d5b7] font-bold' : 'text-neutral-300 hover:text-white font-medium'
            }`}
          >
            Our Process
            {location.pathname === '/process' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#e4d5b7] rounded-full" />}
          </Link>

          <Link
            to="/contact"
            className={`text-xs uppercase tracking-widest transition-all py-1 relative ${
              location.pathname === '/contact' ? 'text-[#e4d5b7] font-bold' : 'text-neutral-300 hover:text-white font-medium'
            }`}
          >
            Contact
            {location.pathname === '/contact' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#e4d5b7] rounded-full" />}
          </Link>
        </nav>

        {/* Global Action CTAs */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20 transition-all"
            title="Chat on WhatsApp"
          >
            <MessageSquare className="w-4 h-4" />
          </a>

          <button
            onClick={onOpenBooking}
            className="px-5 py-2.5 rounded-full bg-[#e4d5b7] text-[#0c0d0e] text-xs font-bold uppercase tracking-wider flex items-center gap-2 hover:bg-white transition-all shadow-xl"
          >
            <Calendar className="w-4 h-4" />
            <span>Book a Session</span>
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="xl:hidden p-2.5 rounded-full bg-white/10 border border-white/15 text-white hover:bg-white/20 transition-all z-50"
          aria-label="Toggle navigation menu"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6 text-[#e4d5b7]" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Solid Fully Opaque Mobile Drawer Overlay */}
      {isMobileMenuOpen && (
        <div
          data-lenis-prevent
          className="xl:hidden fixed left-0 right-0 top-full h-[calc(100svh-100%)] bg-[#0c0d0e] border-t border-white/10 p-6 overflow-y-auto z-40 flex flex-col justify-between shadow-2xl animate-house"
        >
          <div className="space-y-2">
            <Link
              to="/"
              className={`block py-3 px-4 rounded-xl text-xs uppercase tracking-widest font-bold border transition-all ${
                location.pathname === '/' ? 'bg-[#e4d5b7]/15 text-[#e4d5b7] border-[#e4d5b7]/40' : 'text-neutral-200 border-white/5 hover:bg-white/5'
              }`}
            >
              Home
            </Link>

            <Link
              to="/about"
              className={`block py-3 px-4 rounded-xl text-xs uppercase tracking-widest font-bold border transition-all ${
                location.pathname === '/about' ? 'bg-[#e4d5b7]/15 text-[#e4d5b7] border-[#e4d5b7]/40' : 'text-neutral-200 border-white/5 hover:bg-white/5'
              }`}
            >
              About Studio
            </Link>

            {/* Mobile Photography Categories Dropdown Group */}
            <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10">
              <Link
                to="/photography"
                className="text-xs uppercase font-bold text-[#e4d5b7] font-mono-readout flex items-center justify-between mb-3"
              >
                <span>Photography Services</span>
                <span>→</span>
              </Link>
              <div className="space-y-1 pl-2 border-l border-white/10">
                {photographyCategories.map((cat) => (
                  <Link
                    key={cat.id}
                    to={cat.route}
                    className="block text-xs text-neutral-300 py-1.5 hover:text-white transition-colors"
                  >
                    • {cat.title}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              to="/films"
              className={`block py-3 px-4 rounded-xl text-xs uppercase tracking-widest font-bold border transition-all ${
                location.pathname === '/films' ? 'bg-[#e4d5b7]/15 text-[#e4d5b7] border-[#e4d5b7]/40' : 'text-neutral-200 border-white/5 hover:bg-white/5'
              }`}
            >
              4K Cinematography & Films
            </Link>

            <Link
              to="/portfolio"
              className={`block py-3 px-4 rounded-xl text-xs uppercase tracking-widest font-bold border transition-all ${
                location.pathname === '/portfolio' ? 'bg-[#e4d5b7]/15 text-[#e4d5b7] border-[#e4d5b7]/40' : 'text-neutral-200 border-white/5 hover:bg-white/5'
              }`}
            >
              Portfolio & Archives
            </Link>

            <Link
              to="/process"
              className={`block py-3 px-4 rounded-xl text-xs uppercase tracking-widest font-bold border transition-all ${
                location.pathname === '/process' ? 'bg-[#e4d5b7]/15 text-[#e4d5b7] border-[#e4d5b7]/40' : 'text-neutral-200 border-white/5 hover:bg-white/5'
              }`}
            >
              Our Process & App
            </Link>

            <Link
              to="/contact"
              className={`block py-3 px-4 rounded-xl text-xs uppercase tracking-widest font-bold border transition-all ${
                location.pathname === '/contact' ? 'bg-[#e4d5b7]/15 text-[#e4d5b7] border-[#e4d5b7]/40' : 'text-neutral-200 border-white/5 hover:bg-white/5'
              }`}
            >
              Contact Us
            </Link>
          </div>

          <div className="pt-6 border-t border-white/10 flex flex-col gap-3 mt-6">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp Consultation</span>
            </a>

            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full py-4 rounded-full bg-[#e4d5b7] text-[#0c0d0e] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl"
            >
              <Calendar className="w-4 h-4" />
              <span>Book a Photoshoot Session</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
