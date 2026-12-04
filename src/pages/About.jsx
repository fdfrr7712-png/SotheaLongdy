import React from 'react';
import { Link } from 'react-router-dom';
import { HiAcademicCap, HiFlag, HiArrowRight } from 'react-icons/hi';
import { profile } from '../data/profile';
import { useInViewOnce } from '../hooks/useInViewOnce';
import { useLanguage } from '../context/LanguageContext';
import ComputerSkills from '../components/about/ComputerSkills';
import LanguageSkills from '../components/about/LanguageSkills';
import SoftSkills from '../components/about/SoftSkills';
import EducationTimeline from '../components/about/EducationTimeline';

const HIGHLIGHT_TERMS = [
  'SOTHEA LONGDY',
  'Information Technology',
  'Year 3',
  'USEA',
  'Computer Teacher',
  'UI/UX design',
  'UI/UX',
  'web applications',
  'ព័ត៌មានវិទ្យា',
  'ឆ្នាំទី ៣',
  'គ្រូបង្រៀនកុំព្យូទ័រ',
];

function highlightParagraph(text) {
  const pattern = new RegExp(`(${HIGHLIGHT_TERMS.join('|')})`, 'gi');
  return text.split(pattern).map((part, index) => {
    const isMatch = HIGHLIGHT_TERMS.some(
      (term) => term.toLowerCase() === part.toLowerCase()
    );
    if (!isMatch) return part;
    return (
      <span
        key={index}
        className="bg-gradient-to-r from-blue-600 via-cyan-600 to-purple-600 bg-clip-text font-semibold text-transparent dark:from-cyan-300 dark:via-blue-400 dark:to-purple-400"
      >
        {part}
      </span>
    );
  });
}

function About() {
  const [sectionRef, isVisible] = useInViewOnce(0.08);
  const [skillsRef, skillsVisible] = useInViewOnce(0.15);
  const { t } = useLanguage();

  return (
    <section
      ref={sectionRef}
      className="relative mx-auto max-w-6xl overflow-hidden px-4 py-16 sm:px-6 lg:px-8"
    >
      {/* Subtle Futuristic Background Elements */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 -z-10 transition-opacity duration-1000 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="bg-tech-grid absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]" />
        <div className="animate-float-slow absolute -left-20 top-12 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl dark:bg-blue-600/15" />
        <div className="animate-float-reverse absolute -right-20 bottom-12 h-72 w-72 rounded-full bg-purple-500/10 blur-3xl dark:bg-purple-600/15" />

        {/* Subtle Circuit Lines & Glowing Dots */}
        <div className="absolute left-6 top-28 hidden h-24 w-px bg-gradient-to-b from-transparent via-cyan-400/40 to-transparent lg:block" />
        <div className="absolute right-8 top-1/3 hidden h-28 w-px bg-gradient-to-b from-transparent via-purple-400/40 to-transparent lg:block" />
        <span className="absolute left-12 top-24 hidden h-2 w-2 rounded-full bg-cyan-400/60 shadow-[0_0_8px_rgba(34,211,238,0.7)] md:block" />
        <span className="absolute bottom-20 right-14 hidden h-2 w-2 rounded-full bg-purple-400/60 shadow-[0_0_8px_rgba(192,132,252,0.7)] md:block" />

        {/* Sparse Floating Programming Symbols */}
        <span className="animate-float-slow absolute left-[3%] top-[18%] hidden select-none font-mono text-xs font-semibold text-cyan-600/35 dark:text-cyan-300/30 lg:block">
          {'{ }'}
        </span>
        <span className="animate-float-reverse absolute right-[4%] top-[24%] hidden select-none font-mono text-xs font-semibold text-purple-600/35 dark:text-purple-300/30 lg:block">
          {'</>'}
        </span>
        <span className="animate-float-slow absolute bottom-[12%] left-[6%] hidden select-none font-mono text-xs font-semibold text-blue-600/35 dark:text-blue-300/30 lg:block">
          {'( )'}
        </span>
      </div>

      {/* Heading */}
      <header
        className={`mb-14 text-center transition-all duration-700 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
        }`}
      >
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
          {t.about.title}{' '}
          <span className="animate-gradient-text bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 bg-clip-text text-transparent dark:from-cyan-300 dark:via-blue-400 dark:to-purple-400">
            {t.about.highlight}
          </span>
        </h1>
        <div className="about-underline-glow mx-auto mt-4 h-1 w-20 rounded-full" />
        <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600 dark:text-slate-400">
          {t.about.subtitle}
        </p>
      </header>

      {/* 1. Profile Image & Personal Introduction */}
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
        <div
          className={`flex justify-center transition-all duration-700 delay-100 lg:col-span-5 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
          }`}
        >
          <div className="relative flex h-72 w-72 items-center justify-center sm:h-80 sm:w-80">
            <div
              aria-hidden="true"
              className="animate-orbit absolute inset-0 rounded-full border border-dashed border-cyan-500/35 dark:border-cyan-400/30"
            />
            <div className="profile-neon-wrapper relative z-10 h-60 w-60 rounded-full p-[3px] sm:h-[17rem] sm:w-[17rem]">
              <div
                aria-hidden="true"
                className="profile-neon-ring absolute inset-0 rounded-full"
              />
              <div className="relative h-full w-full overflow-hidden rounded-full border border-white/80 bg-white p-1 dark:border-slate-900 dark:bg-slate-950">
                <img
                  src={profile.image}
                  alt={`About ${profile.name}`}
                  className="h-full w-full rounded-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        <div
          className={`transition-all duration-700 delay-200 lg:col-span-7 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
          }`}
        >
          <div className="about-card-border rounded-2xl p-[1.5px] shadow-[0_8px_32px_rgba(59,130,246,0.12),0_4px_20px_rgba(168,85,247,0.1)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_36px_rgba(34,211,238,0.2),0_6px_24px_rgba(168,85,247,0.18)]">
            <div className="space-y-6 rounded-[15px] bg-white/85 p-6 backdrop-blur-xl dark:bg-slate-950/85 sm:p-8">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                  {t.about.heading}
                </h2>
                <div className="mt-4 space-y-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  {t.about.paragraphs.map((text, idx) => (
                    <p
                      key={idx}
                      style={{ transitionDelay: `${250 + idx * 100}ms` }}
                      className={`transition-all duration-700 ${
                        isVisible
                          ? 'translate-y-0 opacity-100'
                          : 'translate-y-3 opacity-0'
                      }`}
                    >
                      {highlightParagraph(text)}
                    </p>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-5 backdrop-blur-sm transition-colors hover:border-cyan-400/50 dark:border-cyan-400/20 dark:bg-slate-900/60">
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                    <HiAcademicCap className="h-5 w-5 text-blue-600 dark:text-cyan-400" />
                    {t.about.educationLabel}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {t.about.educationSummary}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-5 backdrop-blur-sm transition-colors hover:border-purple-400/50 dark:border-purple-400/20 dark:bg-slate-900/60">
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                    <HiFlag className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                    {t.about.careerGoalsLabel}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {t.about.careerGoals}
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-cyan-500/30 dark:from-blue-500 dark:to-cyan-500"
                >
                  {t.about.letsWorkTogether}
                  <HiArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Highlights */}
      <div
        className={`mt-12 grid grid-cols-2 gap-4 transition-all duration-700 delay-300 md:grid-cols-4 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
        }`}
      >
        {t.about.highlights.map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-slate-200/80 bg-white/75 p-5 text-center backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/50 dark:border-cyan-400/20 dark:bg-slate-900/65"
          >
            <div className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-lg font-bold text-transparent dark:from-cyan-300 dark:to-purple-400">
              {item.value}
            </div>
            <div className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {item.label}
            </div>
          </div>
        ))}
      </div>

      {/* 2. Computer Skills & Language Skills */}
      <div
        ref={skillsRef}
        className={`mt-20 grid grid-cols-1 gap-10 transition-all duration-700 lg:grid-cols-12 ${
          skillsVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
        }`}
      >
        <ComputerSkills
          skills={profile.about.computerSkills}
          isVisible={skillsVisible}
        />
        <LanguageSkills
          languages={t.about.languages}
          isVisible={skillsVisible}
        />
      </div>

      {/* 3. Soft Skills */}
      <SoftSkills skills={t.about.softSkills} />

      {/* 4. Education Timeline, Training & Experience */}
      <EducationTimeline
        education={t.about.education}
        training={t.about.training}
        experience={t.about.experience}
      />
    </section>
  );
}

export default About;
