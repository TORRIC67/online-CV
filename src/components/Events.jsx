import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, MapPin, X, ZoomIn, Award } from 'lucide-react';
import { events } from '../data/portfolioData';

function EventLightbox({ event, onClose }) {
  useEffect(() => {
    if (!event) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [event, onClose]);

  if (!event) return null;

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-label={event.eventName}
    >
      <div className="absolute inset-0 bg-slate-950/75 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.98 }}
        transition={{ duration: 0.25 }}
        className="relative z-10 w-full max-w-4xl overflow-hidden rounded-2xl border border-white/10 bg-white dark:bg-[#0F172A] shadow-2xl max-h-[90vh] flex flex-col"
      >
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 dark:border-white/10 px-5 py-4">
          <div className="min-w-0">
            <p className="font-mono text-xs uppercase tracking-widest text-brand-accent">Event badge</p>
            <h3 className="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-white truncate">
              {event.eventName}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="inline-flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:border-brand-accent hover:text-brand-accent transition-colors"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>
        <div className="overflow-y-auto grid md:grid-cols-2">
          <div className="bg-slate-100 dark:bg-slate-900 min-h-[260px]">
            <img
              src={event.badgeImageUrl}
              alt={`${event.eventName} badge`}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="p-6 sm:p-8">
            <div className="inline-flex items-center gap-2 rounded-full bg-brand-accent/10 px-3 py-1 text-xs font-semibold text-brand-accent ring-1 ring-brand-accent/20">
              <Award size={14} />
              {event.role}
            </div>
            <h4 className="mt-4 text-2xl font-bold text-slate-900 dark:text-white">{event.eventName}</h4>
            <div className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              <p className="flex items-center gap-2">
                <Calendar size={15} className="text-brand-accent" />
                {event.date}
              </p>
              <p className="flex items-center gap-2">
                <MapPin size={15} className="text-brand-accent" />
                {event.location}
              </p>
            </div>
            <div className="mt-6">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">Key takeaways</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {event.summary}
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Events() {
  const [activeEvent, setActiveEvent] = useState(null);

  return (
    <section id="events" className="py-24 sm:py-28 bg-slate-50 dark:bg-brand-bg">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="section-kicker">Community & growth</p>
          <h2 className="section-title mt-3">
            Major events & <span className="text-gradient">badges</span>
          </h2>
          <p className="section-subtitle">
            I actively learn in public — attending conferences, workshops, and hackathons to stay
            sharp and connected with the tech community.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {events.map((event, index) => (
            <motion.article
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="group card overflow-hidden hover:-translate-y-1 hover:shadow-xl"
            >
              <button
                onClick={() => setActiveEvent(event)}
                className="relative aspect-[4/3] w-full overflow-hidden bg-slate-200 dark:bg-slate-800 text-left"
                aria-label={`View ${event.eventName} badge`}
              >
                <img
                  src={event.badgeImageUrl}
                  alt={`${event.eventName} badge`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/50 to-slate-950/10 opacity-70 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute inset-0 p-4 flex flex-col justify-end">
                  <div className="translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <span className="inline-flex items-center rounded-full bg-brand-accent/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-slate-950">
                      {event.role}
                    </span>
                    <p className="mt-2 text-white font-semibold text-sm leading-snug line-clamp-2">
                      {event.eventName}
                    </p>
                    <p className="mt-1 text-slate-300 text-xs flex items-center gap-1">
                      <Calendar size={12} /> {event.date}
                    </p>
                    <p className="mt-2 text-slate-200 text-xs leading-relaxed line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden sm:block">
                      {event.summary}
                    </p>
                  </div>
                </div>
                <div className="absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 dark:bg-slate-900/80 text-slate-700 dark:text-white opacity-0 group-hover:opacity-100 transition-all duration-300 shadow">
                  <ZoomIn size={14} />
                </div>
              </button>

              <div className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-white leading-snug">
                      {event.eventName}
                    </h3>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                      <MapPin size={12} className="text-brand-accent" />
                      {event.location}
                    </p>
                  </div>
                </div>
                <p className="mt-3 text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3">
                  {event.summary}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeEvent && <EventLightbox event={activeEvent} onClose={() => setActiveEvent(null)} />}
      </AnimatePresence>
    </section>
  );
}
