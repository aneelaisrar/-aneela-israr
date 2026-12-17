import { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, Instagram, Youtube, ArrowUpRight, Award, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function AboutSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="about" className="relative py-20 lg:py-28 border-b border-white/[0.06] bg-[#06050b]">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Studio Emblem Visual Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <div className="glass-panel rounded-2xl p-3 sm:p-4">
              <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-[#100c1d]">
                {!imgError ? (
                  <img
                    src={PROFILE.aboutImage}
                    alt="Sculptural cinema aperture and amethyst crystal emblem for Aneela Israr Studio"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-purple-950 to-pink-950 p-8 text-center">
                    <span className="font-display text-xl font-bold text-white">Aneela Israr Studio</span>
                  </div>
                )}

                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080611]/90 via-transparent to-transparent"
                  aria-hidden="true"
                />

                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-4 border-t border-white/10 pt-3">
                  <div>
                    <p className="text-xs text-zinc-400">Applied AI &amp; Web Development</p>
                    <p className="font-display text-sm font-semibold text-white">
                      Governor House IT Initiative
                    </p>
                  </div>
                  <Award className="h-5 w-5 text-pink-400 shrink-0" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Editorial Bio Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-pink-400 mb-3">
              About Aneela Israr
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance mb-6">
              Where Commercial Sales Psychology Meets Generative AI Cinema &amp; Code
            </h2>

            <p className="text-base sm:text-lg leading-relaxed text-zinc-300 mb-8">
              {PROFILE.aboutCopy}
            </p>

            {/* Unboxed Credential Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-y border-white/[0.08] py-6 mb-8">
              <div>
                <p className="text-xs text-zinc-400">Training</p>
                <p className="mt-1 font-display text-base font-semibold text-white">
                  Governor House IT Initiative
                </p>
              </div>
              <div>
                <p className="text-xs text-zinc-400">Public Sector Discipline</p>
                <p className="mt-1 font-display text-base font-semibold text-white">
                  4 Years · Sindh Secretariat
                </p>
              </div>
              <div>
                <p className="text-xs text-zinc-400">Base Studio</p>
                <p className="mt-1 font-display text-base font-semibold text-white inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-purple-400 shrink-0" />
                  <span>{PROFILE.location}</span>
                </p>
              </div>
            </div>

            {/* Direct Social Channels */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-zinc-200 hover:border-purple-400/50 hover:bg-white/[0.08] hover:text-white transition-all whitespace-nowrap shrink-0"
              >
                <Github className="h-4 w-4 text-purple-300" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" />
              </a>

              <a
                href={PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-zinc-200 hover:border-pink-400/50 hover:bg-white/[0.08] hover:text-white transition-all whitespace-nowrap shrink-0"
              >
                <Instagram className="h-4 w-4 text-pink-400" />
                <span>Instagram</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" />
              </a>

              <a
                href={PROFILE.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-zinc-200 hover:border-fuchsia-400/50 hover:bg-white/[0.08] hover:text-white transition-all whitespace-nowrap shrink-0"
              >
                <Youtube className="h-4 w-4 text-fuchsia-400" />
                <span>YouTube Shorts</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
