import React from 'react';
import {
  HiBriefcase,
  HiAcademicCap,
  HiSparkles,
  HiOfficeBuilding,
  HiCalendar,
} from 'react-icons/hi';
import { experienceSections } from '../data/experience';
import SectionHeader from '../components/common/SectionHeader';
import { useInViewOnce } from '../hooks/useInViewOnce';
import { useLanguage } from '../context/LanguageContext';

const sectionIcons = {
  work: HiBriefcase,
  education: HiAcademicCap,
  journey: HiSparkles,
};

function Experience() {
  const [sectionRef, isVisible] = useInViewOnce(0.1);
  const { t } = useLanguage();

  return (
    <section
      ref={sectionRef}
      className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8"
    >
      <SectionHeader
        title={t.experience.title}
        highlight={t.experience.highlight}
        subtitle={t.experience.subtitle}
      />

      <div className="space-y-14">
        {experienceSections.map((section, sectionIdx) => {
          const Icon = sectionIcons[section.id] || HiSparkles;
          const localizedSec = t.experience.sections[section.id];
          const sectionTitle = localizedSec ? localizedSec.title : section.title;

          return (
            <div
              key={section.id}
              style={{ transitionDelay: `${sectionIdx * 100}ms` }}
              className={`transition-all duration-700 ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
              }`}
            >
              <div className="mb-6 flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-blue-200/80 bg-blue-50 text-blue-600 dark:border-cyan-400/25 dark:bg-cyan-950/60 dark:text-cyan-300">
                  <Icon className="h-5 w-5" />
                </span>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                  {sectionTitle}
                </h2>
              </div>

              <div className="relative space-y-6 border-l-2 border-cyan-500/30 pl-6 dark:border-cyan-400/30">
                {section.items.map((item) => {
                  const localizedItem =
                    (localizedSec && localizedSec.items[item.id]) || {};
                  const role = localizedItem.role ?? item.role;
                  const organization =
                    localizedItem.organization ?? item.organization;
                  const period = localizedItem.period ?? item.period;
                  const description =
                    localizedItem.description ?? item.description;
                  const highlights =
                    localizedItem.highlights ?? item.highlights;

                  return (
                    <div
                      key={item.id}
                      className="about-card-border relative rounded-2xl p-[1.5px] shadow-[0_6px_24px_rgba(59,130,246,0.1)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(34,211,238,0.18)]"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute -left-[32px] top-7 h-3 w-3 rounded-full border-2 border-white bg-cyan-500 shadow-[0_0_10px_rgba(34,211,238,0.8)] dark:border-slate-950"
                      />

                      <article className="rounded-[15px] bg-white/85 p-6 backdrop-blur-xl dark:bg-slate-950/85">
                        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                            {role}
                          </h3>
                          {period && (
                            <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-cyan-200/80 bg-cyan-50/80 px-3 py-1 text-xs font-semibold text-blue-700 dark:border-cyan-400/25 dark:bg-cyan-950/60 dark:text-cyan-300">
                              <HiCalendar className="h-3.5 w-3.5" aria-hidden="true" />
                              {period}
                            </span>
                          )}
                        </div>

                        {organization && (
                          <p className="mt-2 flex items-center gap-1.5 text-sm font-medium text-blue-600 dark:text-purple-300">
                            <HiOfficeBuilding className="h-4 w-4 shrink-0" aria-hidden="true" />
                            {organization}
                          </p>
                        )}

                        {description && (
                          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                            {description}
                          </p>
                        )}

                        {highlights && highlights.length > 0 && (
                          <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm text-slate-600 dark:text-slate-400">
                            {highlights.map((point, idx) => (
                              <li key={idx}>{point}</li>
                            ))}
                          </ul>
                        )}
                      </article>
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

export default Experience;
