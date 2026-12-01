interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  tone?: 'dark' | 'light';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'dark',
  className = '',
}: SectionHeadingProps) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';
  const titleColor = tone === 'light' ? 'text-[#F8F6F1]' : 'text-[#292722]';
  const descColor = tone === 'light' ? 'text-[#EFE9DF]/90' : 'text-[#524E46]';

  return (
    <div className={`max-w-xl ${alignment} ${className}`}>
      <p className="ac-eyebrow mb-3">{eyebrow}</p>
      <h2
        className={`font-serif text-[2.05rem] leading-[1.1] font-normal sm:text-[2.55rem] lg:text-[2.85rem] ${titleColor}`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-[0.95rem] leading-relaxed ${descColor}`}>{description}</p>
      )}
    </div>
  );
}
