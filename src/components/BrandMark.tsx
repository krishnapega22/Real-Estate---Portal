import React from 'react';
import { SITE } from '../data/siteContent';

interface BrandMarkProps {
  variant?: 'on-dark' | 'on-light' | 'tile';
  showName?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const BrandLogoMark: React.FC<{
  variant?: 'on-dark' | 'on-light' | 'tile';
  className?: string;
}> = ({ variant = 'on-dark', className = 'w-9 h-9' }) => {
  const bg =
    variant === 'on-dark'
      ? '#8FD3FF'
      : variant === 'tile'
        ? '#0E1E3A'
        : '#0E1E3A';
  const stroke =
    variant === 'on-dark'
      ? '#0E1E3A'
      : '#8FD3FF';

  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="36" height="36" rx="10" fill={bg} />
      <path
        d="M10.5 9.5H17.5C22.4706 9.5 26.5 13.3056 26.5 18C26.5 22.6944 22.4706 26.5 17.5 26.5H10.5V9.5Z"
        stroke={stroke}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path
        d="M15.25 14V22"
        stroke={stroke}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  );
};

export const BrandLockup: React.FC<BrandMarkProps> = ({
  variant = 'on-dark',
  showName = true,
  size = 'md',
}) => {
  const textColor = variant === 'on-dark' ? 'text-[#F2F5FA]' : 'text-[#0E1E3A]';
  const markSize = size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-11 h-11' : 'w-9 h-9';
  const textSize = size === 'sm' ? 'text-base' : size === 'lg' ? 'text-2xl' : 'text-lg';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <BrandLogoMark variant={variant} className={markSize} />
      {showName && (
        <span className={`font-[var(--font-display)] font-bold tracking-tight ${textSize} ${textColor}`}>
          {SITE.businessName}
        </span>
      )}
    </span>
  );
};
