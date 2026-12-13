import { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackIcon?: string;
}

export function EditorialImage({
  src,
  alt,
  className = 'w-full h-full object-cover object-center',
  fallbackTitle = 'Fotografía editorial de referencia',
  fallbackIcon = 'visibility',
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full min-h-[160px] bg-gradient-to-br from-rosa-suave via-fondo-marfil-rosado to-champagne/40 flex flex-col items-center justify-center gap-gutter-xs p-gutter-md text-center"
      >
        <span
          className="material-symbols-outlined text-[28px] text-primary"
          aria-hidden="true"
        >
          {fallbackIcon}
        </span>
        <span className="font-mono text-mono-xs text-ciruela-oscuro uppercase tracking-wider">
          {fallbackTitle}
        </span>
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
