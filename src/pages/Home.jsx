import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { HiDownload, HiArrowRight } from 'react-icons/hi';
import { FaReact, FaPhp, FaLaravel, FaDatabase } from 'react-icons/fa';
import { profile } from '../data/profile';
import { useLanguage } from '../context/LanguageContext';
import SocialLinks from '../components/common/SocialLinks';
import RoleTypewriter from '../components/common/RoleTypewriter';

const heroOrbitIcons = [
  { Icon: FaReact, label: 'React', pos: '-top-3 left-1/2 -translate-x-1/2', color: 'text-cyan-500 dark:text-cyan-400', delay: '0s' },
  { Icon: FaPhp, label: 'PHP', pos: 'top-1/2 -right-3 -translate-y-1/2', color: 'text-indigo-500 dark:text-indigo-400', delay: '1s' },
  { Icon: FaLaravel, label: 'Laravel', pos: '-bottom-3 left-1/2 -translate-x-1/2', color: 'text-rose-500 dark:text-rose-400', delay: '2s' },
  { Icon: FaDatabase, label: 'Database', pos: 'top-1/2 -left-3 -translate-y-1/2', color: 'text-blue-500 dark:text-blue-400', delay: '1.5s' },
];

function Home() {
  const [cvNotice, setCvNotice] = useState(false);
  const { t } = useLanguage();

  const handleCvClick = (e) => {
    if (!profile.cvAvailable || !profile.cvUrl) {
      e.preventDefault();
      setCvNotice(true);
    }
  };

  return (
    <section className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl items-center px-4 py-16 sm:px-6 lg:px-8">
      {/* Subtle Futuristic Grid Behind Hero */}
      <div
        aria-hidden="true"
        className="bg-tech-grid pointer-events-none absolute inset-x-0 top-8 -z-10 h-[85%] rounded-3xl opacity-50 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />

      <div className="grid w-full grid-cols-1 items-center gap-14 md:grid-cols-12">
        {/* Left: Introduction */}
        <div className="animate-fade-up text-center md:col-span-7 md:text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-white/70 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-blue-700 backdrop-blur-md dark:border-cyan-500/30 dark:bg-slate-900/60 dark:text-cyan-300">
            <span className="h-2 w-2 rounded-full bg-cyan-500 shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
            {t.hero.badge}
          </div>

          <p className="mt-5 text-sm font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
            {t.hero.greeting}
          </p>

          <h1
            aria-label={`${profile.name}.`}
            className="mt-2 text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl"
          >
            <span
              aria-hidden="true"
              className="hero-name-glow inline-block cursor-default"
            >
              {profile.name.split('').map((char, index) => (
                <span
                  key={`${char}-${index}`}
                  style={{ animationDelay: `${index * 65}ms` }}
                  className="hero-name-letter hero-name-gradient"
                >
                  {char === ' ' ? '\u00A0' : char}
                </span>
              ))}
              <span
                style={{ animationDelay: `${profile.name.length * 65}ms` }}
                className="hero-name-letter text-cyan-500 dark:text-cyan-300"
              >
                .
              </span>
            </span>
          </h1>

          <h2 className="mt-3 min-h-[2rem] text-lg font-bold tracking-wide sm:min-h-[2.25rem] sm:text-2xl">
            <RoleTypewriter />
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg md:mx-0">
            {t.hero.tagline}
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row md:justify-start">
            <Link
              to="/projects"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-cyan-500/30 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 dark:from-blue-500 dark:to-cyan-500 dark:focus:ring-offset-slate-950"
            >
              {t.hero.viewProjects}
              <HiArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={profile.cvAvailable ? profile.cvUrl : '#cv-unavailable'}
              onClick={handleCvClick}
              download={profile.cvAvailable ? true : undefined}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300/80 bg-white/75 px-6 py-3 text-sm font-semibold text-slate-800 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-500 hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:border-cyan-400/25 dark:bg-slate-900/60 dark:text-slate-100 dark:hover:border-cyan-400/60 dark:hover:text-cyan-300 dark:focus:ring-offset-slate-950"
            >
              <HiDownload className="h-4 w-4" />
              {t.hero.downloadCv}
            </a>
          </div>

          {cvNotice && (
            <p
              role="status"
              className="mt-3 text-xs text-amber-700 dark:text-amber-400"
            >
              {t.hero.cvUnavailable}
            </p>
          )}

          {/* Social Links */}
          <div className="mt-8 flex justify-center md:justify-start">
            <SocialLinks links={profile.socialLinks} />
          </div>
        </div>

        {/* Right: Futuristic Profile Showcase */}
        <div className="flex justify-center md:col-span-5">
          <div className="relative flex h-72 w-72 items-center justify-center sm:h-80 sm:w-80 lg:h-96 lg:w-96">
            {/* Ambient Holographic Glow */}
            <div
              aria-hidden="true"
              className="absolute inset-4 rounded-full bg-gradient-to-tr from-blue-500/25 via-cyan-400/20 to-purple-500/25 blur-2xl dark:from-blue-500/30 dark:via-cyan-400/25 dark:to-purple-500/30"
            />

            {/* Outer Glowing Ring */}
            <div
              aria-hidden="true"
              className="animate-orbit absolute inset-0 rounded-full border border-dashed border-cyan-500/35 dark:border-cyan-400/30"
            />

            {/* Inner Reverse Orbiting Ring */}
            <div
              aria-hidden="true"
              className="animate-orbit-reverse absolute inset-4 rounded-full border border-blue-500/25 dark:border-purple-400/25"
            />

            {/* Subtle Floating Accent Particles */}
            <span
              aria-hidden="true"
              className="animate-float-slow absolute right-10 top-6 h-2 w-2 rounded-full bg-cyan-400/70 shadow-[0_0_8px_rgba(34,211,238,0.8)]"
            />
            <span
              aria-hidden="true"
              style={{ animationDelay: '1.4s' }}
              className="animate-float-reverse absolute bottom-8 left-8 h-1.5 w-1.5 rounded-full bg-purple-400/75 shadow-[0_0_8px_rgba(192,132,252,0.8)]"
            />

            {/* Floating Tech Icons around Profile */}
            {heroOrbitIcons.map(({ Icon, label, pos, color, delay }) => (
              <div
                key={label}
                title={label}
                style={{ animationDelay: delay }}
                className={`animate-float-slow absolute ${pos} z-20 flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-white/85 shadow-md backdrop-blur-md dark:border-cyan-400/25 dark:bg-slate-900/85`}
              >
                <Icon className={`h-5 w-5 ${color}`} aria-label={label} />
              </div>
            ))}

            {/* Profile Image Focal Point with Rotating Conic-Gradient Neon Border */}
            <div className="profile-neon-wrapper relative z-10 h-56 w-56 rounded-full p-[3px] sm:h-64 sm:w-64 lg:h-72 lg:w-72">
              {/* Rotating Gradient Border Layer */}
              <div
                aria-hidden="true"
                className="profile-neon-ring absolute inset-0 rounded-full"
              />
              {/* Thin Inner Frame + Centered Static Image */}
              <div className="relative h-full w-full overflow-hidden rounded-full border border-white/80 bg-white p-1 dark:border-slate-900 dark:bg-slate-950">
                <img
                  src={profile.image}
                  alt={`${profile.name} profile`}
                  className="h-full w-full rounded-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
