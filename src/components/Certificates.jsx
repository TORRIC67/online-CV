import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, BadgeCheck, Calendar, ExternalLink, X, ZoomIn } from 'lucide-react';
import { certificates } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';

function CertificateModal({ cert, onClose }) {
  useEffect(() => {
    if (!cert) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [cert, onClose]);

  if (!cert) return null;

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-label={cert.courseTitle}
    >
      <div className="absolute inset-0 bg-slate-950/75 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.98 }}
        transition={{ duration: 0.25 }}
        className="relative z-10 flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10 bg-brand-surfaceLight dark:bg-[#0F172A] shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 dark:border-white/10 px-5 sm:px-6 py-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-brand-accent">Certificate</p>
            <h3 className="mt-1 text-lg sm:text-2xl font-bold text-slate-900 dark:text-white">
              {cert.courseTitle}
            </h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {cert.issuer} · {cert.date}
            </p>
          </div>
          <button
            onClick={onClose}
            className="inline-flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:border-brand-accent hover:text-brand-accent transition-colors"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        <div className="overflow-y-auto p-4 sm:p-6">
          <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-slate-900">
            <img
              src={cert.certificateImageUrl}
              alt={`${cert.courseTitle} certificate`}
              className="w-full h-auto max-h-[65vh] object-contain mx-auto"
            />
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
              <BadgeCheck size={16} className="text-brand-accent2" />
              <span>{t.certificates.credentialNote}</span>
            </div>
            {cert.credentialUrl && (
              <a
                href={cert.credentialUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                <ExternalLink size={16} />
                {t.certificates.verify}
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Certificates() {
  const { t } = useLanguage();
  const [activeCert, setActiveCert] = useState(null);

  return (
    <section id="certificates" className="py-24 sm:py-28 bg-brand-bgLight dark:bg-[#0B1222]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="section-kicker">{t.certificates.kicker}</p>
          <h2 className="section-title mt-3">
            {t.certificates.titleA}<span className="text-gradient">{t.certificates.titleB}</span>
          </h2>
          <p className="section-subtitle">{t.certificates.subtitle}</p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((cert, index) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: index * 0.04 }}
              className="card group overflow-hidden hover:-translate-y-1 hover:shadow-xl"
            >
              <button
                onClick={() => setActiveCert(cert)}
                className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100 dark:bg-slate-800 text-left"
                aria-label={`View ${cert.courseTitle} certificate`}
              >
                <img
                  src={cert.certificateImageUrl}
                  alt={`${cert.courseTitle} certificate`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/35 transition-colors duration-300" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/95 dark:bg-slate-900/90 px-4 py-2 text-sm font-semibold text-slate-900 dark:text-white shadow-lg">
                    <ZoomIn size={16} className="text-brand-accent" />
                    {t.certificates.view}
                  </span>
                </div>
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-surfaceLight/95 dark:bg-slate-900/80 px-3 py-1 text-[11px] font-semibold text-slate-700 dark:text-slate-200 backdrop-blur">
                    <Award size={12} className="text-brand-accent" />
                    {cert.issuer.split('(')[0].trim()}
                  </span>
                </div>
              </button>

              <div className="p-5">
                <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
                  {cert.courseTitle}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">{cert.issuer}</p>

                <div className="mt-4 flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-500 dark:text-slate-400">
                    <Calendar size={13} className="text-brand-accent" />
                    {cert.date}
                  </span>
                  <div className="flex items-center gap-2">
                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-brand-accent transition-colors"
                        aria-label={`Verify ${cert.courseTitle} credential`}
                      >
                        Verify
                        <ExternalLink size={13} />
                      </a>
                    )}
                  </div>
                </div>

                <button
                  onClick={() => setActiveCert(cert)}
                  className="mt-4 w-full inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 dark:border-white/10 px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 hover:border-brand-accent hover:text-brand-accent transition-colors"
                >
                  <ZoomIn size={15} />
                  {t.certificates.view}
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeCert && <CertificateModal cert={activeCert} onClose={() => setActiveCert(null)} />}
      </AnimatePresence>
    </section>
  );
}
