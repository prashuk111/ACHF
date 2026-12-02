export type BrandLogoVariant = 'horizontal' | 'compact' | 'mark' | 'masthead';
export type BrandLogoTone = 'dark' | 'light';

interface BrandLogoProps {
  variant?: BrandLogoVariant;
  tone?: BrandLogoTone;
  className?: string;
}

/**
 * Custom architectural 'A' loom & shuttle monogram emblem.
 */
function BrandMonogram({
  tone = 'dark',
  className = 'h-9 w-9',
}: {
  tone?: BrandLogoTone;
  className?: string;
}) {
  const primaryStroke = tone === 'light' ? '#F8F6F1' : '#292722';
  const accentStroke = '#A58A60';

  return (
    <svg
      viewBox="0 0 60 60"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 select-none ${className}`}
    >
      {/* Loom corner brackets */}
      <path
        d="M8 17V8H17M43 8H52V17M8 43V52H17M43 52H52V43"
        stroke={accentStroke}
        strokeWidth="1.2"
        strokeOpacity="0.72"
        strokeLinecap="square"
      />
      {/* Architectural A monogram */}
      <path
        d="M30 12L15 47"
        stroke={primaryStroke}
        strokeWidth="2.1"
        strokeLinecap="square"
      />
      <path
        d="M30 12L45 47"
        stroke={primaryStroke}
        strokeWidth="2.1"
        strokeLinecap="square"
      />
      <path
        d="M30 17.5L20.5 42"
        stroke={accentStroke}
        strokeWidth="0.9"
        strokeOpacity="0.65"
      />
      {/* Weaver's shuttle crossbar & diamond knot */}
      <path
        d="M19 35.5H41"
        stroke={accentStroke}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M30 23.5L34 27.5L30 31.5L26 27.5L30 23.5Z"
        stroke={accentStroke}
        strokeWidth="1.35"
        fill="none"
      />
      <path
        d="M12.5 47H18.5M41.5 47H47.5"
        stroke={primaryStroke}
        strokeWidth="1.35"
        strokeLinecap="square"
      />
    </svg>
  );
}

/**
 * Renders the Aadhinath Collection architectural monogram and luxury serif wordmark.
 */
export function BrandLogo({
  variant = 'horizontal',
  tone = 'dark',
  className = '',
}: BrandLogoProps) {
  if (variant === 'mark') {
    return <BrandMonogram tone={tone} className={`h-9 w-9 ${className}`} />;
  }

  const textPrimary = tone === 'light' ? 'text-[#F8F6F1]' : 'text-[#292722]';
  const textSecondary = tone === 'light' ? 'text-[#D8C8B5]' : 'text-[#524E46]';
  const dividerColor = tone === 'light' ? 'bg-[#A58A60]/45' : 'bg-[#A58A60]/50';

  if (variant === 'compact') {
    return (
      <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
        <BrandMonogram tone={tone} className="h-8 w-8" />
        <span className="flex flex-col leading-none">
          <span
            className={`font-serif text-[1.2rem] font-medium tracking-[0.04em] ${textPrimary}`}
          >
            Aadhinath
          </span>
          <span
            className={`mt-0.5 font-sans text-[0.58rem] font-medium tracking-[0.26em] uppercase ${textSecondary}`}
          >
            Collection
          </span>
        </span>
      </span>
    );
  }

  if (variant === 'masthead') {
    return (
      <span className={`inline-flex items-center gap-3.5 select-none ${className}`}>
        <BrandMonogram tone={tone} className="h-10 w-10" />
        <span className={`h-8 w-px ${dividerColor}`} aria-hidden="true" />
        <span className="flex flex-col leading-none">
          <span
            className={`font-serif text-[1.6rem] xl:text-[1.78rem] font-medium tracking-[0.03em] leading-[1.02] ${textPrimary}`}
          >
            Aadhinath{' '}
            <span className="font-normal italic text-[#A58A60]">Collection</span>
          </span>
        </span>
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <BrandMonogram tone={tone} className="h-10 w-10" />
      <span className={`h-8 w-px ${dividerColor}`} aria-hidden="true" />
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif text-[1.35rem] sm:text-[1.5rem] font-medium tracking-[0.05em] ${textPrimary}`}
        >
          Aadhinath
        </span>
        <span
          className={`mt-1 flex items-center gap-2 font-sans text-[0.6rem] font-medium tracking-[0.28em] uppercase ${textSecondary}`}
        >
          <span className="inline-block h-px w-4 bg-[#A58A60]" aria-hidden="true" />
          <span>Collection</span>
        </span>
      </span>
    </span>
  );
}
