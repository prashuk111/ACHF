export interface ValuePillar {
  id: string;
  number: string;
  title: string;
  description: string;
}

export const BRAND_IDENTITY = {
  name: 'Aadhinath Collection',
  tagline: 'Elegance Begins at Home.',
  announcement: 'Complimentary delivery guidance across India — New Season Linen & Cotton Editions',
  heroHeadline: 'Bring Home the Feeling of Luxury.',
  heroSubheadline:
    'Thoughtfully chosen furnishings that bring comfort, warmth and timeless elegance to every corner of your home.',
  storyEyebrow: 'Our Story',
  storyTitle: 'Quiet Comfort, Considered in Every Thread',
  storyParagraphs: [
    'Aadhinath Collection was shaped around a simple belief: the rooms you return to each day deserve materials that feel serene to the touch and effortless to live with.',
    'From floor-to-ceiling drapery that softens afternoon glare to combed cotton bedsheets, hand-tufted rugs, and woven throws, every piece is chosen for calm tonal harmony and enduring proportion.',
    'Designed to bridge personal showroom guidance with an unhurried online experience, our collection brings warmth and clarity to bedrooms, living rooms, and quiet corners alike.',
  ],
  promoEyebrow: 'Seasonal Edit',
  promoTitle: 'The Quiet Linen & Cotton Edit',
  promoBody:
    'Breathable weaves, sunlit drapery, and tactile cushions in warm ivory, cream, and muted sand.',
};

export const WHY_CHOOSE_US_PILLARS: ValuePillar[] = [
  {
    id: 'quality-fabrics',
    number: '01',
    title: 'Selected Fabrics',
    description:
      'Long-staple cottons, natural linen blends, and dense wool piles chosen for hand-feel, breathability, and clean drape.',
  },
  {
    id: 'thoughtful-designs',
    number: '02',
    title: 'Restrained Proportions',
    description:
      'Calm ivory, warm cream, and sand palettes engineered to layer naturally across contemporary and classic rooms.',
  },
  {
    id: 'customer-service',
    number: '03',
    title: 'Personal Guidance',
    description:
      'One-to-one assistance on sizing, curtain lengths, and room pairing across both our digital storefront and retail store.',
  },
  {
    id: 'reliable-delivery',
    number: '04',
    title: 'Careful Dispatch',
    description:
      'Measured packaging and dependable delivery workflows designed to protect delicate weaves from showroom to home.',
  },
];

export const STORE_CONTACT = {
  address: '60 New Dewas Road, Malvamill',
  cityRegion: 'Indore, Madhya Pradesh',
  email: 'prashukjainn3@gmail.com',
  phoneDisplay: '+91 9109323622',
  phoneHref: 'tel:+919109323622',
  whatsappNumber: '919109323622',
  whatsappHref:
    'https://wa.me/919109323622?text=Hello%20Aadhinath%20Collection%2C%20I%20would%20like%20to%20inquire%20about%20your%20home%20furnishings.',
  hours: '10:00 AM – 10:00 PM (Monday – Sunday)',
  socialHandles: [
    { platform: 'WhatsApp', status: '+91 9109323622', href: 'https://wa.me/919109323622' },
    { platform: 'Instagram', status: 'Official Handle Coming Soon', href: undefined },
    { platform: 'Pinterest', status: 'Lookbook Coming Soon', href: undefined },
  ],
};

export const CONTACT_PLACEHOLDERS = STORE_CONTACT;
