import { useEffect, useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MessageCircle,
  Send,
  CheckCircle2,
  Copy,
  Check,
  Github,
  Instagram,
  Youtube,
  MapPin,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface ContactSectionProps {
  selectedService: string;
}

export default function ContactSection({ selectedService }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(selectedService || 'Promotion Ads');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (selectedService) {
      setService(selectedService);
      setSubmitted(false);
    }
  }, [selectedService]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Clipboard blocked in restricted frame; mailto link remains accessible
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg('Please enter your name, email address, and project message.');
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `${service} Inquiry from ${name || 'Portfolio Visitor'}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nService: ${service}\n\n${message}`
  )}`;

  const whatsappPrefillHref = `${PROFILE.whatsappUrl}?text=${encodeURIComponent(
    `Hi Aneela, I am interested in ${service}. ${message ? `Project details: ${message}` : ''}`
  )}`;

  return (
    <>
      <section id="contact" className="relative py-20 lg:py-28 bg-[#06040b]">
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-80 bg-[radial-gradient(ellipse_at_bottom,rgba(236,72,153,0.12),transparent_70%)]"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Direct Contact Details */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-5"
            >
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-pink-400 mb-3">
                Start A Project
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance mb-4">
                Let&apos;s Build Your Next AI Ad or Website
              </h2>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed mb-8">
                Need a scroll-stopping cinematic promotion ad or a full responsive website launched in 24 hours? Reach out directly via email, phone, or WhatsApp.
              </p>

              <div className="space-y-4 mb-8">
                {/* Email Card */}
                <div className="glass-panel rounded-xl p-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] shrink-0">
                      <Mail className="h-4 w-4 text-pink-400" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-zinc-400">Email</p>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="text-sm font-medium text-white hover:text-pink-300 transition-colors truncate block"
                      >
                        {PROFILE.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-200 hover:bg-white/[0.08] transition-colors shrink-0"
                    aria-label="Copy email address"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Phone Card */}
                <div className="glass-panel rounded-xl p-4 flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] shrink-0">
                    <Phone className="h-4 w-4 text-purple-400" />
                  </div>
                  <div>
                    <p className="text-xs text-zinc-400">Phone</p>
                    <a
                      href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                      className="font-mono-tabular text-sm font-medium text-white hover:text-purple-300 transition-colors"
                    >
                      {PROFILE.phone}
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="glass-panel rounded-xl p-4 flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] shrink-0">
                    <MapPin className="h-4 w-4 text-fuchsia-400" />
                  </div>
                  <div>
                    <p className="text-xs text-zinc-400">Location</p>
                    <p className="text-sm font-medium text-white">{PROFILE.location}</p>
                  </div>
                </div>
              </div>

              {/* Primary WhatsApp CTA */}
              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-950/40 hover:brightness-110 transition-all whitespace-nowrap"
              >
                <MessageCircle className="h-5 w-5" />
                <span>Chat on WhatsApp ({PROFILE.phone})</span>
              </a>
            </motion.div>

            {/* Right Interactive Contact Form */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="lg:col-span-7"
            >
              <div className="glass-panel rounded-2xl p-6 sm:p-8">
                {submitted ? (
                  <div className="py-8 text-center">
                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-500/15">
                      <CheckCircle2 className="h-7 w-7 text-emerald-400" />
                    </div>
                    <h3 className="font-display text-2xl font-bold text-white mb-2">
                      Message Ready for Aneela Israr
                    </h3>
                    <p className="text-sm text-zinc-300 max-w-md mx-auto mb-6">
                      Thank you, <span className="text-white font-medium">{name}</span>. Choose how you want to deliver your <span className="text-pink-300 font-medium">{service}</span> brief right now:
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-3">
                      <a
                        href={whatsappPrefillHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-5 py-3 text-sm font-semibold text-white hover:brightness-110 transition-all"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>Send via WhatsApp</span>
                      </a>
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 px-5 py-3 text-sm font-semibold text-white hover:brightness-110 transition-all"
                      >
                        <Mail className="h-4 w-4" />
                        <span>Send via Email App</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setName('');
                          setEmail('');
                          setMessage('');
                        }}
                        className="inline-flex items-center rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm font-medium text-zinc-300 hover:text-white transition-colors"
                      >
                        New Message
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="contact-name" className="block text-xs font-medium text-zinc-300 mb-2">
                          Your Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Enter your full name"
                          className="w-full rounded-xl border border-white/12 bg-[#0b0815] px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-pink-400 focus:outline-none focus:ring-1 focus:ring-pink-400 transition-colors"
                        />
                      </div>

                      <div>
                        <label htmlFor="contact-email" className="block text-xs font-medium text-zinc-300 mb-2">
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@company.com"
                          className="w-full rounded-xl border border-white/12 bg-[#0b0815] px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-pink-400 focus:outline-none focus:ring-1 focus:ring-pink-400 transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-service" className="block text-xs font-medium text-zinc-300 mb-2">
                        Service Needed
                      </label>
                      <select
                        id="contact-service"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full rounded-xl border border-white/12 bg-[#0b0815] px-4 py-3 text-sm text-white focus:border-pink-400 focus:outline-none focus:ring-1 focus:ring-pink-400 transition-colors"
                      >
                        <option value="Promotion Ads">Promotion Ads (1-Day Cinematic AI Ad)</option>
                        <option value="AI Video Editing">AI Video Editing (Reels, Shorts, Trailers)</option>
                        <option value="Website Building">Website Building (Complete AI Website in 1 Day)</option>
                        <option value="General Collaboration">General Inquiry</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="block text-xs font-medium text-zinc-300 mb-2">
                        Project Brief / Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell me about your business, product ad idea, or website goals..."
                        className="w-full rounded-xl border border-white/12 bg-[#0b0815] px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-pink-400 focus:outline-none focus:ring-1 focus:ring-pink-400 transition-colors resize-none"
                      />
                    </div>

                    {errorMsg && (
                      <p role="alert" className="text-xs font-medium text-rose-400">
                        {errorMsg}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 via-fuchsia-600 to-pink-600 px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-purple-900/30 hover:brightness-110 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400"
                    >
                      <Send className="h-4 w-4" />
                      <span>Send Project Inquiry</span>
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Clean Agency Footer */}
      <footer className="border-t border-white/[0.08] bg-[#040308] py-8">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm font-medium text-zinc-300">
            Made by Aneela Israr with AI
          </p>

          <div className="flex items-center gap-5 text-zinc-400">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Aneela Israr GitHub"
              className="hover:text-white transition-colors"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Aneela Israr Instagram"
              className="hover:text-pink-400 transition-colors"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Aneela Israr YouTube"
              className="hover:text-fuchsia-400 transition-colors"
            >
              <Youtube className="h-4 w-4" />
            </a>
            <span className="text-xs text-zinc-500">· © 2026</span>
          </div>
        </div>
      </footer>
    </>
  );
}
