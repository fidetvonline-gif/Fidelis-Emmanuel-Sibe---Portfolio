import React, { useEffect, useState } from 'react';
import { Globe } from 'lucide-react';

interface LivePreviewProps {
  /** Screenshot (or local real screenshot) URL. Undefined = no live site. */
  src?: string;
  alt: string;
  /** Shown on the placeholder if there is no image or it fails to load. */
  fallbackLabel: string;
  fallbackSublabel?: string;
  imgClassName?: string;
}

/**
 * Project preview image with a graceful placeholder fallback.
 * Lazy-loaded; if the screenshot service is unreachable the card shows
 * a clean labelled placeholder instead of a broken image or a GitHub
 * repository card.
 */
export const LivePreview: React.FC<LivePreviewProps> = ({
  src,
  alt,
  fallbackLabel,
  fallbackSublabel,
  imgClassName = 'h-full w-full object-cover',
}) => {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) {
    return (
      <div
        className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#111111] px-4 text-center"
        role="img"
        aria-label={alt}
      >
        <Globe className="h-8 w-8 text-[#BEF264]/70" />
        <span className="break-words font-mono text-sm font-bold leading-snug text-white">{fallbackLabel}</span>
        {fallbackSublabel && (
          <span className="font-mono text-[11px] uppercase tracking-wider text-[#888]">{fallbackSublabel}</span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      className={imgClassName}
      onError={() => setFailed(true)}
    />
  );
};
