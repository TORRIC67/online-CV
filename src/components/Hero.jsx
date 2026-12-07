import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Github, Linkedin, Mail, MapPin, Sparkles, Instagram } from 'lucide-react';
import { profile } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';

const stackPills = [
  'Java',
  'Python',
  'FastAPI',
  'React',
  'JavaScript',
  'HTML5',
  'CSS3',
  'PHP',
  'Bootstrap',
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export default function Hero() {
  const { t } = useLanguage();
  const handleScroll = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="about"
      className="relative min-h-screen overflow-hidden bg-brand-bgLight dark:bg-brand-bg pt-28 sm:pt-32"
    >
      {/* Background decorations */}
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-70 dark:opacity-100" />
      <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-brand-accent/20 blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 -right-24 h-80 w-80 rounded-full bg-brand-accent2/15 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:px-8 lg:grid-cols-2 lg:items-center lg:gap-8 pb-16">
        {/* Left: copy */}
        <motion.div variants={container} initial="hidden" animate="show" className="max-w-2xl">
          <motion.div variants={item} className="inline-flex items-center gap-2 rounded-full border border-emerald-200 dark:border-emerald-400/20 bg-emerald-50 dark:bg-emerald-400/10 px-4 py-1.5 text-sm text-emerald-700 dark:text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
            </span>
            {t.hero.available}
          </motion.div>

          <motion.p variants={item} className="mt-6 font-mono text-sm sm:text-base text-brand-accent">
            {t.hero.greeting} {profile.name} —
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-3 text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl"
          >
            {t.hero.titleLine1}
            <span className="block text-gradient">{t.hero.titleLine2}</span>
          </motion.h1>

          <motion.p variants={item} className="mt-6 text-lg leading-relaxed text-slate-600 dark:text-slate-300 max-w-xl">
            {profile.valueProposition}
          </motion.p>

          <motion.div variants={item} className="mt-4 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
            <MapPin size={16} className="text-brand-accent" />
            <span>{profile.location}</span>
          </motion.div>

          {/* Tech pills */}
          <motion.div variants={item} className="mt-8">
            <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
              <Sparkles size={14} className="text-brand-accent" />
              {t.hero.coreStack}
            </p>
            <div className="flex flex-wrap gap-2">
              {stackPills.map((tech) => (
                <span
                  key={tech}
                  className="group inline-flex items-center rounded-full border border-slate-200 dark:border-white/10 bg-brand-surfaceLight/90 dark:bg-white/5 px-3.5 py-1.5 font-mono text-xs text-slate-700 dark:text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-accent/60 hover:text-brand-accent hover:shadow-glow cursor-default"
                >
                  <span className="mr-1.5 text-brand-accent2 opacity-70 group-hover:opacity-100">#</span>
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>

          {/* CTAs */}
          <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-4">
            <button
              onClick={() => handleScroll('#projects')}
              className="btn-primary"
            >
              {t.hero.viewProjects}
              <ArrowRight size={16} />
            </button>
            <button
              onClick={() => handleScroll('#contact')}
              className="btn-secondary"
            >
              {t.hero.contactMe}
            </button>
            <div className="ml-2 flex items-center gap-2">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 transition-all hover:-translate-y-0.5 hover:border-brand-accent hover:text-brand-accent"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 transition-all hover:-translate-y-0.5 hover:border-brand-accent hover:text-brand-accent"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href={profile.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 transition-all hover:-translate-y-0.5 hover:border-brand-accent hover:text-brand-accent"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 transition-all hover:-translate-y-0.5 hover:border-brand-accent hover:text-brand-accent"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* Right: visual code card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: 'easeOut' }}
          className="relative mx-auto w-full max-w-xl lg:max-w-none"
        >
          <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-brand-accent/20 to-brand-accent2/20 blur-2xl" />
          <div className="relative rounded-2xl border border-slate-200 dark:border-white/10 bg-brand-surfaceLight/95 dark:bg-slate-900/80 shadow-2xl backdrop-blur">
            {/* Window chrome */}
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-rose-400" />
                <span className="h-3 w-3 rounded-full bg-amber-400" />
                <span className="h-3 w-3 rounded-full bg-emerald-400" />
              </div>
              <span className="font-mono text-xs text-slate-500 dark:text-slate-400">engineer.java</span>
              <div className="w-10" />
            </div>
            {/* Code */}
            <div className="p-5 sm:p-6 font-mono text-[13px] sm:text-sm leading-7 overflow-x-auto">
              <pre className="text-slate-700 dark:text-slate-300">
                <code>
                  <span className="text-violet-500 dark:text-violet-400">public class</span>{' '}
                  <span className="text-sky-600 dark:text-sky-300">Engineer</span>{' '}
                  <span className="text-slate-500">{'{'}</span>
                  {'\n'}
                  {'  '}
                  <span className="text-violet-500 dark:text-violet-400">private final</span>{' '}
                  <span className="text-sky-600 dark:text-sky-300">String</span> name ={' '}
                  <span className="text-emerald-600 dark:text-emerald-400">&quot;{profile.name}&quot;</span>;
                  {'\n'}
                  {'  '}
                  <span className="text-violet-500 dark:text-violet-400">private final</span>{' '}
                  <span className="text-sky-600 dark:text-sky-300">String</span>[] stack = {'{'}
                  {'\n'}
                  {'    '}
                  <span className="text-emerald-600 dark:text-emerald-400">&quot;Java&quot;</span>,{' '}
                  <span className="text-emerald-600 dark:text-emerald-400">&quot;FastAPI&quot;</span>,{' '}
                  <span className="text-emerald-600 dark:text-emerald-400">&quot;React&quot;</span>,{' '}
                  <span className="text-emerald-600 dark:text-emerald-400">&quot;Python&quot;</span>
                  {'\n'}
                  {'  '}
                  {'};'}
                  {'\n\n'}
                  {'  '}
                  <span className="text-violet-500 dark:text-violet-400">public</span>{' '}
                  <span className="text-sky-600 dark:text-sky-300">String</span>{' '}
                  <span className="text-amber-600 dark:text-amber-300">build</span>() {'{'}
                  {'\n'}
                  {'    '}
                  <span className="text-violet-500 dark:text-violet-400">return</span>{' '}
                  <span className="text-emerald-600 dark:text-emerald-400">&quot;Robust APIs + beautiful UIs&quot;</span>;
                  {'\n'}
                  {'  '}
                  {'}'}
                  {'\n'}
                  <span className="text-slate-500">{'}'}</span>
                </code>
              </pre>
            </div>
            {/* Bottom status */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-200 dark:border-white/10 px-4 py-3 text-xs font-mono text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Ready to build
              </span>
              <span>Java • FastAPI • React</span>
              <span className="ml-auto text-brand-accent">v1.0.0</span>
            </div>
          </div>

          {/* Floating stats */}
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-3">
            {profile.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-slate-200 dark:border-white/10 bg-brand-surfaceLight/90 dark:bg-white/5 backdrop-blur px-4 py-3 text-center"
              >
                <p className="text-2xl font-extrabold text-slate-900 dark:text-white">{stat.value}</p>
                <p className="mt-1 text-[11px] leading-tight text-slate-500 dark:text-slate-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <button
        onClick={() => handleScroll('#projects')}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden sm:inline-flex flex-col items-center gap-2 text-slate-400 hover:text-brand-accent transition-colors"
        aria-label="Scroll to projects"
      >
        <span className="text-xs font-mono tracking-widest">{t.hero.scroll}</span>
        <ChevronDown size={18} className="animate-bounce" />
      </button>
    </section>
  );
}
