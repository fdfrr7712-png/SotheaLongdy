import React from 'react';
import {
  HiBriefcase,
  HiBookOpen,
  HiOfficeBuilding,
  HiCalendar,
} from 'react-icons/hi';
import SectionSubheading from './SectionSubheading';
import { useInViewOnce } from '../../hooks/useInViewOnce';
import { useLanguage } from '../../context/LanguageContext';

function EducationTimeline({ education, training, experience }) {
  const [timelineRef, timelineVisible] = useInViewOnce(0.15);
  const { t } = useLanguage();

  return (
    <div
      ref={timelineRef}
      className={`mt-20 grid grid-cols-1 gap-12 transition-all duration-700 lg:grid-cols-12 ${
        timelineVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      }`}
    >
      {/* Education Vertical Timeline */}
      <div className="lg:col-span-6">
        <SectionSubheading
          title={t.about.educationTitle}
          highlight={t.about.educationHighlight}
        />
        <div className="relative space-y-6 border-l-2 border-cyan-500/30 pl-6 dark:border-cyan-400/30">
          {education.map((edu) => (
            <article
              key={edu.id}
              className="relative rounded-2xl border border-slate-200/80 bg-white/80 p-6 backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/50 dark:border-cyan-400/20 dark:bg-slate-900/70"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[31px] top-7 h-3 w-3 rounded-full border-2 border-white bg-cyan-500 shadow-[0_0_10px_rgba(34,211,238,0.8)] dark:border-slate-950"
              />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-cyan-300">
                  {edu.period}
                </span>
                {edu.yearBadge && (
                  <span className="rounded-full bg-purple-50 px-2.5 py-0.5 text-xs font-semibold text-purple-700 dark:bg-purple-950/70 dark:text-purple-300">
                    {edu.yearBadge}
                  </span>
                )}
              </div>
              <h3 className="mt-2 text-lg font-bold text-slate-900 dark:text-white">
                {edu.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-300">
                {edu.institution}
              </p>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                {edu.description}
              </p>
            </article>
          ))}
        </div>
      </div>

      {/* Training Courses & Experience */}
      <div className="space-y-10 lg:col-span-6">
        {/* Training Courses & Workshops */}
        <div>
          <SectionSubheading
            title={t.about.trainingTitle}
            highlight={t.about.trainingHighlight}
          />
          <div className="space-y-4">
            {training.map((course) => (
              <div
                key={course.id}
                className="flex items-start gap-4 rounded-2xl border border-slate-200/80 bg-white/80 p-5 backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:border-purple-400/50 dark:border-purple-400/20 dark:bg-slate-900/70"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-600 dark:bg-purple-950/60 dark:text-purple-300">
                  <HiBookOpen className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-purple-600 dark:text-purple-300">
                    {course.year}
                  </span>
                  <h3 className="mt-0.5 text-base font-bold text-slate-900 dark:text-white">
                    {course.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {course.institution}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Experience */}
        <div>
          <SectionSubheading
            title={t.about.experienceTitle}
            highlight={t.about.experienceHighlight}
          />
          <div className="space-y-4">
            {experience.map((exp) => (
              <div
                key={exp.id}
                className="flex items-start gap-4 rounded-2xl border border-slate-200/80 bg-white/80 p-6 backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/50 dark:border-cyan-400/20 dark:bg-slate-900/70"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-cyan-950/60 dark:text-cyan-300">
                  <HiBriefcase className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-cyan-300">
                    {t.about.positionLabel}
                  </p>
                  <h3 className="mt-0.5 text-lg font-bold text-slate-900 dark:text-white">
                    {exp.position}
                  </h3>
                  {exp.organization && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-slate-700 dark:text-slate-300">
                      <HiOfficeBuilding className="h-4 w-4 shrink-0 text-purple-600 dark:text-purple-400" aria-hidden="true" />
                      {exp.organization}
                    </p>
                  )}
                  {exp.period && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-cyan-300">
                      <HiCalendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {exp.period}
                    </p>
                  )}
                  {exp.description && (
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                      {exp.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default EducationTimeline;
