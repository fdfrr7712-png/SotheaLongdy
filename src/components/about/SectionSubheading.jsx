import React from 'react';

function SectionSubheading({ title, highlight }) {
  return (
    <div className="mb-8">
      <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
        {title}{' '}
        <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 bg-clip-text text-transparent dark:from-cyan-300 dark:via-blue-400 dark:to-purple-400">
          {highlight}
        </span>
      </h2>
      <div className="about-underline-glow mt-2.5 h-0.5 w-14 rounded-full" />
    </div>
  );
}

export default SectionSubheading;
