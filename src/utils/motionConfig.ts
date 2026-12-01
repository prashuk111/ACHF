export const MOTION_EASE = {
  editorial: 'power3.out',
  smooth: 'power2.out',
} as const;

export const MOTION_DURATION = {
  micro: 0.24,
  overlay: 0.32,
  text: 0.65,
  image: 0.92,
} as const;

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

