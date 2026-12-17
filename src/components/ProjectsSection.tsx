import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Timer, Hash, ShieldCheck, ArrowLeftRight } from 'lucide-react';
import {
  PORTFOLIO_PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';

const FILTER_OPTIONS: ProjectCategory[] = [
  'All',
  'AI Video & Ads',
  'Web & Next.js',
  'Python & Streamlit',
];

function PythonAppPreview({ type, title }: { type?: ProjectItem['visualType']; title: string }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#140e27] via-[#0c0918] to-[#1e0d22] p-5 flex flex-col justify-between">
      <div
        className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-purple-600/20 blur-2xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-8 -bottom-8 h-32 w-32 rounded-full bg-pink-600/20 blur-2xl"
        aria-hidden="true"
      />

      <div className="relative flex items-center justify-between text-xs text-zinc-400">
        <span className="font-mono-tabular">streamlit.app</span>
        <span className="text-purple-300">Python 3</span>
      </div>

      <div className="relative my-auto flex flex-col items-center justify-center py-3">
        {type === 'timer' && (
          <div className="flex flex-col items-center gap-2">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-purple-400/30 bg-purple-500/10">
              <Timer className="h-7 w-7 text-pink-300" />
            </div>
            <span className="font-mono-tabular text-2xl font-bold tracking-wider text-white">
              00:25:00
            </span>
          </div>
        )}

        {type === 'number' && (
          <div className="flex flex-col items-center gap-2.5">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-pink-400/30 bg-pink-500/10">
              <Hash className="h-7 w-7 text-purple-300" />
            </div>
            <div className="flex items-center gap-2 font-mono-tabular text-sm text-zinc-200">
              <span className="rounded border border-white/10 bg-white/5 px-2.5 py-1">14</span>
              <span className="rounded border border-pink-400/40 bg-pink-500/15 px-2.5 py-1 text-pink-200">42</span>
              <span className="rounded border border-white/10 bg-white/5 px-2.5 py-1">87</span>
            </div>
          </div>
        )}

        {type === 'security' && (
          <div className="flex flex-col items-center gap-2.5 w-full max-w-[200px]">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-fuchsia-400/30 bg-fuchsia-500/10">
              <ShieldCheck className="h-7 w-7 text-fuchsia-300" />
            </div>
            <div className="w-full space-y-1.5">
              <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-purple-500 to-pink-500" />
              </div>
              <p className="text-center font-mono-tabular text-[11px] text-zinc-300">
                Entropy Verified
              </p>
            </div>
          </div>
        )}

        {type === 'converter' && (
          <div className="flex flex-col items-center gap-2.5">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-purple-400/30 bg-purple-500/10">
              <ArrowLeftRight className="h-7 w-7 text-pink-300" />
            </div>
            <div className="font-mono-tabular text-sm text-zinc-200">
              1.00 km <span className="text-pink-400">=</span> 1,000 m
            </div>
          </div>
        )}
      </div>

      <div className="relative text-center text-[11px] text-zinc-400 truncate">
        {title}
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('All');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleProjects =
    activeFilter === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((item) => item.category === activeFilter);

  return (
    <section id="projects" className="relative py-20 lg:py-28 border-b border-white/[0.06] bg-[#050409]">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-purple-400 mb-3">
              Selected Portfolio
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
              Live AI Ads, Websites &amp; Python Applications
            </h2>
          </div>

          {/* Interactive Category Filter Segmented Control */}
          <div
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#0d0a18] p-1"
            role="tablist"
            aria-label="Filter portfolio projects by category"
          >
            {FILTER_OPTIONS.map((category) => {
              const isActive = activeFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(category)}
                  className={`rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400 ${
                    isActive
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md shadow-purple-900/30'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              className={`glass-panel glass-panel-hover group rounded-2xl overflow-hidden flex flex-col ${
                project.featured && activeFilter === 'All' && idx === 0 ? 'lg:col-span-2' : ''
              }`}
            >
              {/* Visual Header */}
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`relative block w-full overflow-hidden bg-[#110c20] ${
                  project.featured && activeFilter === 'All' && idx === 0
                    ? 'aspect-[16/9] lg:aspect-[21/10]'
                    : 'aspect-[16/10]'
                }`}
              >
                {project.image && !failedImages[project.id] ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    onError={() => setFailedImages((prev) => ({ ...prev, [project.id]: true }))}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                ) : (
                  <PythonAppPreview type={project.visualType} title={project.title} />
                )}

                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0814] via-transparent to-transparent opacity-80"
                  aria-hidden="true"
                />
              </a>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center gap-2 text-xs text-zinc-400 mb-2">
                    <span className="text-purple-300 font-medium">{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.platform}</span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-white mb-2 group-hover:text-pink-200 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-sm text-zinc-300 leading-relaxed mb-5">
                    {project.description}
                  </p>
                </div>

                <div className="border-t border-white/[0.07] pt-4 flex items-center justify-between">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-pink-300 hover:text-white transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Launch Live Project</span>
                    <ExternalLink className="h-4 w-4" />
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
