import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MOTION_DURATION, MOTION_EASE, prefersReducedMotion } from '../utils/motionConfig';

gsap.registerPlugin(ScrollTrigger);

export { prefersReducedMotion };

/**
 * Subtle initial header settle on first mount without blocking interaction.
 */
export function useHeaderEntrance(headerRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = headerRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from(el, {
        y: -8,
        opacity: 0,
        duration: 0.55,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    }, el);

    return () => ctx.revert();
  }, [headerRef]);
}

/**
 * Coordinated hero entrance:
 * - Line-by-line masked headline reveal
 * - Supporting copy & staggered CTAs
 * - Soft clip-path mask & controlled scale settle on hero photography
 */
export function useHeroEntrance(containerRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = containerRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('.hero-image-frame', {
        clipPath: 'inset(5% 0% 0% 0% round 12px)',
        scale: 1.04,
        opacity: 0.92,
        duration: 0.95,
        clearProps: 'transform,clipPath,opacity',
      })
        .from(
          '.hero-eyebrow',
          {
            y: 10,
            opacity: 0,
            duration: 0.45,
            clearProps: 'transform,opacity',
          },
          '-=0.78'
        )
        .from(
          '.hero-line-inner',
          {
            yPercent: 105,
            duration: 0.72,
            stagger: 0.09,
            clearProps: 'transform',
          },
          '-=0.68'
        )
        .from(
          '.hero-support',
          {
            y: 14,
            opacity: 0,
            duration: 0.55,
            clearProps: 'transform,opacity',
          },
          '-=0.45'
        )
        .from(
          '.hero-cta-item',
          {
            y: 12,
            opacity: 0,
            duration: 0.48,
            stagger: 0.08,
            clearProps: 'transform,opacity',
          },
          '-=0.38'
        );
    }, el);

    return () => ctx.revert();
  }, [containerRef]);
}

export type ChoreographyMode =
  | 'category-editorial'
  | 'product-stagger'
  | 'story-split'
  | 'campaign-parallax'
  | 'quiet-fade';

/**
 * Parent-level GSAP ScrollTrigger choreography tailored per section composition.
 * Uses gsap.from inside gsap.context so elements cleanly revert on unmount/route change.
 */
export function useScrollReveal(
  containerRef: RefObject<HTMLElement | null>,
  mode: ChoreographyMode = 'quiet-fade'
) {
  useEffect(() => {
    const el = containerRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      if (mode === 'category-editorial') {
        const header = el.querySelector('.section-header-group');
        if (header) {
          gsap.from(header, {
            y: 16,
            opacity: 0,
            duration: 0.65,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: el, start: 'top 84%', once: true },
          });
        }

        const frames = el.querySelectorAll('.category-editorial-item');
        if (frames.length > 0) {
          gsap.from(frames, {
            y: 22,
            opacity: 0,
            duration: 0.75,
            stagger: 0.09,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: frames[0], start: 'top 86%', once: true },
          });
        }

        const masks = el.querySelectorAll('.editorial-mask-frame');
        masks.forEach((mask) => {
          gsap.from(mask, {
            clipPath: 'inset(6% 0% 0% 0% round 10px)',
            duration: 0.85,
            ease: 'power3.out',
            clearProps: 'clipPath',
            scrollTrigger: { trigger: mask, start: 'top 86%', once: true },
          });
        });
        return;
      }

      if (mode === 'product-stagger') {
        const header = el.querySelector('.section-header-group');
        const cards = el.querySelectorAll('.product-motion-item');
        const tl = gsap.timeline({
          scrollTrigger: { trigger: el, start: 'top 82%', once: true },
        });

        if (header) {
          tl.from(header, {
            y: 16,
            opacity: 0,
            duration: 0.6,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          });
        }

        if (cards.length > 0) {
          tl.from(
            cards,
            {
              y: 20,
              opacity: 0,
              duration: 0.62,
              stagger: 0.07,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
            },
            header ? '-=0.35' : 0
          );
        }
        return;
      }

      if (mode === 'story-split') {
        const copy = el.querySelector('.story-copy-col');
        const media = el.querySelector('.story-media-col');
        const tl = gsap.timeline({
          scrollTrigger: { trigger: el, start: 'top 80%', once: true },
        });

        if (copy) {
          tl.from(copy, {
            y: 18,
            opacity: 0,
            duration: 0.7,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          });
        }
        if (media) {
          tl.from(
            media,
            {
              clipPath: 'inset(0% 0% 8% 0% round 12px)',
              scale: 1.03,
              opacity: 0.9,
              duration: 0.95,
              ease: 'power3.out',
              clearProps: 'transform,clipPath,opacity',
            },
            '-=0.5'
          );
        }
      }

      if (mode === 'campaign-parallax') {
        const inset = el.querySelector('.campaign-inset-card');
        if (inset) {
          gsap.from(inset, {
            y: 20,
            opacity: 0,
            duration: 0.72,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: inset, start: 'top 88%', once: true },
          });
        }
      }

      if (mode === 'quiet-fade') {
        const targets = el.querySelectorAll('.reveal-section');
        if (targets.length > 0) {
          gsap.from(targets, {
            y: 16,
            opacity: 0,
            duration: 0.68,
            stagger: 0.08,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: el, start: 'top 84%', once: true },
          });
        }
      }

      // Gentle scrubbed image travel for designated editorial frames
      const parallaxFrames = el.querySelectorAll('.parallax-image-frame');
      parallaxFrames.forEach((frame) => {
        const img = frame.querySelector('.parallax-image');
        if (!img) return;
        gsap.fromTo(
          img,
          { yPercent: -3.5 },
          {
            yPercent: 3.5,
            ease: 'none',
            scrollTrigger: {
              trigger: frame,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });
    }, el);

    return () => ctx.revert();
  }, [containerRef, mode]);
}

/**
 * Coordinated entrance for ProductDetailPage: gallery clip-path reveal + info column + related grid.
 */
export function useProductDetailEntrance(
  containerRef: RefObject<HTMLDivElement | null>,
  productKey: string
) {
  useEffect(() => {
    const el = containerRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: MOTION_EASE.editorial } });
      const gallery = el.querySelector('.pdp-gallery-col');
      const details = el.querySelector('.pdp-details-col');

      if (gallery) {
        tl.from(gallery, {
          clipPath: 'inset(4% 0% 0% 0% round 12px)',
          opacity: 0.9,
          duration: MOTION_DURATION.image - 0.1,
          clearProps: 'clipPath,opacity',
        });
      }
      if (details) {
        tl.from(
          details,
          {
            y: 16,
            opacity: 0,
            duration: MOTION_DURATION.text,
            clearProps: 'transform,opacity',
          },
          gallery ? '-=0.55' : 0
        );
      }

      const relatedSection = el.querySelector('.pdp-related-section');
      const relatedCards = el.querySelectorAll('.pdp-related-section .product-motion-item');
      if (relatedSection && relatedCards.length > 0) {
        gsap.from(relatedCards, {
          y: 18,
          opacity: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: MOTION_EASE.smooth,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: relatedSection,
            start: 'top 85%',
            once: true,
          },
        });
      }
    }, el);

    return () => ctx.revert();
  }, [containerRef, productKey]);
}
