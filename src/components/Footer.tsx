import React from 'react';
import { Link } from 'react-router-dom';
import { STUDIO_CONTENT } from '../content';
import { getLenis } from '../hooks/useLenis';
import { Camera, ArrowUp, Phone, Mail, MapPin, MessageSquare, Instagram, Facebook, Youtube } from 'lucide-react';

interface FooterProps {
  onNavigate?: () => void;
}

export const Footer: React.FC<FooterProps> = () => {
  const scrollToTop = () => {
    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const whatsappUrl = `https://wa.me/${STUDIO_CONTENT.brand.whatsappPhone}?text=${encodeURIComponent(
    'Hello Aura Studio! I would like to enquiry about photoshoot availability in Hyderabad.'
  )}`;

  return (
    <footer className="bg-[#08090a] border-t border-white/[0.08] text-neutral-400 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        {/* 4-Column Official Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-16 pb-12 border-b border-white/[0.08]">
          {/* Column 1: Studio */}
          <div>
            <Link to="/" className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-full bg-white/5 border border-white/15 flex items-center justify-center text-[#e4d5b7]">
                <Camera className="w-4 h-4" />
              </div>
              <span className="text-lg font-bold text-white tracking-widest leading-none">
                {STUDIO_CONTENT.brand.name}
              </span>
            </Link>
            <p className="text-xs text-neutral-400 font-light leading-relaxed mb-6">
              Hyderabad’s premier wedding, portrait & editorial studio. Preserving authentic South Indian traditions and unposed emotions in medium-format clarity.
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-3">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-neutral-300 hover:text-[#e4d5b7] transition-all"><Instagram className="w-4 h-4" /></a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-neutral-300 hover:text-[#e4d5b7] transition-all"><Facebook className="w-4 h-4" /></a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-neutral-300 hover:text-[#e4d5b7] transition-all"><Youtube className="w-4 h-4" /></a>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 hover:bg-emerald-500/20 transition-all"><MessageSquare className="w-4 h-4" /></a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-xs font-mono-readout text-[#e4d5b7] uppercase tracking-wider mb-4">
              Quick Navigation
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About Studio</Link></li>
              <li><Link to="/photography" className="hover:text-white transition-colors">Photography Services</Link></li>
              <li><Link to="/portfolio" className="hover:text-white transition-colors">Portfolio & Archive</Link></li>
              <li><Link to="/process" className="hover:text-white transition-colors">Our Process</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact & Booking</Link></li>
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div>
            <h4 className="text-xs font-mono-readout text-[#e4d5b7] uppercase tracking-wider mb-4">
              Photography Services
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li><Link to="/photography/weddings" className="hover:text-white transition-colors">Wedding Photography</Link></li>
              <li><Link to="/photography/pre-wedding" className="hover:text-white transition-colors">Pre-Wedding Stories</Link></li>
              <li><Link to="/photography/portraits" className="hover:text-white transition-colors">Portrait Photography</Link></li>
              <li><Link to="/films" className="hover:text-white transition-colors">4K Cinematography</Link></li>
              <li><Link to="/photography/fashion" className="hover:text-white transition-colors">Fashion & Editorials</Link></li>
            </ul>
          </div>

          {/* Column 4: Studio Contact */}
          <div>
            <h4 className="text-xs font-mono-readout text-[#e4d5b7] uppercase tracking-wider mb-4">
              Jubilee Hills Studio
            </h4>
            <div className="space-y-3 text-xs">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#e4d5b7] shrink-0 mt-0.5" />
                <span>{STUDIO_CONTENT.brand.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#e4d5b7] shrink-0" />
                <a href={`tel:${STUDIO_CONTENT.brand.phone}`} className="hover:text-white transition-colors">
                  {STUDIO_CONTENT.brand.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#e4d5b7] shrink-0" />
                <a href={`mailto:${STUDIO_CONTENT.brand.email}`} className="hover:text-white transition-colors">
                  {STUDIO_CONTENT.brand.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Strip: Legal & Back-To-Top */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono-readout">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-6 gap-y-2 text-center md:text-left">
            <span>© {new Date().getFullYear()} AURA STUDIO HYDERABAD. ALL RIGHTS RESERVED.</span>
            <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer transition-colors">Terms & Conditions</span>
          </div>

          <button
            onClick={scrollToTop}
            className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white flex items-center justify-center transition-all shrink-0"
            title="Back to Top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};
