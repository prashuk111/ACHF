import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useModalReveal } from '../../hooks/useOverlayMotion';
import { useStore } from '../../hooks/useStore';
import { catalogService } from '../../services/catalogService';
import { formatInr } from '../../utils/formatCurrency';

export function SearchModal() {
  const { isSearchOpen, closeSearch } = useStore();
  const [query, setQuery] = useState('');
  const backdropRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useModalReveal(isSearchOpen, backdropRef, dialogRef);

  const categories = useMemo(() => catalogService.getCategories(), []);

  const results = useMemo(() => {
    if (!query.trim()) {
      return catalogService.getFeaturedProducts().slice(0, 4);
    }
    return catalogService.getProducts({ searchQuery: query }).slice(0, 6);
  }, [query]);

  useEffect(() => {
    if (!isSearchOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeSearch();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchOpen, closeSearch]);

  if (!isSearchOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    closeSearch();
    navigate(query.trim() ? `/shop?q=${encodeURIComponent(query.trim())}` : '/shop');
  };

  return (
    <div
      ref={backdropRef}
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#282622]/55 backdrop-blur-xs pt-16 sm:pt-24 px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Search Aadhinath Collection"
      onClick={closeSearch}
    >
      <div
        ref={dialogRef}
        className="w-full max-w-3xl bg-[#F8F6F1] border border-[#D8C8B5] shadow-2xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#282622]/15 pb-4">
          <form onSubmit={handleSubmit} className="flex flex-1 items-center gap-3">
            <Search className="h-5 w-5 text-[#AE9061] shrink-0" />
            <input
              type="search"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search curtains, bedsheets, rugs, towels, cushions..."
              className="w-full bg-transparent text-[1rem] text-[#282622] placeholder:text-[#6F695F] focus:outline-none"
              aria-label="Search demonstration catalogue"
            />
          </form>
          <button
            type="button"
            onClick={closeSearch}
            className="ml-4 p-1.5 text-[#57524A] hover:text-[#282622] cursor-pointer"
            aria-label="Close search"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Category shortcuts */}
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="text-[0.7rem] tracking-[0.18em] uppercase text-[#6F695F] mr-1">
            Categories:
          </span>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                closeSearch();
                navigate(`/shop?category=${cat.slug}`);
              }}
              className="border border-[#D2C0A8] bg-[#FFFFFF]/60 px-3 py-1 text-[0.75rem] text-[#282622] hover:border-[#AE9061] hover:bg-[#E8DDCC]/50 cursor-pointer"
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Results */}
        <div className="mt-6">
          <div className="flex items-center justify-between mb-3">
            <p className="text-[0.7rem] tracking-[0.18em] uppercase text-[#6F695F]">
              {query.trim() ? `Results (${results.length})` : 'Featured Demonstration Pieces'}
            </p>
            <button
              type="button"
              onClick={handleSubmit}
              className="inline-flex items-center gap-1.5 text-[0.75rem] tracking-[0.14em] uppercase text-[#AE9061] hover:text-[#282622] cursor-pointer"
            >
              View All in Shop
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {results.length === 0 ? (
            <div className="py-10 text-center border border-dashed border-[#D2C0A8]">
              <p className="text-[0.95rem] text-[#57524A]">
                No demonstration pieces matched &ldquo;{query}&rdquo;.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[52vh] overflow-y-auto pr-1">
              {results.map((product) => (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => {
                    closeSearch();
                    navigate(`/product/${product.slug}`);
                  }}
                  className="flex items-center gap-4 border border-[#282622]/10 bg-[#FFFFFF] p-2.5 text-left hover:border-[#AE9061] transition-colors cursor-pointer"
                >
                  <img
                    src={product.image}
                    alt={product.imageAlt}
                    className="h-20 w-16 rounded-[var(--radius-image-sm)] object-cover shrink-0 bg-[#EFE9DF]"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[0.65rem] tracking-[0.16em] uppercase text-[#AE9061]">
                      Demo • {product.categorySlug.replace('-', ' ')}
                    </p>
                    <p className="mt-0.5 font-serif text-[1.05rem] text-[#282622] truncate">
                      {product.name}
                    </p>
                    <p className="mt-1 text-[0.82rem] font-medium text-[#282622]">
                      {formatInr(product.priceInr)}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
