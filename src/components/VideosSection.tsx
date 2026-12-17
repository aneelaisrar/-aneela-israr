import { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, ExternalLink, Clapperboard } from 'lucide-react';
import { VIDEO_REELS, type VideoReelItem } from '../data/portfolioData';

interface VideosSectionProps {
  onOpenReel: (reel: VideoReelItem) => void;
}

export default function VideosSection({ onOpenReel }: VideosSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section id="videos" className="relative py-20 lg:py-28 border-b border-white/[0.06] bg-[#07050d]">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-pink-400 mb-3">
              Cinematic Video Reels
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
              AI Commercials &amp; High-Retention Shorts
            </h2>
          </div>
          <p className="text-sm text-zinc-400 max-w-md">
            Action sequences, product reveals, and vertical Reels crafted with Google Flow, Seedance, HeyGen, Premiere Pro, and CapCut.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {VIDEO_REELS.map((reel, idx) => (
            <motion.article
              key={reel.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-panel glass-panel-hover group rounded-2xl overflow-hidden flex flex-col"
            >
              {/* Cinema Frame */}
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#120d21]">
                {!failedImages[reel.id] ? (
                  <img
                    src={reel.image}
                    alt={reel.title}
                    referrerPolicy="no-referrer"
                    onError={() => setFailedImages((prev) => ({ ...prev, [reel.id]: true }))}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-purple-950 via-[#120c24] to-pink-950 p-6">
                    <Clapperboard className="h-8 w-8 text-pink-400 mb-2" />
                    <span className="font-display text-base font-semibold text-white">{reel.title}</span>
                  </div>
                )}

                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090712] via-[#090712]/25 to-transparent"
                  aria-hidden="true"
                />

                <button
                  type="button"
                  onClick={() => onOpenReel(reel)}
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-14 w-14 items-center justify-center rounded-full border border-white/25 bg-[#100c1e]/85 text-white shadow-xl hover:scale-105 hover:border-pink-400 transition-transform duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400"
                  aria-label={`Preview ${reel.title}`}
                >
                  <Play className="h-5 w-5 fill-white ml-0.5" />
                </button>
              </div>

              {/* Reel Content */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center gap-2 text-xs text-zinc-400 mb-2">
                    <span className="text-pink-300 font-medium">{reel.platform}</span>
                    <span aria-hidden="true">·</span>
                    <span>{reel.durationLabel}</span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-2.5">
                    {reel.title}
                  </h3>

                  <p className="text-sm text-zinc-300 leading-relaxed mb-5">
                    {reel.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                    {reel.highlights.map((item, i) => (
                      <span key={item} className="inline-flex items-center gap-2">
                        {i > 0 && <span aria-hidden="true" className="text-zinc-600">/</span>}
                        <span>{item}</span>
                      </span>
                    ))}
                  </div>

                  <a
                    href={reel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 px-4 py-2 text-xs font-semibold text-white hover:brightness-110 transition-all whitespace-nowrap shrink-0"
                  >
                    <span>Open Live Video</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
