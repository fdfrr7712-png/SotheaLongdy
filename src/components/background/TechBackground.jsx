import React, { useEffect, useRef, useState } from 'react';
import {
  FaReact,
  FaJsSquare,
  FaPhp,
  FaLaravel,
  FaDatabase,
  FaTerminal,
} from 'react-icons/fa';
import { useTheme } from '../../context/ThemeContext';

const floatingElements = [
  { id: 'react', icon: FaReact, label: 'React', pos: 'top-[14%] left-[6%]', delay: '0s', reverse: false },
  { id: 'braces', text: '{ }', pos: 'top-[22%] right-[8%]', delay: '1.2s', reverse: true },
  { id: 'php', icon: FaPhp, label: 'PHP', pos: 'top-[48%] left-[4%]', delay: '2.1s', reverse: true },
  { id: 'tags', text: '</>', pos: 'top-[62%] right-[6%]', delay: '0.8s', reverse: false },
  { id: 'laravel', icon: FaLaravel, label: 'Laravel', pos: 'bottom-[18%] left-[9%]', delay: '1.7s', reverse: false },
  { id: 'db', icon: FaDatabase, label: 'Database', pos: 'bottom-[14%] right-[11%]', delay: '2.5s', reverse: true },
  { id: 'js', icon: FaJsSquare, label: 'JavaScript', pos: 'top-[34%] right-[16%]', delay: '3s', reverse: false },
  { id: 'terminal', icon: FaTerminal, label: 'CLI', pos: 'bottom-[34%] left-[15%]', delay: '1.4s', reverse: true },
  { id: 'binary', text: '0101', pos: 'top-[12%] left-[42%]', delay: '2.2s', reverse: false },
  { id: 'api', text: 'API()', pos: 'bottom-[10%] left-[46%]', delay: '0.5s', reverse: true },
];

function TechBackground() {
  const canvasRef = useRef(null);
  const { theme } = useTheme();
  const [cursor, setCursor] = useState({ x: -999, y: -999, nx: 0, ny: 0 });
  const cursorRef = useRef({ x: -999, y: -999 });

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const handleMouseMove = (e) => {
      cursorRef.current = { x: e.clientX, y: e.clientY };
      if (!prefersReduced) {
        const nx = (e.clientX / window.innerWidth - 0.5) * 2;
        const ny = (e.clientY / window.innerHeight - 0.5) * 2;
        setCursor({ x: e.clientX, y: e.clientY, nx, ny });
      }
    };

    const handleMouseLeave = () => {
      cursorRef.current = { x: -999, y: -999 };
      setCursor((prev) => ({ ...prev, x: -999, y: -999, nx: 0, ny: 0 }));
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationFrameId = null;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const isMobile = width < 768;
    const particleCount = prefersReduced ? 18 : isMobile ? 22 : 48;
    const connectionDist = isMobile ? 105 : 140;

    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.38,
      vy: (Math.random() - 0.5) * 0.38,
      radius: Math.random() * 1.6 + 0.8,
      alpha: Math.random() * 0.45 + 0.25,
    }));

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const isDark = theme === 'dark';
      const nodeColor = isDark ? '56, 189, 248' : '37, 99, 235';
      const lineColor = isDark ? '99, 102, 241' : '59, 130, 246';
      const mouse = cursorRef.current;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!prefersReduced) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;

          // Subtle mouse repulsion/attraction
          if (mouse.x > 0 && mouse.y > 0) {
            const dx = mouse.x - p.x;
            const dy = mouse.y - p.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 160 && dist > 1) {
              p.x += (dx / dist) * 0.18;
              p.y += (dy / dist) * 0.18;
            }
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${nodeColor}, ${isDark ? p.alpha : p.alpha * 0.45})`;
        ctx.fill();

        // Interconnected network lines
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < connectionDist) {
            const opacity = (1 - dist / connectionDist) * (isDark ? 0.18 : 0.08);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(${lineColor}, ${opacity})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        // Interactive cursor network connection
        if (mouse.x > 0 && mouse.y > 0) {
          const mDist = Math.hypot(p.x - mouse.x, p.y - mouse.y);
          if (mDist < 150) {
            const opacity = (1 - mDist / 150) * (isDark ? 0.28 : 0.12);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(34, 211, 238, ${opacity})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }
      }

      if (!prefersReduced) {
        animationFrameId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [theme]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Base Atmosphere */}
      <div className="absolute inset-0 bg-slate-50 dark:bg-gradient-to-b dark:from-[#040712] dark:via-[#070d1f] dark:to-[#030610]" />

      {/* Animated Gradient Lighting Orbs */}
      <div className="animate-float-slow absolute -left-32 -top-32 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl dark:bg-blue-600/20" />
      <div className="animate-float-reverse absolute -right-24 top-1/4 h-[28rem] w-[28rem] rounded-full bg-purple-500/10 blur-3xl dark:bg-purple-600/15" />
      <div className="animate-float-slow absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl dark:bg-cyan-500/15" />

      {/* Subtle Moving Light Beam */}
      <div className="animate-beam absolute -top-1/2 left-0 h-[180%] w-40 bg-gradient-to-r from-transparent via-cyan-400/10 to-transparent blur-2xl dark:via-cyan-400/10" />

      {/* Futuristic Grid */}
      <div className="bg-tech-grid absolute inset-0 opacity-60 dark:opacity-100 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)]" />

      {/* Subtle Geometric Shapes */}
      <div
        className="absolute right-[18%] top-[16%] hidden h-20 w-20 rotate-12 rounded-xl border border-cyan-500/15 dark:border-cyan-400/15 lg:block"
        style={{
          transform: `translate3d(${cursor.nx * -8}px, ${cursor.ny * -8}px, 0) rotate(12deg)`,
        }}
      />
      <div
        className="absolute bottom-[22%] left-[20%] hidden h-16 w-16 rounded-full border border-purple-500/15 dark:border-purple-400/15 lg:block"
        style={{
          transform: `translate3d(${cursor.nx * 10}px, ${cursor.ny * 10}px, 0)`,
        }}
      />

      {/* Interactive Particle & Network Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Cursor Glow Spotlight */}
      {cursor.x > 0 && (
        <div
          className="absolute inset-0 transition-opacity duration-300"
          style={{
            background:
              theme === 'dark'
                ? `radial-gradient(440px circle at ${cursor.x}px ${cursor.y}px, rgba(56, 189, 248, 0.11), rgba(139, 92, 246, 0.05) 40%, transparent 75%)`
                : `radial-gradient(420px circle at ${cursor.x}px ${cursor.y}px, rgba(37, 99, 235, 0.07), transparent 70%)`,
          }}
        />
      )}

      {/* Selective Floating Programming & Tech Elements */}
      <div
        className="absolute inset-0 hidden md:block"
        style={{
          transform: `translate3d(${cursor.nx * -6}px, ${cursor.ny * -6}px, 0)`,
          transition: 'transform 0.2s ease-out',
        }}
      >
        {floatingElements.map((el) => {
          const Icon = el.icon;
          return (
            <div
              key={el.id}
              style={{ animationDelay: el.delay }}
              className={`absolute ${el.pos} ${
                el.reverse ? 'animate-float-reverse' : 'animate-float-slow'
              } select-none rounded-lg border border-slate-300/40 bg-white/30 px-2.5 py-1.5 font-mono text-xs font-semibold text-slate-500/60 backdrop-blur-sm dark:border-cyan-400/15 dark:bg-slate-900/35 dark:text-cyan-300/40`}
            >
              {Icon ? <Icon className="h-4 w-4" aria-hidden="true" /> : el.text}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default TechBackground;
