import { CATEGORIES } from '../data/categories';
import { PRODUCTS } from '../data/products';
import type { CatalogFilter, Category, CategorySlug, Product } from '../types/catalog';

/**
 * Catalog repository abstraction.
 * Currently backed by local demonstration arrays; designed to swap cleanly
 * to Spring Boot + PostgreSQL REST endpoints via VITE_API_BASE_URL in Phase 2.
 */
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL as string | undefined;

export const catalogService = {
  isRemoteConnected(): boolean {
    return Boolean(API_BASE_URL);
  },

  getCategories(): Category[] {
    return [...CATEGORIES].sort((a, b) => a.displayOrder - b.displayOrder);
  },

  getCategoryBySlug(slug: CategorySlug): Category | undefined {
    return CATEGORIES.find((category) => category.slug === slug);
  },

  getProducts(filter: CatalogFilter = {}): Product[] {
    let result = [...PRODUCTS];

    if (filter.categorySlug) {
      result = result.filter((p) => p.categorySlug === filter.categorySlug);
    }

    if (filter.collectionTag) {
      result = result.filter((p) => p.collectionTag === filter.collectionTag);
    }

    if (filter.featuredOnly) {
      result = result.filter((p) => p.featured);
    }

    if (filter.searchQuery && filter.searchQuery.trim().length > 0) {
      const q = filter.searchQuery.trim().toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.material.toLowerCase().includes(q) ||
          p.categorySlug.toLowerCase().includes(q)
      );
    }

    switch (filter.sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.priceInr - b.priceInr);
        break;
      case 'price-desc':
        result.sort((a, b) => b.priceInr - a.priceInr);
        break;
      case 'name-asc':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'featured':
      default:
        result.sort((a, b) => Number(b.featured) - Number(a.featured));
        break;
    }

    return result;
  },

  getFeaturedProducts(): Product[] {
    return this.getProducts({ featuredOnly: true });
  },

  getProductById(id: string): Product | undefined {
    return PRODUCTS.find((p) => p.id === id);
  },

  getProductBySlug(slug: string): Product | undefined {
    return PRODUCTS.find((p) => p.slug === slug);
  },

  getRelatedProducts(product: Product, limit = 3): Product[] {
    const sameCategory = PRODUCTS.filter(
      (p) => p.id !== product.id && p.categorySlug === product.categorySlug
    );
    const others = PRODUCTS.filter(
      (p) => p.id !== product.id && p.categorySlug !== product.categorySlug
    );
    return [...sameCategory, ...others].slice(0, limit);
  },
};

