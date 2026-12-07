import { ArrowUp, Github, Linkedin, Mail, Heart, Instagram } from 'lucide-react';
import { profile } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  const quickLinks = [
    { label: t.nav.about, href: '#about' },
    { label: t.nav.projects, href: '#projects' },
    { label: t.nav.events, href: '#events' },
    { label: t.nav.certificates, href: '#certificates' },
    { label: t.nav.skills, href: '#skills' },
    { label: t.nav.contact, href: '#contact' },
  ];

  return (
    <footer className="border-t border-slate-200 dark:border-white/10 bg-brand-bgLight dark:bg-[#0A1020]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="inline-flex items-center gap-2 font-mono text-lg font-semibold text-slate-900 dark:text-white">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-brand-accent/10 text-brand-accent ring-1 ring-brand-accent/30">
                &lt;/&gt;
              </span>
              <span>
                {profile.firstName}
                <span className="text-brand-accent">.dev</span>
              </span>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Full-Stack Software Engineer focused on building reliable backends and polished user
              experiences with Java, FastAPI, and React.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:border-brand-accent hover:text-brand-accent transition-colors"
                aria-label="GitHub"
              >
                <Github size={18} />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:border-brand-accent hover:text-brand-accent transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={profile.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:border-brand-accent hover:text-brand-accent transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:border-brand-accent hover:text-brand-accent transition-colors"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              {t.footer.navigation}
            </h3>
            <ul className="mt-4 space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-600 dark:text-slate-400 hover:text-brand-accent dark:hover:text-brand-accent transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              {t.footer.contact}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <a href={`mailto:${profile.email}`} className="hover:text-brand-accent transition-colors">
                  {profile.email}
                </a>
              </li>
              <li>{profile.location}</li>
              <li>
                <a
                  href={profile.cvUrl}
                  download
                  className="inline-flex items-center gap-2 text-brand-accent hover:text-sky-400 transition-colors font-medium"
                >
                  Download PDF CV
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-200 dark:border-white/10 pt-6">
          <p className="text-sm text-slate-500 dark:text-slate-400 text-center sm:text-left">
            © {new Date().getFullYear()} {profile.name}. {t.footer.builtWith} <span className="inline-block align-middle text-rose-500"><Heart size={14} className="inline" /></span> {t.footer.using}
          </p>
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-white/10 px-3 py-2 text-sm text-slate-600 dark:text-slate-300 hover:border-brand-accent hover:text-brand-accent transition-colors"
            aria-label={t.footer.backToTop}
          >
            {t.footer.backToTop}
            <ArrowUp size={15} />
          </button>
        </div>
      </div>
    </footer>
  );
}
