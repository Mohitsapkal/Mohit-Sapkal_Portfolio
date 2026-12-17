import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
  darkFallback?: boolean;
  eager?: boolean;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackSubtitle,
  darkFallback = false,
  eager = false,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center p-6 text-center ${
          darkFallback
            ? 'bg-hero-surface text-on-hero border border-hero-border'
            : 'bg-light-surface-container-low text-light-on-surface border border-light-outline-variant'
        } ${className}`}
      >
        <ImageOff
          className={`w-8 h-8 mb-3 ${darkFallback ? 'text-accent' : 'text-light-secondary'}`}
          aria-hidden="true"
        />
        <span className="font-headline text-title-md">{fallbackTitle || alt}</span>
        {fallbackSubtitle ? (
          <span
            className={`font-body text-body-sm mt-1 ${
              darkFallback ? 'text-hero-muted' : 'text-light-on-surface-variant'
            }`}
          >
            {fallbackSubtitle}
          </span>
        ) : null}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding={eager ? 'sync' : 'async'}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
