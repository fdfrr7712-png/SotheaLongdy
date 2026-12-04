import React from 'react';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

const iconMap = {
  GitHub: FaGithub,
  LinkedIn: FaLinkedin,
  Twitter: FaTwitter,
};

function SocialLinks({ links, className = '' }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {links.map((link) => {
        const Icon = iconMap[link.name];
        const isAvailable = Boolean(link.url) && !link.isPlaceholder;

        if (!isAvailable) {
          return (
            <span
              key={link.name}
              aria-disabled="true"
              title={`${link.name} (Link not added yet)`}
              className="inline-flex h-10 w-10 cursor-not-allowed items-center justify-center rounded-lg border border-slate-200/70 bg-white/50 text-slate-400 opacity-50 dark:border-slate-800/80 dark:bg-slate-900/50 dark:text-slate-500"
            >
              {Icon ? <Icon className="h-5 w-5" aria-hidden="true" /> : link.name}
            </span>
          );
        }

        return (
          <a
            key={link.name}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.name}
            title={link.name}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:border-blue-500 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-400 dark:hover:text-blue-400"
          >
            {Icon ? <Icon className="h-5 w-5" aria-hidden="true" /> : link.name}
          </a>
        );
      })}
    </div>
  );
}

export default SocialLinks;
