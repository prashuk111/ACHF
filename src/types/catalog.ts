export type CategorySlug = string;

export interface Category {
  id: string;
  slug: CategorySlug;
  name: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  displayOrder: number;
  featured: boolean;
}

export interface ProductVariant {
  id: string;
  label: string;
  dimensions?: string;
  colorName?: string;
  colorHex?: string;
  priceInr: number;
  originalPriceInr?: number;
}

export interface Product {
  id: string;
  sku: string;
  slug: string;
  name: string;
  categorySlug: CategorySlug;
  collectionTag?: string;
  shortDescription: string;
  editorialNotes: string;
  material: string;
  careInstructions: string;
  priceInr: number;
  originalPriceInr?: number;
  discountLabel?: string;
  image: string;
  gallery?: string[];
  imageAlt: string;
  variants: ProductVariant[];
  featured: boolean;
  isDemonstration: boolean;
}

export interface CatalogFilter {
  categorySlug?: CategorySlug;
  collectionTag?: string;
  searchQuery?: string;
  featuredOnly?: boolean;
  sortBy?: 'featured' | 'price-asc' | 'price-desc' | 'name-asc';
}

