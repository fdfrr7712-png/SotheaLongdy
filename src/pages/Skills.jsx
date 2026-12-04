import React from 'react';
import {
  FaReact,
  FaJsSquare,
  FaHtml5,
  FaNodeJs,
  FaGitAlt,
  FaDatabase,
  FaFigma,
  FaServer,
  FaCode,
} from 'react-icons/fa';
import { SiTailwindcss, SiExpress, SiMongodb, SiPostman } from 'react-icons/si';
import { skillCategories } from '../data/skills';
import SectionHeader from '../components/common/SectionHeader';
import { useLanguage } from '../context/LanguageContext';

const iconMap = {
  react: FaReact,
  javascript: FaJsSquare,
  tailwind: SiTailwindcss,
  html: FaHtml5,
  node: FaNodeJs,
  express: SiExpress,
  api: FaServer,
  mongodb: SiMongodb,
  database: FaDatabase,
  git: FaGitAlt,
  vscode: FaCode,
  figma: FaFigma,
  postman: SiPostman,
};

function Skills() {
  const { t } = useLanguage();

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeader
        title={t.skills.title}
        highlight={t.skills.highlight}
        subtitle={t.skills.subtitle}
      />

      <div className="space-y-12">
        {skillCategories.map((category) => {
          const localizedCat = t.skills.categories[category.id];
          return (
            <div key={category.id}>
              <div className="mb-6">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  {localizedCat ? localizedCat.title : category.title}
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  {localizedCat ? localizedCat.description : category.description}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {category.skills.map((skill) => {
                  const Icon = iconMap[skill.iconKey] || FaCode;
                  return (
                    <div
                      key={skill.name}
                      className="rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-blue-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                            {skill.name}
                          </h3>
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            {skill.note}
                          </p>
                        </div>
                      </div>

                      <div className="mt-4">
                        <div className="mb-1.5 flex justify-between text-xs">
                          <span className="text-slate-500 dark:text-slate-400">
                            {t.skills.proficiency}
                          </span>
                          <span className="font-semibold text-blue-600 dark:text-blue-400">
                            {skill.level}%
                          </span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                          <div
                            className="h-full rounded-full bg-blue-600 transition-all duration-500 dark:bg-blue-500"
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Skills;
