import { useState } from 'react';
import { Compass } from 'lucide-react';

interface StarProps {
  className?: string;
}

/**
 * Refined 8-pointed Rub el Hizb geometric ornament for architectural dividers.
 */
export function EightPointStar({ className = 'w-4 h-4' }: StarProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      className={className}
      aria-hidden="true"
    >
      <rect x="6" y="6" width="12" height="12" />
      <rect x="6" y="6" width="12" height="12" transform="rotate(45 12 12)" />
    </svg>
  );
}

export function GeometricDivider({ light = false }: { light?: boolean }) {
  const lineClass = light ? 'bg-[#C8A255]/35' : 'bg-[#0F3D34]/20';
  const starClass = light ? 'text-[#C8A255]' : 'text-[#946D24]';
  return (
    <div className="flex items-center gap-3" aria-hidden="true">
      <span className={`h-px w-10 ${lineClass}`} />
      <EightPointStar className={`w-3.5 h-3.5 shrink-0 ${starClass}`} />
      <span className={`h-px w-10 ${lineClass}`} />
    </div>
  );
}

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fallbackLabel?: string;
}

/**
 * Guarantees zero broken image frames via a serene architectural CSS fallback.
 */
export function ResilientImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackLabel,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0F3D34] via-[#134A3F] to-[#0B2E27] text-[#F8F9F7]/85 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <EightPointStar className="w-8 h-8 text-[#C8A255] mb-3" />
        <Compass className="w-5 h-5 text-[#F8F9F7]/50 mb-2" aria-hidden="true" />
        <span className="font-display text-lg tracking-wide text-[#F8F9F7]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
