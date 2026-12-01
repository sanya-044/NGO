import React from 'react';

/**
 * Subtle organic mint washes and delicate botanical leaf accents for background atmosphere.
 */
export const DecorativeBackground: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
    >
      {/* Top-right soft radial mint glow */}
      <div className="absolute -top-32 -right-32 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(228,243,233,0.75)_0%,rgba(248,250,248,0)_70%)]" />
      {/* Mid-left gentle sage glow */}
      <div className="absolute top-[38%] -left-40 w-[440px] h-[440px] rounded-full bg-[radial-gradient(circle,rgba(228,243,233,0.55)_0%,rgba(248,250,248,0)_72%)]" />
      {/* Bottom-right soft mint glow */}
      <div className="absolute -bottom-32 right-0 w-[480px] h-[480px] rounded-full bg-[radial-gradient(circle,rgba(228,243,233,0.6)_0%,rgba(248,250,248,0)_70%)]" />
    </div>
  );
};

export const LeafAccent: React.FC<{ className?: string; variant?: 'a' | 'b' }> = ({
  className = '',
  variant = 'a',
}) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 64 64"
    fill="none"
    className={`pointer-events-none select-none ${className}`}
  >
    {variant === 'a' ? (
      <path
        d="M52 12C32 12 16 24 12 48C32 48 48 34 52 12Z"
        fill="url(#leafGradA)"
        opacity="0.32"
      />
    ) : (
      <path
        d="M14 16C34 14 48 28 50 50C30 48 16 36 14 16Z"
        fill="url(#leafGradB)"
        opacity="0.26"
      />
    )}
    <path
      d={variant === 'a' ? 'M14 46C26 36 38 25 50 14' : 'M48 48C36 36 25 25 16 18'}
      stroke="#087A4B"
      strokeWidth="1.2"
      strokeOpacity="0.35"
      strokeLinecap="round"
    />
    <defs>
      <linearGradient id="leafGradA" x1="12" y1="48" x2="52" y2="12" gradientUnits="userSpaceOnUse">
        <stop stopColor="#1B9B65" />
        <stop offset="1" stopColor="#063D2E" />
      </linearGradient>
      <linearGradient id="leafGradB" x1="14" y1="16" x2="50" y2="50" gradientUnits="userSpaceOnUse">
        <stop stopColor="#1B9B65" />
        <stop offset="1" stopColor="#087A4B" />
      </linearGradient>
    </defs>
  </svg>
);
