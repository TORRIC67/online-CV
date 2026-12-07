import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Github, Play } from 'lucide-react';
import { projects } from '../data/portfolioData';
import ProjectModal from './ProjectModal';

const filters = ['All', 'Java', 'Python/FastAPI', 'React', 'PHP'];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return projects;
    return projects.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  return (
    <section id="projects" className="relative py-24 sm:py-28 bg-white dark:bg-[#0B1222]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl">
          <p className="section-kicker">Featured work</p>
          <h2 className="section-title mt-3">
            Projects that ship <span className="text-gradient">real value</span>
          </h2>
          <p className="section-subtitle">
            A selection of full-stack builds spanning Java APIs, Python/FastAPI services, and
            React frontends. Filter by stack and open any project for details and demos.
          </p>
        </div>

        {/* Filters */}
        <div className="mt-10 flex flex-wrap gap-2">
          {filters.map((filter) => {
            const isActive = activeFilter === filter;
            const count =
              filter === 'All' ? projects.length : projects.filter((p) => p.category === filter).length;
            return (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 border ${
                  isActive
                    ? 'bg-brand-accent text-slate-950 border-brand-accent shadow-glow'
                    : 'bg-transparent text-slate-600 dark:text-slate-300 border-slate-200 dark:border-white/10 hover:border-brand-accent/50 hover:text-brand-accent'
                }`}
              >
                <span>{filter}</span>
                <span
                  className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[10px] font-mono ${
                    isActive
                      ? 'bg-slate-950/15 text-slate-900'
                      : 'bg-slate-100 dark:bg-white/5 text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Grid */}
        <motion.div layout className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.25 }}
                className="card group flex h-full flex-col overflow-hidden hover:-translate-y-1 hover:shadow-xl hover:shadow-sky-900/5 dark:hover:shadow-black/20"
              >
                {/* Thumbnail */}
                <button
                  onClick={() => setSelectedProject(project)}
                  className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-800 text-left"
                  aria-label={`Open ${project.title} details`}
                >
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/10 to-transparent opacity-80" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="inline-flex items-center gap-2 rounded-full bg-white/95 dark:bg-slate-900/90 px-4 py-2 text-sm font-semibold text-slate-900 dark:text-white shadow-lg">
                      <Play size={16} className="text-brand-accent" />
                      View details
                    </span>
                  </div>
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="rounded-full bg-slate-950/60 px-3 py-1 font-mono text-[11px] text-sky-200 backdrop-blur">
                      {project.category}
                    </span>
                    {project.featured && (
                      <span className="rounded-full bg-emerald-500/90 px-3 py-1 text-[11px] font-semibold text-white">
                        Featured
                      </span>
                    )}
                  </div>
                </button>

                {/* Content */}
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-brand-accent transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400 line-clamp-3">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <span key={tech} className="tag">
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 4 && (
                      <span className="inline-flex items-center rounded-md px-2 py-1 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                        +{project.techStack.length - 4}
                      </span>
                    )}
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-200 dark:border-white/10 pt-4">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="text-sm font-semibold text-brand-accent hover:text-sky-400 transition-colors"
                    >
                      View case study →
                    </button>
                    <div className="flex items-center gap-2">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 dark:border-white/10 text-slate-500 dark:text-slate-400 hover:border-brand-accent hover:text-brand-accent transition-colors"
                          aria-label={`Open ${project.title} GitHub`}
                          onClick={(e) => e.stopPropagation()}
                        >
                          <Github size={16} />
                        </a>
                      )}
                      {project.liveDemoUrl && project.liveDemoUrl !== '#' && (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 dark:border-white/10 text-slate-500 dark:text-slate-400 hover:border-brand-accent hover:text-brand-accent transition-colors"
                          aria-label={`Open ${project.title} live demo`}
                          onClick={(e) => e.stopPropagation()}
                        >
                          <ExternalLink size={16} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
