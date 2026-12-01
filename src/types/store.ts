import type { Product, ProductVariant } from './catalog';

export interface BagItem {
  productId: string;
  variantId: string;
  product: Product;
  variant: ProductVariant;
  quantity: number;
}

export interface StoreContextValue {
  wishlistIds: string[];
  bagItems: BagItem[];
  wishlistCount: number;
  bagCount: number;
  bagSubtotalInr: number;
  isSearchOpen: boolean;
  isWishlistOpen: boolean;
  isBagOpen: boolean;
  quickViewProduct: Product | null;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  addToBag: (product: Product, variant: ProductVariant, quantity?: number) => void;
  updateBagQuantity: (productId: string, variantId: string, quantity: number) => void;
  removeFromBag: (productId: string, variantId: string) => void;
  clearBag: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  openWishlist: () => void;
  closeWishlist: () => void;
  openBag: () => void;
  closeBag: () => void;
  openQuickView: (product: Product) => void;
  closeQuickView: () => void;
}

