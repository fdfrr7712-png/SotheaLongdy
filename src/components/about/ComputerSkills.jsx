import React from 'react';
import SectionSubheading from './SectionSubheading';
import { useLanguage } from '../../context/LanguageContext';

function ComputerSkills({ skills, isVisible }) {
  const { t } = useLanguage();

  return (
    <div className="lg:col-span-7">
      <SectionSubheading
        title={t.about.computerSkillsTitle}
        highlight={t.about.computerSkillsHighlight}
      />
      <div className="space-y-4 rounded-2xl border border-slate-200/80 bg-white/80 p-6 backdrop-blur-xl dark:border-cyan-400/20 dark:bg-slate-900/70">
        {skills.map((skill, idx) => (
          <div key={skill.name}>
            <div className="mb-1.5 flex items-center justify-between text-sm">
              <span className="font-semibold text-slate-800 dark:text-slate-100">
                {skill.name}
              </span>
              <span className="rounded-md bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700 dark:bg-cyan-950/60 dark:text-cyan-300">
                {t.about.mediumLevel}
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800">
              <div
                style={{
                  width: isVisible ? '55%' : '0%',
                  transitionDelay: `${idx * 100}ms`,
                }}
                className="h-full rounded-full bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 shadow-[0_0_12px_rgba(56,189,248,0.45)] transition-all duration-1000 ease-out"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ComputerSkills;
