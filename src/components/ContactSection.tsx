import React, { useState, useEffect, useRef } from 'react';
import { STUDIO_CONTENT } from '../content';
import { StudioApi } from '../services/api';
import { Mail, Phone, MapPin, Send, CheckCircle2, Loader2, Sparkles, MessageSquare, Map } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [eventLocation, setEventLocation] = useState('Hyderabad');
  const [photographyService, setPhotographyService] = useState('Wedding Photography');
  const [preferredDate, setPreferredDate] = useState('');
  const [message, setMessage] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  // Drifting Light Canvas Animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let animationFrameId = 0;
    let t = 0;

    const resize = () => {
      canvas.width = canvas.parentElement?.clientWidth || 800;
      canvas.height = canvas.parentElement?.clientHeight || 600;
    };

    resize();
    window.addEventListener('resize', resize);

    const render = () => {
      t += 0.005;
      const w = canvas.width;
      const h = canvas.height;

      ctx.clearRect(0, 0, w, h);

      const grad1 = ctx.createRadialGradient(
        w * (0.3 + Math.sin(t) * 0.15),
        h * (0.4 + Math.cos(t * 0.8) * 0.15),
        0,
        w * 0.3,
        h * 0.4,
        w * 0.6
      );
      grad1.addColorStop(0, 'rgba(228, 213, 183, 0.12)');
      grad1.addColorStop(1, 'rgba(12, 13, 14, 0)');

      ctx.fillStyle = grad1;
      ctx.fillRect(0, 0, w, h);

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatusMessage(null);

    const result = await StudioApi.submitContact({
      name,
      email,
      phone,
      subject: `${photographyService} in ${eventLocation}`,
      message: `Preferred Date: ${preferredDate}. Location: ${eventLocation}. Service: ${photographyService}. Details: ${message}`,
    });

    setIsSubmitting(false);
    if (result.success) {
      setSubmitted(true);
      setStatusMessage(result.message);
    } else {
      setStatusMessage(result.message);
    }
  };

  const whatsappUrl = `https://wa.me/${STUDIO_CONTENT.brand.whatsappPhone}?text=${encodeURIComponent(
    'Hello Aura Studio! I would like to enquiry about photoshoot availability in Hyderabad.'
  )}`;

  return (
    <section id="contact" className="py-24 bg-[#0c0d0e] relative overflow-hidden border-t border-white/[0.08]">
      <div className="absolute inset-0 pointer-events-none">
        <canvas ref={canvasRef} className="w-full h-full opacity-70" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        {/* Left Column: Contact & Studio Info */}
        <div data-reveal>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 mb-6">
            <Sparkles className="w-3.5 h-3.5 text-[#e4d5b7]" />
            <span className="text-[11px] font-mono-readout text-[#e4d5b7] uppercase tracking-wider">
              {STUDIO_CONTENT.contact.eyebrow}
            </span>
          </div>

          <h2 className="text-5xl sm:text-6xl font-bold tracking-tight text-white mb-6">
            {STUDIO_CONTENT.contact.headline}{' '}
            <span className="font-serif-italic text-[#e4d5b7]">
              {STUDIO_CONTENT.contact.italicWord}
            </span>
          </h2>

          <p className="text-base text-neutral-300 font-light max-w-md leading-relaxed mb-8">
            {STUDIO_CONTENT.contact.subline}
          </p>

          <div className="space-y-6 mb-12">
            {/* Click to Call */}
            <div className="flex items-center gap-4 text-sm text-neutral-300">
              <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#e4d5b7]">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[10px] font-mono-readout text-neutral-500 uppercase block">
                  Studio Phone (Click to Call)
                </span>
                <a
                  href={`tel:${STUDIO_CONTENT.brand.phone}`}
                  className="font-bold text-white hover:text-[#e4d5b7] transition-colors"
                >
                  {STUDIO_CONTENT.brand.phone}
                </a>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-center gap-4 text-sm text-neutral-300">
              <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#e4d5b7]">
                <Mail className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[10px] font-mono-readout text-neutral-500 uppercase block">
                  Direct Email
                </span>
                <a
                  href={`mailto:${STUDIO_CONTENT.brand.email}`}
                  className="font-bold text-white hover:text-[#e4d5b7] transition-colors"
                >
                  {STUDIO_CONTENT.brand.email}
                </a>
              </div>
            </div>

            {/* Studio Address */}
            <div className="flex items-center gap-4 text-sm text-neutral-300">
              <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#e4d5b7]">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[10px] font-mono-readout text-neutral-500 uppercase block">
                  Jubilee Hills Studio
                </span>
                <span className="font-medium text-white">{STUDIO_CONTENT.brand.address}</span>
              </div>
            </div>
          </div>

          {/* WhatsApp Direct Banner */}
          <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold text-emerald-400 block">Need Instant Response?</span>
              <span className="text-[11px] text-neutral-300">Chat with our Jubilee Hills team directly on WhatsApp.</span>
            </div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-full bg-emerald-500 text-[#0c0d0e] font-bold text-xs uppercase tracking-wider shrink-0 hover:bg-emerald-400 transition-all flex items-center gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>

        {/* Right Column: Contact & Booking Form */}
        <div className="p-8 sm:p-10 rounded-[28px] bg-white/[0.02] border border-white/10 backdrop-blur-md shadow-2xl" data-reveal>
          {submitted ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#e4d5b7]/20 border border-[#e4d5b7] text-[#e4d5b7] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-white">Inquiry Received</h3>
              <p className="text-xs font-mono-readout text-[#e4d5b7]">
                {statusMessage || 'Your message has been sent to our studio team.'}
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-6 px-6 py-3 rounded-full bg-white/10 text-white font-semibold text-xs uppercase tracking-wider hover:bg-white/20 transition-all"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h3 className="text-xl font-bold text-white mb-2">Photoshoot Enquiry Form</h3>

              {statusMessage && (
                <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-mono-readout">
                  {statusMessage}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] font-mono-readout text-neutral-400 uppercase block mb-1">
                    Your Name *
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
                    Preferred Date *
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
                    Photography Service *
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
                  Additional Requirements
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about ceremony dates, crowd size, or specific preferences..."
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-[#e4d5b7]"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-full bg-[#e4d5b7] text-[#0c0d0e] font-bold text-xs uppercase tracking-wider hover:bg-white transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Transmitting Message...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Enquiry</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
