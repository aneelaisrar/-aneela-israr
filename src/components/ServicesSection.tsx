import { motion } from 'framer-motion';
import { Clapperboard, Film, Globe, Check, ArrowRight } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

function getServiceIcon(id: string) {
  if (id === 'service-promotion-ads') return <Clapperboard className="h-6 w-6 text-pink-400" />;
  if (id === 'service-ai-video') return <Film className="h-6 w-6 text-purple-400" />;
  return <Globe className="h-6 w-6 text-fuchsia-400" />;
}

export default function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="services" className="relative py-20 lg:py-28 border-b border-white/[0.06] bg-[#07050d]">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-pink-400 mb-3">
            Agency Services
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
            High-Velocity Creative Production &amp; Rapid Web Delivery
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="glass-panel glass-panel-hover rounded-2xl p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
                    {getServiceIcon(service.id)}
                  </div>
                  <span className="font-mono-tabular text-xs font-medium text-zinc-400">
                    {service.index}. {service.turnaround}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold text-white mb-2.5">
                  {service.title}
                </h3>

                <p className="text-base font-medium text-purple-200 leading-snug mb-6">
                  {service.tagline}
                </p>

                <ul className="space-y-3 border-t border-white/[0.08] pt-5 mb-8">
                  {service.deliverables.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-zinc-300">
                      <Check className="h-4 w-4 text-pink-400 mt-0.5 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onSelectService(service.title)}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-5 py-3 text-sm font-semibold text-white hover:border-pink-400/50 hover:bg-gradient-to-r hover:from-purple-600 hover:to-pink-600 transition-all duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400"
              >
                <span>{service.ctaLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
