import type { Product } from '../../types/catalog';
import { ProductCard } from './ProductCard';

interface ProductGridProps {
  products: Product[];
  emptyMessage?: string;
}

export function ProductGrid({
  products,
  emptyMessage = 'No demonstration pieces matched your current selection.',
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="border-y border-[#292722]/12 py-16 text-center">
        <p className="font-serif text-[1.5rem] text-[#292722]">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
