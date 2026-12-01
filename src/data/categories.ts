import type { Category } from '../types/catalog';

/**
 * Extensible category registry.
 * Adding a new category requires only adding an entry here (or returning it from the Spring Boot API).
 */
export const CATEGORIES: Category[] = [
  {
    id: 'cat-curtains',
    slug: 'curtains',
    name: 'Curtains',
    subtitle: 'Architectural Drapery',
    description:
      'Floor-to-ceiling linen blends, sheer filters, and lined blackout panels tailored for calm, sunlit rooms.',
    image: '/images/cat-curtains.jpg',
    imageAlt: 'Floor-to-ceiling champagne linen curtains framing a sunlit window',
    displayOrder: 1,
    featured: true,
  },
  {
    id: 'cat-bedsheets',
    slug: 'bedsheets',
    name: 'Bedsheets',
    subtitle: 'Combed Cotton & Sateen',
    description:
      'Breathable long-staple cotton percale and luminous sateen weaves designed for restful nights.',
    image: '/images/cat-bedsheets.jpg',
    imageAlt: 'Luxury styled bed dressed in warm ivory cotton sateen bedsheets',
    displayOrder: 2,
    featured: true,
  },
  {
    id: 'cat-carpets-rugs',
    slug: 'carpets-rugs',
    name: 'Carpets & Rugs',
    subtitle: 'Hand-Tufted & Woven',
    description:
      'Tactile wool, viscose-silk, and flatweave floor textiles that anchor living spaces with warmth.',
    image: '/images/cat-carpets.jpg',
    imageAlt: 'Hand-knotted ivory and sand-beige area rug in an airy living room',
    displayOrder: 3,
    featured: true,
  },
  {
    id: 'cat-towels',
    slug: 'towels',
    name: 'Towels',
    subtitle: 'Spa-Weight Terry & Waffle',
    description:
      'Plush combed cotton bath sheets and textured hand towels finished for everyday ritual.',
    image: '/images/cat-towels-placeholder.svg',
    imageAlt: 'Studio placeholder illustration of folded ivory and champagne bath towels',
    displayOrder: 4,
    featured: true,
  },
  {
    id: 'cat-blankets',
    slug: 'blankets',
    name: 'Blankets',
    subtitle: 'Heirloom Throws & Quilts',
    description:
      'Herringbone throws, quilted coverlets, and breathable weaves layered for effortless comfort.',
    image: '/images/cat-blankets.jpg',
    imageAlt: 'Folded champagne quilted velvet and waffle blanket on a warm ivory bed',
    displayOrder: 5,
    featured: true,
  },
  {
    id: 'cat-cushion-covers',
    slug: 'cushion-covers',
    name: 'Cushion Covers',
    subtitle: 'Textural Accents',
    description:
      'Bouclé, raw silk, and embroidered linen covers that bring quiet depth to sofas and bedrooms.',
    image: '/images/cat-cushions.jpg',
    imageAlt: 'Arrangement of warm ivory, champagne, and gold-toned decorative cushions',
    displayOrder: 6,
    featured: true,
  },
];
