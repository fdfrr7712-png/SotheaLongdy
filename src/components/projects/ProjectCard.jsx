import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaGithub, FaExternalLinkAlt, FaCode, FaArrowRight } from 'react-icons/fa';
import { useLanguage } from '../../context/LanguageContext';

function ProjectCard({ project }) {
  const [imageError, setImageError] = useState(false);
  const { t } = useLanguage();
  const showImage = Boolean(project.image) && !imageError;

  const localized = t.projects.items[project.id] || {};
  const title = localized.title || project.title;
  const description = localized.description || project.description;
  const categoryLabel = t.projects.categories[project.category] || project.category;

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-200 hover:-translate-y-1 hover:border-blue-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700">
      {/* Thumbnail */}
      <Link
        to={`/projects/${project.slug}`}
        className="relative flex h-44 items-center justify-center bg-slate-100 dark:bg-slate-800/70"
        aria-label={`${t.projects.details}: ${title}`}
      >
        {showImage ? (
          <img
            src={project.image}
            alt={title}
            onError={() => setImageError(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex flex-col items-center gap-2 text-slate-400 dark:text-slate-500">
            <FaCode className="h-8 w-8" aria-hidden="true" />
            <span className="text-xs font-medium uppercase tracking-wider">
              {t.projects.previewSoon}
            </span>
          </div>
        )}
        <span className="absolute right-3 top-3 rounded-md bg-white/90 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-900/90 dark:text-slate-300">
          {categoryLabel}
        </span>
      </Link>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-6">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
          <Link
            to={`/projects/${project.slug}`}
            className="transition-colors hover:text-blue-600 dark:hover:text-blue-400"
          >
            {title}
          </Link>
        </h2>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {description}
        </p>

        {/* Tech Stack Badges */}
        <div className="mt-4 flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
          <div className="flex items-center gap-4">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
              >
                <FaExternalLinkAlt className="h-3.5 w-3.5" aria-hidden="true" />
                {t.projects.liveDemo}
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 transition-colors hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
              >
                <FaGithub className="h-4 w-4" aria-hidden="true" />
                {t.projects.github}
              </a>
            )}
          </div>

          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 transition-colors hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
          >
            {t.projects.details}
            <FaArrowRight className="h-3 w-3" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
