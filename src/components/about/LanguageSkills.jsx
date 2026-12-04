import React from 'react';
import { HiTranslate } from 'react-icons/hi';
import SectionSubheading from './SectionSubheading';
import { useLanguage } from '../../context/LanguageContext';

function LanguageSkills({ languages, isVisible }) {
  const { t } = useLanguage();

  return (
    <div className="lg:col-span-5">
      <SectionSubheading
        title={t.about.languageSkillsTitle}
        highlight={t.about.languageSkillsHighlight}
      />
      <div className="space-y-4">
        {languages.map((lang) => (
          <div
            key={lang.name}
            className="rounded-2xl border border-slate-200/80 bg-white/80 p-6 backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/50 dark:border-cyan-400/20 dark:bg-slate-900/70"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-cyan-950/60 dark:text-cyan-300">
                  <HiTranslate className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {lang.name}
                </h3>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  lang.tier === 'excellent'
                    ? 'bg-cyan-50 text-cyan-700 dark:bg-cyan-950/70 dark:text-cyan-300'
                    : 'bg-purple-50 text-purple-700 dark:bg-purple-950/70 dark:text-purple-300'
                }`}
              >
                {lang.level}
              </span>
            </div>
            <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800">
              <div
                style={{
                  width: isVisible
                    ? lang.tier === 'excellent'
                      ? '92%'
                      : '40%'
                    : '0%',
                }}
                className="h-full rounded-full bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 shadow-[0_0_10px_rgba(56,189,248,0.4)] transition-all duration-1000 ease-out"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default LanguageSkills;
