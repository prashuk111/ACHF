export type BrandLogoVariant = 'horizontal' | 'compact' | 'mark';
export type BrandLogoTone = 'dark' | 'light';

interface BrandLogoProps {
  variant?: BrandLogoVariant;
  tone?: BrandLogoTone;
  className?: string;
}

/**
 * Renders the unified Aadhinath Collection vector logo lockup.
 */
export function BrandLogo({
  variant = 'horizontal',
  tone = 'dark',
  className = '',
}: BrandLogoProps) {
  if (variant === 'mark') {
    return (
      <img
        src="/favicon.svg"
        alt="Aadhinath Collection"
        width={40}
        height={40}
        className={`h-10 w-10 object-contain select-none ${className}`}
      />
    );
  }

  const src =
    tone === 'light'
      ? '/images/logo-aadhinath-light.svg'
      : '/images/logo-aadhinath-dark.svg';

  const sizeClass = variant === 'compact' ? 'h-9 w-auto' : 'h-11 sm:h-12 w-auto';

  return (
    <img
      src={src}
      alt="Aadhinath Collection"
      width={300}
      height={60}
      className={`${sizeClass} object-contain select-none ${className}`}
    />
  );
}
