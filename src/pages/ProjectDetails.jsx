import React from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  FaArrowLeft,
  FaExternalLinkAlt,
  FaGithub,
  FaLayerGroup,
  FaServer,
  FaDatabase,
  FaCloudUploadAlt,
  FaImages,
} from 'react-icons/fa';
import { projects } from '../data/projects';
import { useLanguage } from '../context/LanguageContext';

function DetailCard({ title, icon: Icon, children }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-4 flex items-center gap-2.5">
        {Icon && (
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
            <Icon className="h-4 w-4" />
          </span>
        )}
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}

function ProjectDetails() {
  const { slug } = useParams();
  const { t } = useLanguage();
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return (
      <section className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
          {t.projects.notFoundLabel}
        </p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">
          {t.projects.notFoundTitle}
        </h1>
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
          {t.projects.notFoundDesc}
        </p>
        <Link
          to="/projects"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
        >
          <FaArrowLeft className="h-3.5 w-3.5" />
          {t.projects.backToProjects}
        </Link>
      </section>
    );
  }

  const details = project.details || {};
  const localized = t.projects.items[project.id] || {};
  const sec = t.projects.sections;

  const title = localized.title || project.title;
  const overview = localized.overview || details.overview || project.description;
  const problem = localized.problem || details.problem;
  const solution = localized.solution || details.solution;
  const frontendArchitecture =
    localized.frontendArchitecture || details.frontendArchitecture;
  const backendArchitecture =
    localized.backendArchitecture || details.backendArchitecture;
  const databaseIntegration =
    localized.databaseIntegration || details.databaseIntegration;
  const challengesAndLessons =
    localized.challengesAndLessons || details.challengesAndLessons;

  return (
    <article className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
      {/* Back Link */}
      <Link
        to="/projects"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition-colors hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
      >
        <FaArrowLeft className="h-3.5 w-3.5" />
        {t.projects.backToProjects}
      </Link>

      {/* Header */}
      <header className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-md bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
            {t.projects.categories[project.category] || project.category}
          </span>
        </div>

        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          {title}
        </h1>

        <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400">
          {overview}
        </p>

        {/* Action Buttons */}
        <div className="mt-6 flex flex-wrap gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
            >
              <FaExternalLinkAlt className="h-3.5 w-3.5" />
              {t.projects.liveDemo}
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-blue-600 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:border-blue-400 dark:hover:text-blue-400"
            >
              <FaGithub className="h-4 w-4" />
              {t.projects.viewSource}
            </a>
          )}
        </div>
      </header>

      {/* Main Content */}
      <div className="mt-8 space-y-6">
        {/* Problem & Solution */}
        {(problem || solution) && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <DetailCard title={sec.problem}>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {problem}
              </p>
            </DetailCard>
            <DetailCard title={sec.solution}>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {solution}
              </p>
            </DetailCard>
          </div>
        )}

        {/* Technologies Used */}
        <DetailCard title={sec.technologies}>
          {details.technologies && details.technologies.length > 0 ? (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {details.technologies.map((tech) => (
                <div
                  key={tech.name}
                  className="rounded-xl border border-slate-100 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
                >
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    {tech.name}
                  </p>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                    {tech.role}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}
        </DetailCard>

        {/* Architecture Breakdown */}
        {(frontendArchitecture || backendArchitecture || databaseIntegration) && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {frontendArchitecture && (
              <DetailCard title={sec.frontendArch} icon={FaLayerGroup}>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {frontendArchitecture}
                </p>
              </DetailCard>
            )}
            {backendArchitecture && (
              <DetailCard title={sec.backendArch} icon={FaServer}>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {backendArchitecture}
                </p>
              </DetailCard>
            )}
            {databaseIntegration && (
              <DetailCard title={sec.databaseInt} icon={FaDatabase}>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {databaseIntegration}
                </p>
              </DetailCard>
            )}
          </div>
        )}

        {/* Deployment Architecture */}
        {details.deploymentArchitecture && details.deploymentArchitecture.length > 0 && (
          <DetailCard title={sec.deploymentArch} icon={FaCloudUploadAlt}>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {details.deploymentArchitecture.map((node) => (
                <div
                  key={node.layer}
                  className="rounded-xl border border-slate-100 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                    {node.layer}
                  </p>
                  <p className="mt-1 text-base font-bold text-slate-900 dark:text-white">
                    {node.platform}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {(localized.deploymentDetails &&
                      localized.deploymentDetails[node.layer]) ||
                      node.detail}
                  </p>
                </div>
              ))}
            </div>
          </DetailCard>
        )}

        {/* Screenshots */}
        <DetailCard title={sec.screenshots} icon={FaImages}>
          {details.screenshots && details.screenshots.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {details.screenshots.map((shot, idx) => (
                <figure
                  key={idx}
                  className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800"
                >
                  <img
                    src={shot.src}
                    alt={shot.caption || `${title} screenshot ${idx + 1}`}
                    className="w-full object-cover"
                  />
                  {shot.caption && (
                    <figcaption className="bg-slate-50 px-4 py-2 text-xs text-slate-600 dark:bg-slate-950 dark:text-slate-400">
                      {shot.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center dark:border-slate-700 dark:bg-slate-950/50">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {sec.screenshotsPlaceholder}
              </p>
            </div>
          )}
        </DetailCard>

        {/* Challenges & Lessons Learned */}
        {challengesAndLessons && challengesAndLessons.length > 0 && (
          <DetailCard title={sec.challenges}>
            <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {challengesAndLessons.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </DetailCard>
        )}
      </div>
    </article>
  );
}

export default ProjectDetails;
