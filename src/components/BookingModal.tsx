import React, { useState, useEffect } from 'react';
import { ServicePackage } from '../types';
import { StudioApi } from '../services/api';
import { STUDIO_CONTENT } from '../content';
import { getLenis } from '../hooks/useLenis';
import { X, CheckCircle2, Loader2, Send, MessageSquare } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPackage: ServicePackage | null;
}

export const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, selectedPackage }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [eventLocation, setEventLocation] = useState('Hyderabad');
  const [photographyService, setPhotographyService] = useState('Wedding Photography');
  const [packageId, setPackageId] = useState(selectedPackage?.id || STUDIO_CONTENT.packages[1].id);
  const [preferredDate, setPreferredDate] = useState('');
  const [projectBrief, setProjectBrief] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successBookingId, setSuccessBookingId] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    setPackageId(selectedPackage?.id || STUDIO_CONTENT.packages[1].id);
  }, [selectedPackage]);

  useEffect(() => {
    if (!isOpen) return;

    const lenis = getLenis();
    document.body.style.overflow = 'hidden';
    lenis?.stop();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSuccessBookingId(null);
        setErrorMessage(null);
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
      lenis?.start();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);

    const result = await StudioApi.createBooking({
      name,
      email,
      phone,
      packageId,
      preferredDate,
      eventLocation,
      photographyService,
      projectBrief,
    });

    setIsSubmitting(false);

    if (result.success && result.data) {
      setSuccessBookingId(result.data.bookingId);
    } else {
      setErrorMessage(result.message);
    }
  };

  const handleReset = () => {
    setSuccessBookingId(null);
    setErrorMessage(null);
    onClose();
  };

  const whatsappUrl = `https://wa.me/${STUDIO_CONTENT.brand.whatsappPhone}?text=${encodeURIComponent(
    `Hello Aura Studio! I'm interested in booking ${photographyService} in ${eventLocation} on ${preferredDate || 'upcoming date'}. Name: ${name || 'Client'}.`
  )}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Book a Photoshoot"
      onClick={handleReset}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-house"
    >
      <div
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl rounded-[28px] bg-[#141517] border border-white/15 p-6 sm:p-8 shadow-2xl overflow-y-auto max-h-[90vh]"
      >
        {/* Close Button */}
        <button
          onClick={handleReset}
          aria-label="Close booking modal"
          className="absolute top-5 right-5 sm:top-6 sm:right-6 w-9 h-9 rounded-full bg-white/5 border border-white/15 text-white flex items-center justify-center hover:bg-white hover:text-black transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {successBookingId ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#e4d5b7]/20 border border-[#e4d5b7] text-[#e4d5b7] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-white">Photoshoot Inquiry Transmitted</h3>
            <p className="text-xs font-mono-readout text-[#e4d5b7] tracking-wider">
              INQUIRY REFERENCE: {successBookingId}
            </p>
            <p className="text-sm text-neutral-300 max-w-md mx-auto leading-relaxed">
              Thank you for initiating your photoshoot with Aura Studio Hyderabad. Our client manager will review your date and deliver a custom proposal within 24 hours.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 font-bold text-xs uppercase tracking-wider flex items-center gap-2 hover:bg-emerald-500/30 transition-all"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Instant WhatsApp Connect</span>
              </a>
              <button
                onClick={handleReset}
                className="px-6 py-3 rounded-full bg-[#e4d5b7] text-[#0c0d0e] font-bold text-xs uppercase tracking-wider hover:bg-white transition-all"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="mb-6">
              <span className="text-xs font-mono-readout text-[#e4d5b7] uppercase tracking-wider block mb-1">
                AURA STUDIO HYDERABAD
              </span>
              <h3 className="text-3xl font-bold text-white">Book a Photoshoot</h3>
              <p className="text-xs text-neutral-400 mt-1">
                Fill in your event details below or connect via WhatsApp for an immediate consultation.
              </p>
            </div>

            {errorMessage && (
              <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-mono-readout">
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] font-mono-readout text-neutral-400 uppercase block mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Kavya Reddy"
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-[#e4d5b7]"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-mono-readout text-neutral-400 uppercase block mb-1">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="text"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-[#e4d5b7]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] font-mono-readout text-neutral-400 uppercase block mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="kavya@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-[#e4d5b7]"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-mono-readout text-neutral-400 uppercase block mb-1">
                    Preferred Event Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-[#e4d5b7]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] font-mono-readout text-neutral-400 uppercase block mb-1">
                    Photography Discipline *
                  </label>
                  <select
                    value={photographyService}
                    onChange={(e) => setPhotographyService(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#1c1d20] border border-white/10 text-white text-xs focus:outline-none focus:border-[#e4d5b7]"
                  >
                    {STUDIO_CONTENT.categories.map((cat) => (
                      <option key={cat.id} value={cat.title}>
                        {cat.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-mono-readout text-neutral-400 uppercase block mb-1">
                    Event Location / Venue *
                  </label>
                  <input
                    type="text"
                    required
                    value={eventLocation}
                    onChange={(e) => setEventLocation(e.target.value)}
                    placeholder="e.g. Taj Falaknuma / Jubilee Hills"
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-[#e4d5b7]"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-mono-readout text-neutral-400 uppercase block mb-1">
                  Additional Details / Ceremonies
                </label>
                <textarea
                  rows={3}
                  value={projectBrief}
                  onChange={(e) => setProjectBrief(e.target.value)}
                  placeholder="Tell us about Haldi, Mehendi, Pelli timings, or specific preferences..."
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-[#e4d5b7]"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:flex-1 py-4 rounded-full bg-[#e4d5b7] text-[#0c0d0e] font-bold text-xs uppercase tracking-wider hover:bg-white transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Transmitting Request...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Submit Inquiry</span>
                    </>
                  )}
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto py-4 px-6 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-emerald-500/30 transition-all"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>WhatsApp Instead</span>
                </a>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
