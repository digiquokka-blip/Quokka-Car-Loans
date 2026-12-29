import { useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  fallbackIcon?: string;
  ariaHidden?: boolean;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  fallbackIcon = 'directions_car',
  ariaHidden = false,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role={ariaHidden ? undefined : 'img'}
        aria-label={ariaHidden ? undefined : alt}
        aria-hidden={ariaHidden || undefined}
        className={`flex flex-col items-center justify-center gap-2 rounded-lg bg-gradient-to-br from-mint-tint to-lime-tint text-light-primary border border-light-outline-variant p-4 text-center ${className}`}
      >
        <span className="material-symbols-outlined text-4xl" aria-hidden="true">
          {fallbackIcon}
        </span>
        {fallbackLabel && (
          <span className="font-label text-label-sm text-light-on-primary-container">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      aria-hidden={ariaHidden || undefined}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
