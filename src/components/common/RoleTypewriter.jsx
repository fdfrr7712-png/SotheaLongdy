import React, { useEffect, useState } from 'react';

const DEFAULT_ROLES = [
  'FULL STACK DEVELOPER',
  'FRONTEND DEVELOPER',
  'REACT DEVELOPER',
  'PHP / LARAVEL DEVELOPER',
];

function RoleTypewriter({ roles = DEFAULT_ROLES }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (e) => setReducedMotion(e.matches);

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (reducedMotion || roles.length === 0) return undefined;

    const currentRole = roles[roleIndex];
    let delay = 75;

    if (!isDeleting && charIndex === currentRole.length) {
      delay = 1600;
    } else if (isDeleting && charIndex === 0) {
      delay = 250;
    } else if (isDeleting) {
      delay = 42;
    }

    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (charIndex < currentRole.length) {
          setCharIndex((prev) => prev + 1);
        } else {
          setIsDeleting(true);
        }
      } else if (charIndex > 0) {
        setCharIndex((prev) => prev - 1);
      } else {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, roleIndex, roles, reducedMotion]);

  if (reducedMotion) {
    return (
      <span className="hero-role-gradient font-bold tracking-wide">
        {roles[0]}
      </span>
    );
  }

  const displayedText = roles[roleIndex].slice(0, charIndex);

  return (
    <span className="inline-flex items-center">
      <span
        aria-live="polite"
        className="hero-role-gradient font-bold tracking-wide"
      >
        {displayedText}
      </span>
      <span
        aria-hidden="true"
        className="animate-cursor-blink ml-1 inline-block font-light text-cyan-500 dark:text-cyan-300"
      >
        |
      </span>
    </span>
  );
}

export default RoleTypewriter;
