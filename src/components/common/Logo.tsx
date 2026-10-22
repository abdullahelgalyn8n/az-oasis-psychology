import React from 'react';

interface LogoProps {
  className?: string;
  isDark?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ className = 'h-11', isDark = false }) => {
  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Hand-crafted elegant single-line botanical rose emblem */}
      <svg
        viewBox="0 0 100 120"
        className="h-10 w-auto shrink-0"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Oasis Rose Emblem"
      >
        <path
          d="M50 15 C45 8, 35 10, 35 20 C35 32, 50 38, 50 48"
          stroke="#2563eb"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M50 20 C55 12, 65 14, 65 24 C65 35, 50 42, 50 48"
          stroke="#2563eb"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M40 28 C30 30, 26 40, 32 48 C38 56, 48 54, 50 58"
          stroke="#2563eb"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M60 28 C70 30, 74 40, 68 48 C62 56, 52 54, 50 58"
          stroke="#2563eb"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M50 58 L50 105"
          stroke="#2563eb"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M50 75 Q32 70 30 60 Q42 64 50 75"
          stroke="#2563eb"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M50 88 Q68 82 70 72 Q58 76 50 88"
          stroke="#2563eb"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <div className="flex flex-col text-left">
        <span
          className={`font-serif tracking-widest text-lg font-bold leading-none ${
            isDark ? 'text-white' : 'text-[#1c2a38]'
          }`}
        >
          OASIS
        </span>
        <span className="text-[9px] uppercase tracking-widest text-[#2563eb] font-bold mt-0.5">
          Psychology Creations
        </span>
        <span className="text-[8px] text-slate-400 italic tracking-wider leading-none">
          Think &amp; Bloom
        </span>
      </div>
    </div>
  );
};
