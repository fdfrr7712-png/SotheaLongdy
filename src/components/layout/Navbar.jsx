import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  LuSun,
  LuMoon,
  LuArrowUpRight,
  LuMenu,
  LuX,
  LuChevronDown,
  LuCheck,
} from 'react-icons/lu';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import { profile } from '../../data/profile';

function CambodiaFlag({ className = 'h-3.5 w-5 rounded-[2px] shrink-0' }) {
  return (
    <svg
      viewBox="0 0 30 20"
      className={className}
      aria-hidden="true"
    >
      <rect width="30" height="20" fill="#032EA1" />
      <rect y="5" width="30" height="10" fill="#E00025" />
      <path
        d="M11 13.5h8v-1.2h-.9V9.8h-.8V8.5l-.8-.8-.8.8v1.3h-.5V7.7L15 6.8l-.2.9v2.1h-.5V8.5l-.8-.8-.8.8v1.3h-.8v2.5H11v1.2z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function UkFlag({ className = 'h-3.5 w-5 rounded-[2px] shrink-0' }) {
  return (
    <svg
      viewBox="0 0 30 20"
      className={className}
      aria-hidden="true"
    >
      <clipPath id="uk-clip">
        <rect width="30" height="20" />
      </clipPath>
      <g clipPath="url(#uk-clip)">
        <rect width="30" height="20" fill="#012169" />
        <path d="M0 0L30 20M30 0L0 20" stroke="#FFFFFF" strokeWidth="4" />
        <path d="M0 0L30 20M30 0L0 20" stroke="#C8102E" strokeWidth="2.2" />
        <path d="M15 0V20M0 10H30" stroke="#FFFFFF" strokeWidth="6" />
        <path d="M15 0V20M0 10H30" stroke="#C8102E" strokeWidth="3.6" />
      </g>
    </svg>
  );
}

const LANGUAGE_OPTIONS = [
  { code: 'km', short: 'KH', Flag: CambodiaFlag, name: 'ខ្មែរ (Khmer)', country: 'Cambodia' },
  { code: 'en', short: 'EN', Flag: UkFlag, name: 'English', country: 'United Kingdom' },
];

function LanguageSelector({ language, setLanguage, ariaLabel }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const containerRef = useRef(null);

  const current =
    LANGUAGE_OPTIONS.find((opt) => opt.code === language) || LANGUAGE_OPTIONS[1];
  const CurrentFlag = current.Flag;

  useEffect(() => {
    if (!dropdownOpen) return undefined;

    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [dropdownOpen]);

  const handleSelect = (code) => {
    setLanguage(code);
    setDropdownOpen(false);
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setDropdownOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={dropdownOpen}
        aria-label={ariaLabel}
        className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/75 px-3 py-1.5 text-xs font-semibold text-slate-700 backdrop-blur-md transition-all duration-200 hover:border-cyan-400/60 hover:text-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 motion-reduce:transition-none dark:border-white/10 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300"
      >
        <CurrentFlag className="h-3.5 w-5 shrink-0 rounded-[2px] ring-1 ring-black/10 dark:ring-white/15" />
        <span>{current.short}</span>
        <LuChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-200 motion-reduce:transition-none ${
            dropdownOpen ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {/* Floating Glassmorphism Dropdown */}
      <div
        role="listbox"
        aria-label={ariaLabel}
        className={`absolute right-0 mt-2 w-52 origin-top-right rounded-2xl border border-slate-200/80 bg-white/90 p-1.5 shadow-xl backdrop-blur-xl transition-all duration-200 motion-reduce:transition-none dark:border-cyan-400/20 dark:bg-slate-900/95 dark:shadow-[0_12px_32px_rgba(0,0,0,0.55)] ${
          dropdownOpen
            ? 'pointer-events-auto scale-100 opacity-100 translate-y-0'
            : 'pointer-events-none scale-95 opacity-0 -translate-y-1'
        }`}
      >
        {LANGUAGE_OPTIONS.map((opt) => {
          const isSelected = language === opt.code;
          const OptionFlag = opt.Flag;
          return (
            <button
              key={opt.code}
              type="button"
              role="option"
              aria-selected={isSelected}
              onClick={() => handleSelect(opt.code)}
              className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                isSelected
                  ? 'bg-gradient-to-r from-blue-600/10 via-cyan-500/15 to-purple-500/10 font-semibold text-blue-600 dark:from-cyan-500/20 dark:to-purple-500/20 dark:text-cyan-300'
                  : 'text-slate-700 hover:bg-slate-100/80 dark:text-slate-200 dark:hover:bg-white/5'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <OptionFlag className="h-4 w-6 shrink-0 rounded-[2px] ring-1 ring-black/10 dark:ring-white/15" />
                <span className="flex flex-col">
                  <span className="leading-tight">{opt.name}</span>
                  <span className="text-[11px] font-normal text-slate-500 dark:text-slate-400">
                    {opt.country}
                  </span>
                </span>
              </span>
              {isSelected && (
                <LuCheck
                  className="h-4 w-4 shrink-0 text-blue-600 dark:text-cyan-300"
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();

  const navLinks = [
    { name: t.nav.home, to: '/' },
    { name: t.nav.about, to: '/about' },
    { name: t.nav.projects, to: '/projects' },
    { name: t.nav.skills, to: '/skills' },
    { name: t.nav.experience, to: '/experience' },
    { name: t.nav.contact, to: '/contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const desktopLinkClass = ({ isActive }) =>
    `relative whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
      isActive
        ? 'bg-gradient-to-r from-blue-600/10 via-cyan-500/15 to-purple-500/10 text-blue-600 shadow-sm dark:from-cyan-500/20 dark:via-blue-500/15 dark:to-purple-500/20 dark:text-cyan-300'
        : 'text-slate-600 hover:bg-slate-200/50 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white'
    }`;

  const mobileLinkClass = ({ isActive }) =>
    `flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
      isActive
        ? 'bg-gradient-to-r from-blue-600/10 via-cyan-500/15 to-purple-500/10 text-blue-600 dark:from-cyan-500/20 dark:to-purple-500/20 dark:text-cyan-300'
        : 'text-slate-700 hover:bg-slate-100/80 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white'
    }`;

  const showGlass = isScrolled || isOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 motion-reduce:transition-none ${
        showGlass
          ? 'border-b border-slate-200/70 bg-white/80 shadow-sm backdrop-blur-xl dark:border-cyan-400/15 dark:bg-[#040712]/80 dark:shadow-[0_4px_24px_rgba(0,0,0,0.45)]'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8"
      >
        <div className="flex h-16 items-center justify-between gap-3">
          {/* Left: Brand Logo */}
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className="group inline-flex shrink-0 items-center gap-2.5 rounded-lg py-1 text-base font-extrabold tracking-tight text-slate-900 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:text-white sm:text-lg"
          >
            <span className="relative flex h-2.5 w-2.5 items-center justify-center">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-500 shadow-[0_0_8px_rgba(34,211,238,0.9)]" />
            </span>
            <span className="bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent transition-all group-hover:from-blue-600 group-hover:to-cyan-600 dark:from-white dark:to-slate-300 dark:group-hover:from-cyan-300 dark:group-hover:to-blue-400">
              {profile.name}
            </span>
          </Link>

          {/* Center: Desktop Navigation Links */}
          <div className="hidden items-center gap-0.5 rounded-full border border-slate-200/80 bg-white/70 p-1 backdrop-blur-md dark:border-white/10 dark:bg-slate-900/60 lg:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={desktopLinkClass}
              >
                {({ isActive }) => (
                  <>
                    <span>{link.name}</span>
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500 transition-all duration-300 motion-reduce:transition-none ${
                        isActive ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* Right: Language Switcher, Theme Toggle & Let's Talk CTA */}
          <div className="hidden items-center gap-2.5 lg:flex">
            <LanguageSelector
              language={language}
              setLanguage={setLanguage}
              ariaLabel={t.nav.switchLanguage}
            />

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === 'dark' ? t.nav.switchToLight : t.nav.switchToDark
              }
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/80 bg-white/70 text-slate-700 backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-cyan-400/60 hover:text-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 motion-reduce:transition-none dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-200 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300"
            >
              {theme === 'dark' ? (
                <LuSun className="h-4 w-4 text-amber-400 transition-transform duration-300" />
              ) : (
                <LuMoon className="h-4 w-4 transition-transform duration-300" />
              )}
            </button>

            <Link
              to="/contact"
              className="group inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-r from-blue-600 to-cyan-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-cyan-500/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 motion-reduce:transition-none dark:from-blue-500 dark:to-cyan-500"
            >
              <span>{t.nav.letsTalk}</span>
              <LuArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* Mobile & Tablet Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <LanguageSelector
              language={language}
              setLanguage={setLanguage}
              ariaLabel={t.nav.switchLanguage}
            />

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === 'dark' ? t.nav.switchToLight : t.nav.switchToDark
              }
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/80 bg-white/75 text-slate-700 backdrop-blur-md transition-colors hover:border-cyan-400/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:border-white/10 dark:bg-slate-900/70 dark:text-slate-200"
            >
              {theme === 'dark' ? (
                <LuSun className="h-4 w-4 text-amber-400" />
              ) : (
                <LuMoon className="h-4 w-4" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-controls="mobile-menu"
              aria-expanded={isOpen}
              aria-label={isOpen ? t.nav.closeMenu : t.nav.openMenu}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/80 bg-white/75 text-slate-700 backdrop-blur-md transition-colors hover:border-cyan-400/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:border-white/10 dark:bg-slate-900/70 dark:text-slate-200"
            >
              {isOpen ? (
                <LuX className="h-5 w-5 transition-transform duration-200" />
              ) : (
                <LuMenu className="h-5 w-5 transition-transform duration-200" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu (Smooth Slide-Down) */}
        <div
          id="mobile-menu"
          aria-hidden={!isOpen}
          className={`overflow-hidden transition-all duration-300 ease-out motion-reduce:transition-none lg:hidden ${
            isOpen
              ? 'max-h-[30rem] pb-4 pt-2 opacity-100'
              : 'pointer-events-none max-h-0 opacity-0'
          }`}
        >
          <div className="space-y-1 rounded-2xl border border-slate-200/80 bg-white/90 p-3 shadow-lg backdrop-blur-xl dark:border-cyan-400/15 dark:bg-slate-900/90">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                tabIndex={isOpen ? 0 : -1}
                onClick={() => setIsOpen(false)}
                className={mobileLinkClass}
              >
                {({ isActive }) => (
                  <>
                    <span>{link.name}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-cyan-500 shadow-[0_0_8px_rgba(34,211,238,0.85)]"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}

            <div className="pt-2">
              <Link
                to="/contact"
                tabIndex={isOpen ? 0 : -1}
                onClick={() => setIsOpen(false)}
                className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition-all hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:from-blue-500 dark:to-cyan-500"
              >
                <span>{t.nav.letsTalk}</span>
                <LuArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
