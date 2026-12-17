import { useState, type MouseEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Play, MapPin, ExternalLink } from 'lucide-react';
import HeroCanvas3D from './HeroCanvas3D';
import { PROFILE, HERO_METRICS, type VideoReelItem, VIDEO_REELS } from '../data/portfolioData';

interface HeroSectionProps {
  onOpenReel: (reel: VideoReelItem) => void;
}

export default function HeroSection({ onOpenReel }: HeroSectionProps) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [imgError, setImgError] = useState(false);

  const handleCardMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -y * 9,
      rotateY: x * 11,
    });
  };

  const handleCardMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-white/[0.06] bg-[#050409] pt-10 pb-14 lg:pt-16 lg:pb-20"
    >
      {/* 3D WebGL Floating Shapes Background */}
      <HeroCanvas3D />

      {/* Subtle atmospheric gradient scrim for WCAG contrast over 3D geometry */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_30%,rgba(147,51,234,0.18),transparent_55%),radial-gradient(ellipse_at_85%_65%,rgba(236,72,153,0.14),transparent_50%),linear-gradient(to_bottom,rgba(5,4,9,0.25),rgba(5,4,9,0.82))]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Split-Screen Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: 3D Bold Name + Hero Value Prop + Dual CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <div className="flex items-center gap-2.5 text-sm text-zinc-300 mb-4">
              <MapPin className="h-4 w-4 text-pink-400 shrink-0" />
              <span>{PROFILE.location}</span>
              <span aria-hidden="true" className="text-zinc-600">·</span>
              <span className="text-zinc-400">Creative AI Studio</span>
            </div>

            {/* Large Bold 3D Text Name */}
            <div
              className="font-display font-extrabold tracking-tight leading-[0.95] mb-5 select-none"
              style={{ perspective: '900px' }}
            >
              <span className="block text-[clamp(2.85rem,6.6vw,5.4rem)] bg-gradient-to-br from-white via-fuchsia-100 to-pink-300 bg-clip-text text-transparent text-3d-hero">
                {PROFILE.name}
              </span>
            </div>

            <h1 className="font-display text-[clamp(1.75rem,3.3vw,2.85rem)] font-bold tracking-tight leading-[1.14] text-white text-balance max-w-2xl mb-5">
              {PROFILE.heroHeading}
            </h1>

            <p className="text-base sm:text-lg font-medium text-purple-200/90 max-w-2xl leading-relaxed mb-8">
              {PROFILE.title}
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-purple-600 via-fuchsia-600 to-pink-600 px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-xl shadow-purple-900/40 hover:brightness-110 transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400"
              >
                <span>View My Work</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#0e0b19]/85 px-7 py-3.5 text-sm sm:text-base font-semibold text-white hover:border-pink-400/50 hover:bg-[#171228] transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
              >
                <span>Hire Me</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: 3D Perspective Studio Reel Frame */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex"
            style={{ perspective: '1200px' }}
          >
            <div
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
              style={{
                transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
                transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              className="group relative flex flex-col justify-between w-full rounded-2xl border border-white/12 bg-[#0d0a17]/90 overflow-hidden shadow-2xl shadow-purple-950/40"
            >
              <div className="relative aspect-[16/10] lg:aspect-auto lg:flex-1 w-full overflow-hidden bg-[#120e22]">
                {!imgError ? (
                  <img
                    src={PROFILE.heroImage}
                    alt="Aneela Israr AI cinema camera and obsidian prism production setup"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-purple-950 via-[#120c24] to-pink-950 p-8 text-center">
                    <span className="font-display text-lg font-semibold text-zinc-200">
                      AI Cinema Production Studio
                    </span>
                  </div>
                )}

                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090712] via-[#090712]/30 to-transparent"
                  aria-hidden="true"
                />

                {/* Play Showreel Center Action */}
                <button
                  type="button"
                  onClick={() => onOpenReel(VIDEO_REELS[0])}
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-16 w-16 items-center justify-center rounded-full border border-white/25 bg-[#120d22]/85 text-white shadow-2xl shadow-purple-900/50 hover:scale-105 hover:border-pink-400/60 transition-transform duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400"
                  aria-label="Preview featured AI Cinematic Promotion Ad"
                >
                  <Play className="h-6 w-6 fill-white ml-0.5" />
                </button>
              </div>

              {/* Clean Footer Strip inside Hero Showcase */}
              <div className="flex items-center justify-between gap-4 border-t border-white/[0.08] bg-[#0b0815]/95 px-5 py-4">
                <div className="min-w-0">
                  <p className="text-xs text-zinc-400 truncate">
                    Featured Production · Instagram Reel
                  </p>
                  <p className="font-display text-sm sm:text-base font-semibold text-white truncate">
                    Action Yacht &amp; Helicopter AI Commercial
                  </p>
                </div>

                <a
                  href={VIDEO_REELS[0].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.05] px-3.5 py-2 text-xs font-medium text-pink-200 hover:bg-white/[0.1] hover:text-white transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Watch Reel</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Proof Strip Below Hero Split */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {HERO_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl border border-white/[0.08] bg-[#0c0916]/90 px-5 py-4"
            >
              <div className="font-display font-mono-tabular text-2xl sm:text-3xl font-bold bg-gradient-to-r from-purple-300 via-fuchsia-200 to-pink-300 bg-clip-text text-transparent">
                {metric.value}
              </div>
              <div className="mt-1 text-xs sm:text-sm text-zinc-400">{metric.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
