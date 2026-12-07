import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, PlayCircle, X } from 'lucide-react';

function getEmbedUrl(url) {
  if (!url) return null;
  // Already an embed URL
  if (url.includes('/embed/')) return url;
  // youtu.be/<id>
  const shortMatch = url.match(/youtu\.be\/([a-zA-Z0-9_-]+)/);
  if (shortMatch) return `https://www.youtube.com/embed/${shortMatch[1]}`;
  // youtube.com/watch?v=<id>
  const watchMatch = url.match(/[?&]v=([a-zA-Z0-9_-]+)/);
  if (watchMatch) return `https://www.youtube.com/embed/${watchMatch[1]}`;
  return null;
}

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  const embedUrl = getEmbedUrl(project.videoDemoUrl);

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      aria-modal="true"
      role="dialog"
      aria-label={project.title}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Panel */}
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.98 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="relative z-10 flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10 bg-brand-surfaceLight dark:bg-[#0F172A] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 dark:border-white/10 px-5 sm:px-6 py-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-brand-accent">
              {project.category}
            </p>
            <h3 className="mt-1 text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {project.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="inline-flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:border-brand-accent hover:text-brand-accent transition-colors"
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto px-5 sm:px-6 py-6">
          <div className="grid gap-6 lg:grid-cols-5">
            {/* Media */}
            <div className="lg:col-span-3">
              {embedUrl ? (
                <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-white/10 bg-slate-950 aspect-video">
                  <iframe
                    src={embedUrl}
                    title={`${project.title} demo video`}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : (
                <div className="group relative overflow-hidden rounded-xl border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-slate-800 aspect-video">
                  <img
                    src={project.thumbnail}
                    alt={`${project.title} preview`}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-slate-950/70 px-3 py-1.5 text-xs font-medium text-white backdrop-blur">
                    <PlayCircle size={14} className="text-brand-accent" />
                    Live preview available via demo link
                  </div>
                </div>
              )}

              {/* Live preview iframe option for projects with a real URL (not #) */}
              {!embedUrl && project.liveDemoUrl && project.liveDemoUrl !== '#' && (
                <p className="mt-3 text-xs text-slate-500 dark:text-slate-400 font-mono">
                  Tip: Click “Live Demo” to open the deployed app in a new tab.
                </p>
              )}
            </div>

            {/* Details */}
            <div className="lg:col-span-2">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
                Project overview
              </h4>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {project.longDescription || project.description}
              </p>

              <div className="mt-6">
                <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
                  Tech stack
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span key={tech} className="tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
                  Highlights
                </h4>
                <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                  <li className="flex gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-accent" />
                    <span>Built with a modular, maintainable architecture.</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-accent" />
                    <span>Responsive UI and real-world developer workflow.</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-accent" />
                    <span>Source code and demo available for review.</span>
                  </li>
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                {project.liveDemoUrl && project.liveDemoUrl !== '#' && (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary"
                  >
                    <ExternalLink size={16} />
                    Live Demo
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-secondary"
                  >
                    <Github size={16} />
                    View Code
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
