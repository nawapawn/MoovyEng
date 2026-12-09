'use client';

import React from 'react';

/**
 * MoovyEng — Cohesive Hand-Drawn Doodle SVG System
 * Strict 9-Color Brand Palette + Consistent Stroke Weight (2.2)
 * Lightweight, responsive, accessible (aria-hidden by default for decorative use).
 */

export function DoodleArrow({
  className = 'w-12 h-8',
  color = 'var(--doodle-stroke)',
  direction = 'right',
  ...props
}) {
  const rotation =
    direction === 'left'
      ? 'rotate(180)'
      : direction === 'down'
      ? 'rotate(90)'
      : direction === 'up'
      ? 'rotate(-90)'
      : direction === 'down-right'
      ? 'rotate(28)'
      : undefined;

  return (
    <svg
      viewBox="0 0 64 36"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      {...props}
    >
      <g transform={rotation} style={{ transformOrigin: '32px 18px' }}>
        <path
          d="M5 24C16 14 34 11 54 17"
          stroke={color}
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M45 9.5C49 13 53 15.5 56.5 17.5C51.5 19.5 47.5 22.5 44 26.5"
          stroke={color}
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

export function DoodleStar({
  className = 'w-6 h-6',
  fill = 'var(--brand-yellow)',
  stroke = 'var(--doodle-stroke)',
  ...props
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      {...props}
    >
      <path
        d="M16.2 3.2L19.4 11.4L28.2 12.1L21.3 17.8L23.5 26.6L15.9 21.8L8.4 26.4L10.7 17.7L3.8 11.9L12.6 11.3L16.2 3.2Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DoodleSparkle({
  className = 'w-6 h-6',
  color = 'var(--brand-orange)',
  secondaryColor = 'var(--brand-yellow)',
  ...props
}) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      {...props}
    >
      <path
        d="M18 4C18.5 11.5 21 15 29 17.5C21 19.5 18.5 23 18 31C17.2 23 14.5 19.5 7 17.5C14.5 15 17.2 11.5 18 4Z"
        fill={secondaryColor}
        stroke="var(--doodle-stroke)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M29 6L30.5 9.5M32.5 7.5L27 8.5"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="8" cy="28" r="2" fill={color} />
    </svg>
  );
}

export function DoodleUnderline({
  className = 'w-32 h-4',
  color = 'var(--brand-orange)',
  variant = 'wave',
  ...props
}) {
  return (
    <svg
      viewBox="0 0 180 18"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      {...props}
    >
      {variant === 'double' ? (
        <>
          <path
            d="M4 9C42 4 128 5 176 9.5"
            stroke={color}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M16 14.5C62 11.5 124 12 166 14"
            stroke={color}
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity="0.85"
          />
        </>
      ) : (
        <path
          d="M4 11C28 5 52 15 80 9C108 3 136 14 176 8"
          stroke={color}
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}

export function DoodleScribble({
  className = 'w-14 h-5',
  color = 'var(--brand-violet)',
  ...props
}) {
  return (
    <svg
      viewBox="0 0 72 22"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      {...props}
    >
      <path
        d="M3 14C9 4 15 19 22 10C29 2 35 18 43 9C51 1 58 17 69 7"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DoodleCircle({
  className = 'w-28 h-12',
  color = 'var(--brand-orange)',
  ...props
}) {
  return (
    <svg
      viewBox="0 0 140 56"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      {...props}
    >
      <path
        d="M22 10C58 2 126 5 134 26C140 44 92 53 46 50C12 48 2 34 8 19C13 8 36 5 64 6"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DoodleFilm({
  className = 'w-20 h-12',
  accent = 'var(--brand-pink)',
  ...props
}) {
  return (
    <svg
      viewBox="0 0 96 54"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      {...props}
    >
      <g transform="rotate(-7 48 27)">
        <rect
          x="6"
          y="9"
          width="84"
          height="36"
          rx="5"
          fill="#FFFFFF"
          stroke="var(--brand-ink)"
          strokeWidth="2.2"
        />
        <rect x="20" y="16" width="22" height="22" rx="2.5" fill={accent} stroke="var(--brand-ink)" strokeWidth="2" />
        <rect x="52" y="16" width="22" height="22" rx="2.5" fill="var(--brand-yellow)" stroke="var(--brand-ink)" strokeWidth="2" />
        {/* Sprocket holes */}
        {[11, 23, 35, 47, 59, 71, 81].map((x) => (
          <React.Fragment key={x}>
            <rect x={x} y="11.5" width="4" height="2.6" rx="0.8" fill="var(--brand-ink)" />
            <rect x={x} y="39.8" width="4" height="2.6" rx="0.8" fill="var(--brand-ink)" />
          </React.Fragment>
        ))}
      </g>
    </svg>
  );
}

export function DoodleClapperboard({
  className = 'w-12 h-12',
  accent = 'var(--brand-violet)',
  ...props
}) {
  return (
    <svg
      viewBox="0 0 56 56"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      {...props}
    >
      {/* Top hinged clapper */}
      <g transform="rotate(-11 10 20)">
        <rect x="8" y="10" width="38" height="10" rx="2" fill={accent} stroke="var(--brand-ink)" strokeWidth="2.2" />
        <path d="M16 10L12 20M26 10L22 20M36 10L32 20" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
      </g>
      {/* Main board */}
      <rect x="8" y="21" width="40" height="26" rx="4" fill="#FFFFFF" stroke="var(--brand-ink)" strokeWidth="2.2" />
      <path d="M15 31H41M15 38H32" stroke="var(--brand-ink)" strokeWidth="2" strokeLinecap="round" />
      <circle cx="38.5" cy="38" r="2.2" fill="var(--brand-orange)" />
    </svg>
  );
}

export function DoodleCamera({
  className = 'w-14 h-14',
  accent = 'var(--brand-mint)',
  ...props
}) {
  return (
    <svg
      viewBox="0 0 64 60"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      {...props}
    >
      {/* Twin reels */}
      <circle cx="20" cy="17" r="8" fill={accent} stroke="var(--brand-ink)" strokeWidth="2.2" />
      <circle cx="20" cy="17" r="2.2" fill="var(--brand-ink)" />
      <circle cx="37" cy="15" r="7" fill="var(--brand-yellow)" stroke="var(--brand-ink)" strokeWidth="2.2" />
      <circle cx="37" cy="15" r="2" fill="var(--brand-ink)" />
      {/* Camera body */}
      <rect x="12" y="24" width="32" height="21" rx="4" fill="#FFFFFF" stroke="var(--brand-ink)" strokeWidth="2.2" />
      {/* Lens */}
      <path d="M44 29L55 24V44L44 39V29Z" fill="var(--brand-orange)" stroke="var(--brand-ink)" strokeWidth="2.2" strokeLinejoin="round" />
      {/* Tripod legs */}
      <path d="M28 45L19 56M28 45V56M28 45L37 56" stroke="var(--brand-ink)" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function DoodleReel({
  className = 'w-11 h-11',
  accent = 'var(--brand-lime)',
  ...props
}) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      {...props}
    >
      <circle cx="24" cy="24" r="18" fill="#FFFFFF" stroke="var(--brand-ink)" strokeWidth="2.2" />
      <circle cx="24" cy="24" r="4" fill={accent} stroke="var(--brand-ink)" strokeWidth="2" />
      <circle cx="24" cy="12" r="3" fill="var(--brand-ink)" />
      <circle cx="24" cy="36" r="3" fill="var(--brand-ink)" />
      <circle cx="12" cy="24" r="3" fill="var(--brand-ink)" />
      <circle cx="36" cy="24" r="3" fill="var(--brand-ink)" />
    </svg>
  );
}

export function DoodlePopcorn({
  className = 'w-11 h-12',
  ...props
}) {
  return (
    <svg
      viewBox="0 0 48 54"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      {...props}
    >
      {/* Fluffy kernels */}
      <circle cx="16" cy="17" r="5.5" fill="var(--brand-yellow)" stroke="var(--brand-ink)" strokeWidth="2" />
      <circle cx="24" cy="13" r="6" fill="#FFFFFF" stroke="var(--brand-ink)" strokeWidth="2" />
      <circle cx="32" cy="17" r="5.5" fill="var(--brand-yellow)" stroke="var(--brand-ink)" strokeWidth="2" />
      {/* Striped bucket */}
      <path d="M11 21H37L33 47H15L11 21Z" fill="#FFFFFF" stroke="var(--brand-ink)" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M18 21L19.5 47M24 21V47M30 21L28.5 47" stroke="var(--brand-orange)" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M11 21H37L33 47H15L11 21Z" stroke="var(--brand-ink)" strokeWidth="2.2" strokeLinejoin="round" />
    </svg>
  );
}

export function DoodleSpeechBubble({
  className = '',
  bg = 'var(--brand-pink)',
  children,
}) {
  return (
    <div
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-2xl border-[1.5px] border-[#0A0A0A] text-[#0A0A0A] text-xs font-bold shadow-[2px_2px_0px_#0A0A0A] relative ${className}`}
      style={{ backgroundColor: bg }}
    >
      {children}
      <svg
        viewBox="0 0 14 10"
        fill="none"
        aria-hidden="true"
        className="w-3.5 h-2.5 absolute -bottom-2 left-4"
      >
        <path d="M2 0L6 8L12 0" fill={bg} stroke="#0A0A0A" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    </div>
  );
}
