import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';

type ButtonVariant = 'primary' | 'secondary' | 'outline-light' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface SharedProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

type ButtonProps = SharedProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    to?: never;
  };

type LinkButtonProps = SharedProps & {
  to: string;
};

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[#292722] text-[#F8F6F1] border border-[#292722] hover:bg-[#3E3A33] hover:border-[#3E3A33]',
  secondary:
    'bg-transparent text-[#292722] border border-[#292722]/35 hover:border-[#292722] hover:bg-[#EFE9DF]/60',
  'outline-light':
    'bg-transparent text-[#F8F6F1] border border-[#F8F6F1]/65 hover:bg-[#F8F6F1] hover:text-[#292722] hover:border-[#F8F6F1]',
  ghost:
    'bg-transparent text-[#292722] border border-transparent hover:text-[#A58A60]',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'px-5 py-2.5 text-[0.7rem] tracking-[0.18em]',
  md: 'px-6 py-3 text-[0.74rem] tracking-[0.18em]',
  lg: 'px-8 py-3.5 text-[0.76rem] tracking-[0.2em]',
};

export function Button(props: ButtonProps | LinkButtonProps) {
  const { variant = 'primary', size = 'md', className = '', children } = props;

  const classes = `inline-flex items-center justify-center gap-2.5 uppercase font-medium whitespace-nowrap cursor-pointer transition-all duration-300 active:scale-[0.985] disabled:opacity-50 disabled:cursor-not-allowed ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`;

  if ('to' in props && props.to !== undefined) {
    return (
      <Link to={props.to} className={classes}>
        {children}
      </Link>
    );
  }

  const {
    variant: _v,
    size: _s,
    className: _c,
    children: _ch,
    ...buttonRest
  } = props as ButtonProps;

  return (
    <button className={classes} {...buttonRest}>
      {children}
    </button>
  );
}
