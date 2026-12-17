import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import { EXPERIENCE_TIMELINE } from '../data/portfolioData';

export default function ExperienceSection() {
  return (
    <section id="experience" className="relative py-20 lg:py-28 border-b border-white/[0.06] bg-[#050409]">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Sticky Header */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-purple-400 mb-3">
                Career Journey
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance mb-4">
                Experience Built on Sales, Operations &amp; Applied AI
              </h2>
              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                Combining over a decade of commercial persuasion and structured government IT precision with modern generative AI media and full-stack web engineering.
              </p>
            </div>
          </div>

          {/* Right Vertical Timeline */}
          <div className="lg:col-span-8 relative">
            <div
              className="pointer-events-none absolute left-4 top-3 bottom-3 w-[1px] bg-gradient-to-b from-pink-500 via-purple-500/50 to-white/10"
              aria-hidden="true"
            />

            <div className="space-y-6">
              {EXPERIENCE_TIMELINE.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="relative pl-12"
                >
                  {/* Timeline Node */}
                  <div
                    className={`absolute left-[9px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border ${
                      item.current
                        ? 'border-pink-300 bg-pink-500 shadow-[0_0_12px_rgba(236,72,153,0.7)]'
                        : 'border-purple-400/60 bg-[#0c0916]'
                    }`}
                    aria-hidden="true"
                  />

                  <div className="glass-panel rounded-2xl p-6 sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                      <div className="flex items-center gap-2 text-xs font-medium text-purple-300">
                        <Briefcase className="h-3.5 w-3.5 text-pink-400 shrink-0" />
                        <span>{item.organization}</span>
                      </div>
                      <span className="font-mono-tabular text-xs text-zinc-400">
                        {item.period}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-white mb-2.5">
                      {item.role}
                    </h3>

                    <p className="text-sm text-zinc-300 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
