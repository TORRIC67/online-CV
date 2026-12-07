import { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, MapPin, Send, Loader2, CheckCircle2, AlertCircle, Instagram } from 'lucide-react';
import { profile } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';

function encode(data) {
  return Object.keys(data)
    .map((key) => encodeURIComponent(key) + '=' + encodeURIComponent(data[key]))
    .join('&');
}

export default function Contact() {
  const { t } = useLanguage();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState({ state: 'idle', message: '' }); // idle | submitting | success | error

  const onChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus({ state: 'submitting', message: '' });
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode({ 'form-name': 'contact', ...form }),
      });
      if (!res.ok) throw new Error('Network response was not ok');
      setStatus({ state: 'success', message: t.contact.success });
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setStatus({
        state: 'error',
        message: t.contact.error,
      });
    }
  };

  return (
    <section id="contact" className="py-24 sm:py-28 bg-brand-bgLight dark:bg-[#0B1222]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="section-kicker">{t.contact.kicker}</p>
          <h2 className="section-title mt-3">
            {t.contact.titleA}<span className="text-gradient">{t.contact.titleB}</span>
          </h2>
          <p className="section-subtitle">{t.contact.subtitle}</p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-5">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="card p-6">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">{t.contact.details}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                {t.contact.detailsSub}
              </p>

              <div className="mt-6 space-y-4">
                <a
                  href={`mailto:${profile.email}`}
                  className="group flex items-center gap-4 rounded-xl border border-transparent p-3 -m-3 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors"
                >
                  <span className="inline-flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg bg-brand-accent/10 text-brand-accent ring-1 ring-brand-accent/20">
                    <Mail size={18} />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">{t.contact.email}</p>
                    <p className="text-sm font-medium text-slate-800 dark:text-slate-200 group-hover:text-brand-accent transition-colors">
                      {profile.email}
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-3 -m-3">
                  <span className="inline-flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg bg-brand-accent2/10 text-brand-accent2 ring-1 ring-brand-accent2/20">
                    <MapPin size={18} />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">{t.contact.location}</p>
                    <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{profile.location}</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-slate-200 dark:border-white/10 pt-6">
                <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                  {t.contact.findMe}
                </p>
                <div className="flex items-center gap-3">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:border-brand-accent hover:text-brand-accent hover:-translate-y-0.5 transition-all"
                    aria-label="GitHub"
                  >
                    <Github size={20} />
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:border-brand-accent hover:text-brand-accent hover:-translate-y-0.5 transition-all"
                    aria-label="LinkedIn"
                  >
                    <Linkedin size={20} />
                  </a>
                  <a
                    href={profile.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:border-brand-accent hover:text-brand-accent hover:-translate-y-0.5 transition-all"
                    aria-label="Instagram"
                  >
                    <Instagram size={20} />
                  </a>
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:border-brand-accent hover:text-brand-accent hover:-translate-y-0.5 transition-all"
                    aria-label="Email"
                  >
                    <Mail size={20} />
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-brand-accent/20 bg-gradient-to-br from-brand-accent/10 to-transparent p-6">
              <p className="font-mono text-sm text-brand-accent">&lt;open_to_work /&gt;</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                I&apos;m particularly interested in backend-heavy full-stack roles, API design, and
                product-focused engineering teams.
              </p>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="lg:col-span-3"
          >
            <form
              name="contact"
              method="POST"
              data-netlify="true"
              data-netlify-honeypot="bot-field"
              onSubmit={onSubmit}
              className="card p-6 sm:p-8"
            >
              {/* Netlify form-name hidden input */}
              <input type="hidden" name="form-name" value="contact" />
              {/* Honeypot */}
              <p className="hidden">
                <label>
                  Don&apos;t fill this out if you&apos;re human: <input name="bot-field" />
                </label>
              </p>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                    Full name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={onChange}
                    placeholder="Your name"
                    className="mt-2 w-full rounded-lg border border-slate-300 dark:border-white/10 bg-brand-surfaceLight dark:bg-white/5 px-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-brand-accent focus:outline-none focus:ring-2 focus:ring-brand-accent/20"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                    Email address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={onChange}
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-lg border border-slate-300 dark:border-white/10 bg-brand-surfaceLight dark:bg-white/5 px-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-brand-accent focus:outline-none focus:ring-2 focus:ring-brand-accent/20"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="subject" className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={onChange}
                  placeholder="Project inquiry / Role opportunity"
                  className="mt-2 w-full rounded-lg border border-slate-300 dark:border-white/10 bg-brand-surfaceLight dark:bg-white/5 px-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-brand-accent focus:outline-none focus:ring-2 focus:ring-brand-accent/20"
                />
              </div>

              <div className="mt-5">
                <label htmlFor="message" className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  value={form.message}
                  onChange={onChange}
                  placeholder="Tell me about your project or opportunity..."
                  className="mt-2 w-full resize-y rounded-lg border border-slate-300 dark:border-white/10 bg-brand-surfaceLight dark:bg-white/5 px-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-brand-accent focus:outline-none focus:ring-2 focus:ring-brand-accent/20"
                />
              </div>

              {/* Status messages */}
              {status.state === 'success' && (
                <div className="mt-5 flex items-start gap-3 rounded-lg border border-emerald-200 dark:border-emerald-500/20 bg-emerald-50 dark:bg-emerald-500/10 px-4 py-3 text-sm text-emerald-800 dark:text-emerald-200">
                  <CheckCircle2 size={18} className="mt-0.5 flex-shrink-0" />
                  <p>{status.message}</p>
                </div>
              )}
              {status.state === 'error' && (
                <div className="mt-5 flex items-start gap-3 rounded-lg border border-rose-200 dark:border-rose-500/20 bg-rose-50 dark:bg-rose-500/10 px-4 py-3 text-sm text-rose-800 dark:text-rose-200">
                  <AlertCircle size={18} className="mt-0.5 flex-shrink-0" />
                  <p>{status.message}</p>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {t.contact.powered}
                </p>
                <button
                  type="submit"
                  disabled={status.state === 'submitting'}
                  className="btn-primary disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {status.state === 'submitting' ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      {t.contact.sending}
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      {t.contact.send}
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
