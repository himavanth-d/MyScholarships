import React, { useState } from 'react';
import { GraduationCap } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
}

export function ResilientImage({
  src,
  alt,
  fallbackTitle,
  className = 'h-full w-full object-cover',
}: ResilientImageProps) {
  const [errored, setErrored] = useState(false);

  if (errored) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="flex h-full min-h-[220px] w-full flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-blue-950 to-violet-950 p-6 text-center text-white"
      >
        <GraduationCap className="h-10 w-10 text-blue-300" aria-hidden="true" />
        <p className="mt-3 font-display text-sm font-semibold text-slate-100">{fallbackTitle}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setErrored(true)}
      className={className}
    />
  );
}
