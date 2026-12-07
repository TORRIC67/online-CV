import { motion } from 'framer-motion';
import { Briefcase, Code2, Database, Wrench } from 'lucide-react';
import { skills, experience } from '../data/portfolioData';

const categoryMeta = {
  backend: {
    label: 'Backend',
    icon: Database,
    accent: 'text-emerald-500',
    bar: 'from-emerald-400 to-emerald-500',
    ring: 'ring-emerald-400/20',
  },
  frontend: {
    label: 'Frontend',
    icon: Code2,
    accent: 'text-sky-500',
    bar: 'from-sky-400 to-cyan-400',
    ring: 'ring-sky-400/20',
  },
  tools: {
    label: 'Tools & Workflow',
    icon: Wrench,
    accent: 'text-amber-500',
    bar: 'from-amber-400 to-orange-400',
    ring: 'ring-amber-400/20',
  },
};

function SkillBar({ name, level, note, barClass, delay = 0 }) {
  return (
    <div className="group">
      <div className="flex items-baseline justify-between gap-4">
        <div>
          <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">{name}</span>
          {note && (
            <span className="ml-2 hidden sm:inline text-xs text-slate-500 dark:text-slate-400">
              — {note}
            </span>
          )}
        </div>
        <span className="font-mono text-xs text-slate-500 dark:text-slate-400">{level}%</span>
      </div>
      <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
        <motion.div
          className={`h-full rounded-full bg-gradient-to-r ${barClass}`}
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.8, delay, ease: 'easeOut' }}
        />
      </div>
      {note && <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 sm:hidden">{note}</p>}
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="py-24 sm:py-28 bg-slate-50 dark:bg-brand-bg">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="section-kicker">Expertise</p>
          <h2 className="section-title mt-3">
            Experience & <span className="text-gradient">tech stack</span>
          </h2>
          <p className="section-subtitle">
            A practical, end-to-end skill set — from Java and FastAPI backends to responsive React
            interfaces, backed by solid tooling and engineering habits.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-5">
          {/* Experience timeline */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-accent/10 text-brand-accent ring-1 ring-brand-accent/20">
                <Briefcase size={18} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Experience</h3>
            </div>

            <div className="relative space-y-8 border-l border-slate-200 dark:border-white/10 pl-6 ml-2">
              {experience.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="relative"
                >
                  <span className="absolute -left-[31px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-white dark:bg-brand-bg ring-2 ring-brand-accent">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-accent" />
                  </span>
                  <p className="font-mono text-xs text-brand-accent">{item.period}</p>
                  <h4 className="mt-1 text-base font-bold text-slate-900 dark:text-white">
                    {item.role}
                  </h4>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                    {item.company}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.description}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {item.highlights.map((h) => (
                      <span
                        key={h}
                        className="inline-flex rounded-md bg-slate-100 dark:bg-white/5 px-2.5 py-1 text-[11px] font-medium text-slate-600 dark:text-slate-300 ring-1 ring-inset ring-slate-200 dark:ring-white/10"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Quick summary card */}
            <div className="mt-8 rounded-2xl border border-brand-accent/20 bg-gradient-to-br from-brand-accent/10 to-brand-accent2/10 p-5">
              <p className="font-mono text-xs uppercase tracking-widest text-brand-accent">Core focus</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                I specialize in building <span className="font-semibold text-slate-900 dark:text-white">Java</span> and{' '}
                <span className="font-semibold text-slate-900 dark:text-white">Python (FastAPI)</span> backends paired with{' '}
                <span className="font-semibold text-slate-900 dark:text-white">React</span> frontends — delivering fast,
                reliable, and user-friendly products.
              </p>
            </div>
          </div>

          {/* Skills matrix */}
          <div className="lg:col-span-3 space-y-6">
            {Object.entries(skills).map(([key, items]) => {
              const meta = categoryMeta[key];
              const Icon = meta.icon;
              return (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.4 }}
                  className="card p-5 sm:p-6"
                >
                  <div className="flex items-center gap-3 mb-5">
                    <div className={`inline-flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 dark:bg-white/5 ${meta.accent} ring-1 ${meta.ring}`}>
                      <Icon size={18} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white">{meta.label}</h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {items.length} skills
                      </p>
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {items.map((skill, i) => (
                      <SkillBar
                        key={skill.name}
                        name={skill.name}
                        level={skill.level}
                        note={skill.note}
                        barClass={meta.bar}
                        delay={i * 0.04}
                      />
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
