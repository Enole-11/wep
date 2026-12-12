import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackIcon?: string;
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackIcon = 'architecture',
  fallbackLabel = 'Decohonor EIRL',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-light-surface-container-low via-light-surface-container to-light-surface-container-high text-light-primary p-6 text-center ${className}`}
      >
        <span className="material-symbols-outlined text-4xl text-light-secondary" aria-hidden="true">
          {fallbackIcon}
        </span>
        <span className="font-headline text-title-md text-light-primary">{fallbackLabel}</span>
        <span className="font-body text-body-sm text-light-on-surface-variant max-w-xs">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
