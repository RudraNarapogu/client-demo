import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Camera, Calendar, ChevronDown, Menu, X, MessageSquare, Phone } from 'lucide-react';
import { STUDIO_CONTENT } from '../content';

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
      setIsScrolled(window.scrollY > 40);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsPhotoDropdownOpen(false);
  }, [location.pathname]);

  const photographyCategories = STUDIO_CONTENT.categories;

  const whatsappUrl = `https://wa.me/${STUDIO_CONTENT.brand.whatsappPhone}?text=${encodeURIComponent(
    'Hello Aura Studio! I would like to enquire about photoshoot availability in Hyderabad.'
  )}`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isHomepage && !isScrolled
          ? 'bg-transparent py-5'
          : 'bg-[#0c0d0e]/95 backdrop-blur-md border-b border-white/10 py-3.5 shadow-2xl'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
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
          className="xl:hidden p-2.5 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10"
          aria-label="Toggle navigation menu"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="xl:hidden fixed inset-x-0 top-[65px] max-h-[85vh] overflow-y-auto bg-[#0c0d0e]/98 border-b border-white/10 p-6 backdrop-blur-2xl shadow-2xl flex flex-col gap-3">
          <Link to="/" className="py-2 px-3 text-xs uppercase tracking-widest text-neutral-200 font-semibold">Home</Link>
          <Link to="/about" className="py-2 px-3 text-xs uppercase tracking-widest text-neutral-200 font-semibold">About</Link>
          <div className="py-2 px-3">
            <span className="text-xs uppercase font-bold text-[#e4d5b7] font-mono-readout block mb-2">Photography Services</span>
            <div className="pl-3 space-y-2 border-l border-white/10">
              {photographyCategories.map((cat) => (
                <Link key={cat.id} to={cat.route} className="block text-xs text-neutral-300 py-1">
                  {cat.title}
                </Link>
              ))}
            </div>
          </div>
          <Link to="/films" className="py-2 px-3 text-xs uppercase tracking-widest text-neutral-200 font-semibold">Films</Link>
          <Link to="/portfolio" className="py-2 px-3 text-xs uppercase tracking-widest text-neutral-200 font-semibold">Portfolio</Link>
          <Link to="/process" className="py-2 px-3 text-xs uppercase tracking-widest text-neutral-200 font-semibold">Our Process</Link>
          <Link to="/contact" className="py-2 px-3 text-xs uppercase tracking-widest text-neutral-200 font-semibold">Contact</Link>

          <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp Us</span>
            </a>
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full py-3.5 rounded-full bg-[#e4d5b7] text-[#0c0d0e] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg"
            >
              <Calendar className="w-4 h-4" />
              <span>Book a Session</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
