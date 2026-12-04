import React from 'react';
import { Link } from 'react-router-dom';
import { HiArrowUp } from 'react-icons/hi';
import { profile } from '../../data/profile';
import { useLanguage } from '../../context/LanguageContext';
import SocialLinks from '../common/SocialLinks';

function Footer() {
  const currentYear = new Date().getFullYear();
  const { t } = useLanguage();

  const quickLinks = [
    { name: t.nav.home, to: '/' },
    { name: t.nav.about, to: '/about' },
    { name: t.nav.projects, to: '/projects' },
    { name: t.nav.skills, to: '/skills' },
    { name: t.nav.experience, to: '/experience' },
    { name: t.nav.contact, to: '/contact' },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-slate-200/80 bg-white/90 text-slate-600 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/85 dark:text-slate-400">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <Link
              to="/"
              className="text-xl font-bold text-slate-900 dark:text-white"
            >
              {profile.name}
              <span className="text-blue-600 dark:text-blue-400">.</span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed">
              {t.footer.bio}
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              {t.footer.navigation}
            </h2>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="transition-colors hover:text-blue-600 dark:hover:text-blue-400"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              {t.footer.connect}
            </h2>
            <p className="mt-3 text-sm">{profile.email}</p>
            <div className="mt-4">
              <SocialLinks links={profile.socialLinks} />
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-6 dark:border-slate-800 sm:flex-row">
          <p className="text-sm">
            &copy; {currentYear} {profile.name}. {t.footer.rights}
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-blue-500 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-400 dark:hover:text-blue-400"
          >
            <HiArrowUp className="h-4 w-4" />
            {t.footer.backToTop}
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
