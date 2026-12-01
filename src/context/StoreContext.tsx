import { useCallback, useMemo, useState, type ReactNode } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { Product, ProductVariant } from '../types/catalog';
import type { BagItem, StoreContextValue } from '../types/store';
import { StoreContext } from './storeContextInstance';

export function StoreProvider({ children }: { children: ReactNode }) {
  const [wishlistIds, setWishlistIds] = useLocalStorage<string[]>('ac_demo_wishlist', []);
  const [bagItems, setBagItems] = useLocalStorage<BagItem[]>('ac_demo_bag', []);

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const toggleWishlist = useCallback(
    (productId: string) => {
      setWishlistIds((prev) =>
        prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
      );
    },
    [setWishlistIds]
  );

  const isWishlisted = useCallback(
    (productId: string) => wishlistIds.includes(productId),
    [wishlistIds]
  );

  const addToBag = useCallback(
    (product: Product, variant: ProductVariant, quantity = 1) => {
      setBagItems((prev) => {
        const existingIndex = prev.findIndex(
          (item) => item.productId === product.id && item.variantId === variant.id
        );
        if (existingIndex >= 0) {
          const updated = [...prev];
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: updated[existingIndex].quantity + quantity,
          };
          return updated;
        }
        return [
          ...prev,
          {
            productId: product.id,
            variantId: variant.id,
            product,
            variant,
            quantity,
          },
        ];
      });
    },
    [setBagItems]
  );

  const updateBagQuantity = useCallback(
    (productId: string, variantId: string, quantity: number) => {
      setBagItems((prev) => {
        if (quantity <= 0) {
          return prev.filter(
            (item) => !(item.productId === productId && item.variantId === variantId)
          );
        }
        return prev.map((item) =>
          item.productId === productId && item.variantId === variantId
            ? { ...item, quantity }
            : item
        );
      });
    },
    [setBagItems]
  );

  const removeFromBag = useCallback(
    (productId: string, variantId: string) => {
      setBagItems((prev) =>
        prev.filter((item) => !(item.productId === productId && item.variantId === variantId))
      );
    },
    [setBagItems]
  );

  const clearBag = useCallback(() => {
    setBagItems([]);
  }, [setBagItems]);

  const bagCount = useMemo(
    () => bagItems.reduce((sum, item) => sum + item.quantity, 0),
    [bagItems]
  );

  const bagSubtotalInr = useMemo(
    () => bagItems.reduce((sum, item) => sum + item.variant.priceInr * item.quantity, 0),
    [bagItems]
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      wishlistIds,
      bagItems,
      wishlistCount: wishlistIds.length,
      bagCount,
      bagSubtotalInr,
      isSearchOpen,
      isWishlistOpen,
      isBagOpen,
      quickViewProduct,
      toggleWishlist,
      isWishlisted,
      addToBag,
      updateBagQuantity,
      removeFromBag,
      clearBag,
      openSearch: () => setIsSearchOpen(true),
      closeSearch: () => setIsSearchOpen(false),
      openWishlist: () => setIsWishlistOpen(true),
      closeWishlist: () => setIsWishlistOpen(false),
      openBag: () => setIsBagOpen(true),
      closeBag: () => setIsBagOpen(false),
      openQuickView: (product) => setQuickViewProduct(product),
      closeQuickView: () => setQuickViewProduct(null),
    }),
    [
      wishlistIds,
      bagItems,
      bagCount,
      bagSubtotalInr,
      isSearchOpen,
      isWishlistOpen,
      isBagOpen,
      quickViewProduct,
      toggleWishlist,
      isWishlisted,
      addToBag,
      updateBagQuantity,
      removeFromBag,
      clearBag,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}
