import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { MOTION_DURATION, MOTION_EASE, prefersReducedMotion } from '../utils/motionConfig';

/**
 * Reusable GSAP slide-in entrance for side drawers (MobileNav, WishlistDrawer, BagDrawer).
 */
export function useDrawerSlide(
  isOpen: boolean,
  backdropRef: RefObject<HTMLDivElement | null>,
  panelRef: RefObject<HTMLElement | null>,
  direction: 'left' | 'right' = 'right'
) {
  useEffect(() => {
    if (!isOpen || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      if (backdropRef.current) {
        gsap.from(backdropRef.current, {
          opacity: 0,
          duration: MOTION_DURATION.micro,
          ease: MOTION_EASE.smooth,
          clearProps: 'opacity',
        });
      }
      if (panelRef.current) {
        gsap.from(panelRef.current, {
          xPercent: direction === 'left' ? -100 : 100,
          duration: MOTION_DURATION.overlay + 0.04,
          ease: MOTION_EASE.editorial,
          clearProps: 'transform',
        });
      }
    });

    return () => ctx.revert();
  }, [isOpen, backdropRef, panelRef, direction]);
}

/**
 * Reusable GSAP entrance for centered modals (SearchModal, QuickViewModal).
 */
export function useModalReveal(
  isOpen: boolean,
  backdropRef: RefObject<HTMLDivElement | null>,
  dialogRef: RefObject<HTMLDivElement | null>
) {
  useEffect(() => {
    if (!isOpen || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      if (backdropRef.current) {
        gsap.from(backdropRef.current, {
          opacity: 0,
          duration: MOTION_DURATION.micro,
          ease: MOTION_EASE.smooth,
          clearProps: 'opacity',
        });
      }
      if (dialogRef.current) {
        gsap.from(dialogRef.current, {
          y: 12,
          scale: 0.985,
          opacity: 0,
          duration: MOTION_DURATION.overlay,
          ease: MOTION_EASE.editorial,
          clearProps: 'transform,opacity',
        });
      }
    });

    return () => ctx.revert();
  }, [isOpen, backdropRef, dialogRef]);
}

