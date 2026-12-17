import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ExternalLink, Clapperboard } from 'lucide-react';
import type { VideoReelItem } from '../data/portfolioData';

interface ReelLightboxModalProps {
  reel: VideoReelItem | null;
  onClose: () => void;
}

export default function ReelLightboxModal({ reel, onClose }: ReelLightboxModalProps) {
  useEffect(() => {
    if (!reel) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [reel, onClose]);

  return (
    <AnimatePresence>
      {reel && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="reel-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-white/15 bg-[#0c0917] shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white hover:bg-white/15 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400"
              aria-label="Close video preview"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative aspect-[16/9] w-full bg-[#130e24]">
              <img
                src={reel.image}
                alt={reel.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0c0917] via-transparent to-black/30"
                aria-hidden="true"
              />
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs text-zinc-400 mb-2">
                <Clapperboard className="h-3.5 w-3.5 text-pink-400" />
                <span className="text-pink-300 font-medium">{reel.platform}</span>
                <span aria-hidden="true">·</span>
                <span>{reel.durationLabel}</span>
              </div>

              <h3 id="reel-modal-title" className="font-display text-2xl font-bold text-white mb-2.5">
                {reel.title}
              </h3>

              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed mb-6">
                {reel.description}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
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
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 px-5 py-2.5 text-sm font-semibold text-white hover:brightness-110 transition-all whitespace-nowrap shrink-0"
                >
                  <span>Watch Full Video on {reel.platform}</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
