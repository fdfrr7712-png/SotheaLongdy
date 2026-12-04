import React, { useState } from 'react';
import { projects, projectCategories } from '../data/projects';
import SectionHeader from '../components/common/SectionHeader';
import ProjectCard from '../components/projects/ProjectCard';
import { useLanguage } from '../context/LanguageContext';

function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const { t } = useLanguage();

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  const selectedLabel =
    t.projects.categories[selectedCategory] || selectedCategory;

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeader
        title={t.projects.title}
        highlight={t.projects.highlight}
        subtitle={t.projects.subtitle}
      />

      {/* Category Filter */}
      <div
        role="group"
        aria-label="Filter projects by category"
        className="mb-10 flex flex-wrap justify-center gap-2"
      >
        {projectCategories.map((category) => {
          const isActive = selectedCategory === category;
          const label = t.projects.categories[category] || category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              aria-pressed={isActive}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-blue-600 text-white dark:bg-blue-500'
                  : 'border border-slate-200 bg-white text-slate-700 hover:border-blue-500 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-400 dark:hover:text-blue-400'
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* Projects Grid or Empty State */}
      {filteredProjects.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center dark:border-slate-700 dark:bg-slate-900">
          <p className="text-base font-medium text-slate-700 dark:text-slate-300">
            {t.projects.emptyPrefix} &ldquo;{selectedLabel}&rdquo; {t.projects.emptySuffix}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </section>
  );
}

export default Projects;
