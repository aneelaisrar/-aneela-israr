import { motion } from 'framer-motion';
import {
  Film,
  Cpu,
  Globe,
  Clapperboard,
  Sparkles,
  Code2,
  Terminal,
  Layers,
  Video,
  Wand2,
  Rocket,
} from 'lucide-react';
import { SKILL_GROUPS, type SkillGroup } from '../data/portfolioData';

function getCategoryIcon(iconName: SkillGroup['iconName']) {
  switch (iconName) {
    case 'film':
      return <Film className="h-6 w-6 text-pink-400" />;
    case 'cpu':
      return <Cpu className="h-6 w-6 text-purple-400" />;
    case 'globe':
      return <Globe className="h-6 w-6 text-fuchsia-400" />;
  }
}

function getSkillItemIcon(skill: string) {
  const s = skill.toLowerCase();
  if (s.includes('video') || s.includes('reel') || s.includes('trailer') || s.includes('premiere') || s.includes('capcut')) {
    return <Clapperboard className="h-3.5 w-3.5 text-pink-400/90 shrink-0" />;
  }
  if (s.includes('ad') || s.includes('heygen') || s.includes('flow') || s.includes('seedance')) {
    return <Video className="h-3.5 w-3.5 text-fuchsia-400/90 shrink-0" />;
  }
  if (s.includes('prompt') || s.includes('generative') || s.includes('gpt') || s.includes('claude')) {
    return <Wand2 className="h-3.5 w-3.5 text-purple-300/90 shrink-0" />;
  }
  if (s.includes('antigravity')) {
    return <Sparkles className="h-3.5 w-3.5 text-pink-300/90 shrink-0" />;
  }
  if (s.includes('next') || s.includes('react') || s.includes('typescript') || s.includes('html')) {
    return <Code2 className="h-3.5 w-3.5 text-fuchsia-300/90 shrink-0" />;
  }
  if (s.includes('python') || s.includes('streamlit') || s.includes('vs code')) {
    return <Terminal className="h-3.5 w-3.5 text-purple-300/90 shrink-0" />;
  }
  if (s.includes('vercel')) {
    return <Rocket className="h-3.5 w-3.5 text-pink-300/90 shrink-0" />;
  }
  return <Layers className="h-3.5 w-3.5 text-zinc-300 shrink-0" />;
}

export default function SkillsSection() {
  return (
    <section id="skills" className="relative py-20 lg:py-28 border-b border-white/[0.06] bg-[#050409]">
      {/* Soft top radial highlight */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(ellipse_at_top,rgba(147,51,234,0.12),transparent_70%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-purple-400 mb-3">
            Capabilities &amp; Stack
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
            Full-Spectrum AI Production &amp; Modern Web Engineering
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {SKILL_GROUPS.map((group, idx) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="glass-panel glass-panel-hover rounded-2xl p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
                    {getCategoryIcon(group.iconName)}
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">{group.title}</h3>
                    <p className="text-xs text-zinc-400 mt-0.5">{group.subtitle}</p>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-2.5">
                  {group.items.map((skill) => (
                    <div
                      key={skill}
                      className="flex items-center gap-2.5 rounded-lg border border-white/[0.07] bg-white/[0.025] px-3 py-2.5 text-sm font-medium text-zinc-200 hover:border-purple-400/35 hover:bg-white/[0.05] transition-colors"
                    >
                      {getSkillItemIcon(skill)}
                      <span className="truncate">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
