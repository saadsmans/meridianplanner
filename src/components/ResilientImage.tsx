import React, { useEffect, useState } from 'react';
import { getVisualMetaBySrc, type CountryVisualMeta } from '../data/countryVisuals.ts';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

// In-memory + sessionStorage cache so each country's landmark photo is resolved once per session
const resolvedUrlCache = new Map<string, string>();
const inflightPromises = new Map<string, Promise<string | null>>();
const STORAGE_PREFIX = 'voya_landmark_v1:';

function upgradeWikimediaThumb(url: string, targetWidth = 1200): string {
  // Upgrade Wikimedia thumbnail URLs like .../320px-File.jpg -> .../1200px-File.jpg for crisp display
  return url.replace(/\/(\d+)px-([^/]+)$/, (_m, widthStr, file) => {
    const w = parseInt(widthStr, 10);
    return w < targetWidth ? `/${targetWidth}px-${file}` : `/${w}px-${file}`;
  });
}

async function resolveWikipediaLandmarkImage(articleTitle: string): Promise<string | null> {
  if (resolvedUrlCache.has(articleTitle)) {
    return resolvedUrlCache.get(articleTitle) || null;
  }

  try {
    const cached = sessionStorage.getItem(`${STORAGE_PREFIX}${articleTitle}`);
    if (cached) {
      resolvedUrlCache.set(articleTitle, cached);
      return cached;
    }
  } catch {
    // Ignore storage errors
  }

  const existing = inflightPromises.get(articleTitle);
  if (existing) return existing;

  const task = (async () => {
    try {
      const encoded = encodeURIComponent(articleTitle);
      const res = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encoded}`, {
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) return null;
      const data = (await res.json()) as {
        thumbnail?: { source?: string; width?: number; height?: number };
        originalimage?: { source?: string; width?: number; height?: number };
      };

      // Prefer a crisp 1200px thumbnail (fast & reliable) over multi-megabyte originals
      const candidate = data.thumbnail?.source
        ? upgradeWikimediaThumb(data.thumbnail.source, 1200)
        : data.originalimage?.source || null;

      if (candidate) {
        resolvedUrlCache.set(articleTitle, candidate);
        try {
          sessionStorage.setItem(`${STORAGE_PREFIX}${articleTitle}`, candidate);
        } catch {
          // Ignore quota errors
        }
      }
      return candidate;
    } catch {
      return null;
    } finally {
      inflightPromises.delete(articleTitle);
    }
  })();

  inflightPromises.set(articleTitle, task);
  return task;
}

const ArchitecturalMotif: React.FC<{ motif: CountryVisualMeta['motif'] }> = ({ motif }) => {
  switch (motif) {
    case 'arch':
      return (
        <svg viewBox="0 0 240 120" className="w-40 h-20 opacity-25 text-white" fill="none">
          <path d="M20 110H220" stroke="currentColor" strokeWidth="1.5" />
          <path d="M70 110V62C70 36 120 18 120 18C120 18 170 36 170 62V110" stroke="currentColor" strokeWidth="2" />
          <path d="M90 110V68C90 50 120 38 120 38C120 38 150 50 150 68V110" stroke="currentColor" strokeWidth="1.4" />
          <path d="M44 110V52L50 38L56 52V110" stroke="currentColor" strokeWidth="1.3" />
          <path d="M184 110V52L190 38L196 52V110" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      );
    case 'mountain':
    case 'glacier':
      return (
        <svg viewBox="0 0 240 120" className="w-44 h-20 opacity-25 text-white" fill="none">
          <path d="M10 105L68 38L112 84L154 24L230 105H10Z" stroke="currentColor" strokeWidth="2" />
          <path d="M126 64L154 24L180 58" stroke="currentColor" strokeWidth="1.5" />
          <path d="M48 62L68 38L84 56" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case 'skyline':
      return (
        <svg viewBox="0 0 240 120" className="w-44 h-20 opacity-25 text-white" fill="none">
          <path d="M16 110H224" stroke="currentColor" strokeWidth="1.5" />
          <path d="M38 110V66H64V110M78 110V42L92 22L106 42V110M118 110V32H144V110M156 110V56H182V110M192 110V76H208V110" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    case 'temple':
      return (
        <svg viewBox="0 0 240 120" className="w-44 h-20 opacity-25 text-white" fill="none">
          <path d="M24 108H216" stroke="currentColor" strokeWidth="1.5" />
          <path d="M48 84C84 78 156 78 192 84M62 62C92 56 148 56 178 62M78 40C102 34 138 34 162 40" stroke="currentColor" strokeWidth="2" />
          <path d="M84 108V84M156 108V84M120 40V18" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case 'desert':
    case 'savanna':
      return (
        <svg viewBox="0 0 240 120" className="w-44 h-20 opacity-25 text-white" fill="none">
          <circle cx="176" cy="34" r="14" stroke="currentColor" strokeWidth="1.8" />
          <path d="M10 102C55 72 95 72 135 90C172 106 205 88 232 76" stroke="currentColor" strokeWidth="2" />
          <path d="M10 112C70 92 130 98 232 108" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 240 120" className="w-44 h-20 opacity-25 text-white" fill="none">
          <circle cx="178" cy="34" r="13" stroke="currentColor" strokeWidth="1.6" />
          <path d="M12 88C46 76 74 76 108 88C142 100 174 100 228 84" stroke="currentColor" strokeWidth="2" />
          <path d="M24 104C66 94 114 96 154 104C186 110 208 106 226 100" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
  }
};

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
}) => {
  const isWiki = src.startsWith('wiki:');
  const articleTitle = isWiki ? src.slice(5) : '';
  const meta = getVisualMetaBySrc(src);

  const [resolvedSrc, setResolvedSrc] = useState<string | null>(() => {
    if (!isWiki) return src;
    return resolvedUrlCache.get(articleTitle) || null;
  });
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
    if (!isWiki) {
      setResolvedSrc(src);
      return;
    }

    const immediate = resolvedUrlCache.get(articleTitle);
    if (immediate) {
      setResolvedSrc(immediate);
      return;
    }

    setResolvedSrc(null);
    let active = true;
    resolveWikipediaLandmarkImage(articleTitle).then((url) => {
      if (!active) return;
      if (url) {
        setResolvedSrc(url);
      } else {
        setFailed(true);
      }
    });
    return () => {
      active = false;
    };
  }, [src, isWiki, articleTitle]);

  const palette = meta?.palette || ['#0B1324', '#1C325E', '#C6923A'];

  if (failed || !resolvedSrc) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden text-white p-5 text-center select-none ${className}`}
        style={{
          background: `linear-gradient(145deg, ${palette[0]} 0%, ${palette[1]} 58%, ${palette[2]} 100%)`,
        }}
        role="img"
        aria-label={alt}
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(255,255,255,0.16),transparent_55%)]" />
        <ArchitecturalMotif motif={meta?.motif || 'coast'} />
        <span className="relative z-10 font-editorial text-lg font-semibold tracking-tight text-white/95 drop-shadow-xs">
          {meta?.landmarkLabel || fallbackTitle || alt}
        </span>
        {meta?.regionSubtitle && (
          <span className="relative z-10 mt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/75">
            {meta.regionSubtitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={resolvedSrc}
      alt={meta?.landmarkLabel ? `${alt} — ${meta.landmarkLabel}` : alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
