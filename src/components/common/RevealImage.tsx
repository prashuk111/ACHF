import { useEffect, useRef, useState } from 'react';

interface RevealImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

function RevealImageInner({
  src,
  alt,
  className = '',
  imgClassName = '',
  priority = false,
}: RevealImageProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [isReady, setIsReady] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const img = imgRef.current;
    if (!img) return;

    const markReady = () => {
      if (!cancelled) {
        setIsReady(true);
      }
    };

    if (img.complete && img.naturalWidth > 0) {
      if (typeof img.decode === 'function') {
        img.decode().then(markReady).catch(markReady);
      } else {
        markReady();
      }
    }

    // Fail-safe so an image never stays hidden if browser events misfire
    const safetyTimer = window.setTimeout(markReady, 1800);

    return () => {
      cancelled = true;
      window.clearTimeout(safetyTimer);
    };
  }, [src]);

  if (hasError) {
    return (
      <div
        className={`flex items-center justify-center bg-[#EFE9DF] text-[#756F65] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="text-[0.76rem] tracking-[0.14em] uppercase">{alt}</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#EFE9DF] ${className}`}>
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        onLoad={() => {
          const img = imgRef.current;
          if (img && typeof img.decode === 'function') {
            img.decode().then(() => setIsReady(true)).catch(() => setIsReady(true));
          } else {
            setIsReady(true);
          }
        }}
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover transition-[opacity,filter,transform] duration-700 ease-out ${
          isReady ? 'opacity-100 blur-0 scale-100' : 'opacity-0 blur-[4px] scale-[1.02]'
        } ${imgClassName}`}
      />
    </div>
  );
}

/**
 * Polished editorial image loader:
 * - Preserves container geometry (prevents CLS) over a warm cream surface.
 * - Uses native eager + high fetchPriority for hero, lazy for below-the-fold.
 * - Decodes image before settling opacity/blur/scale, with fail-safe visibility fallback.
 */
export function RevealImage(props: RevealImageProps) {
  return <RevealImageInner key={props.src} {...props} />;
}
