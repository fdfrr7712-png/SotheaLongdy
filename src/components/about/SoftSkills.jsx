import React from 'react';
import {
  HiClock,
  HiChatAlt2,
  HiUserGroup,
  HiDesktopComputer,
  HiColorSwatch,
  HiShieldCheck,
  HiEmojiHappy,
  HiHeart,
  HiLightBulb,
} from 'react-icons/hi';
import SectionSubheading from './SectionSubheading';
import { useLanguage } from '../../context/LanguageContext';

const softSkillIcons = {
  time: HiClock,
  communication: HiChatAlt2,
  teamwork: HiUserGroup,
  computer: HiDesktopComputer,
  design: HiColorSwatch,
  honesty: HiShieldCheck,
  friendly: HiEmojiHappy,
  patience: HiClock,
  helping: HiHeart,
  learning: HiLightBulb,
};

function SoftSkills({ skills }) {
  const { t } = useLanguage();

  return (
    <div className="mt-20">
      <SectionSubheading
        title={t.about.softSkillsTitle}
        highlight={t.about.softSkillsHighlight}
      />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
        {skills.map((skill) => {
          const Icon = softSkillIcons[skill.iconKey] || HiLightBulb;
          return (
            <div
              key={skill.name}
              className="group flex flex-col items-center rounded-2xl border border-slate-200/80 bg-white/75 p-5 text-center backdrop-blur-md transition-all duration-200 hover:-translate-y-1 hover:border-cyan-400/50 hover:shadow-[0_8px_24px_rgba(56,189,248,0.12)] dark:border-cyan-400/20 dark:bg-slate-900/65"
            >
              <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-cyan-50 group-hover:text-cyan-600 dark:bg-slate-800 dark:text-cyan-300 dark:group-hover:bg-cyan-950/70">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                {skill.name}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default SoftSkills;
