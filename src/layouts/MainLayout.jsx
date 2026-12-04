import React, { Suspense } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import TechBackground from '../components/background/TechBackground';
import { useLanguage } from '../context/LanguageContext';

function RouteLoader() {
  const { t } = useLanguage();

  return (
    <div
      role="status"
      aria-live="polite"
      className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl items-center justify-center px-4"
    >
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-slate-200/80 bg-white/75 px-8 py-6 backdrop-blur-md dark:border-cyan-400/20 dark:bg-slate-900/70">
        <span className="h-8 w-8 animate-spin rounded-full border-2 border-cyan-500/30 border-t-cyan-500 dark:border-cyan-400/30 dark:border-t-cyan-300" />
        <span className="text-xs font-semibold uppercase tracking-widest text-slate-600 dark:text-cyan-300">
          {t.common.loading}
        </span>
      </div>
    </div>
  );
}

function MainLayout() {
  const { pathname } = useLocation();
  const { t } = useLanguage();

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="relative flex min-h-screen flex-col text-slate-900 dark:text-slate-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
      >
        {t.common.skipToContent}
      </a>
      <TechBackground />
      <Navbar />
      <main id="main-content" className="relative z-10 flex-1 pt-16">
        <Suspense fallback={<RouteLoader />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

export default MainLayout;
