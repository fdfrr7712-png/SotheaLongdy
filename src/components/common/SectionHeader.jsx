import React from 'react';

function SectionHeader({ title, highlight, subtitle }) {
  return (
    <div className="mb-12 text-center">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
        {title}{' '}
        {highlight && (
          <span className="text-blue-600 dark:text-blue-400">{highlight}</span>
        )}
      </h1>
      <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-blue-600 dark:bg-blue-400" />
      {subtitle && (
        <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600 dark:text-slate-400 sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default SectionHeader;
