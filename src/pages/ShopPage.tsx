import { useMemo, useRef } from 'react';
import { Search, X } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { ProductGrid } from '../components/products/ProductGrid';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useScrollReveal } from '../hooks/useGsapAnimations';
import { catalogService } from '../services/catalogService';
import '../styles/shop.css';
import type { CatalogFilter } from '../types/catalog';

export function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const pageRef = useRef<HTMLDivElement>(null);
  useScrollReveal(pageRef, 'product-stagger');

  const activeCategorySlug = searchParams.get('category') || '';
  const activeCollection = searchParams.get('collection') || '';
  const searchQuery = searchParams.get('q') || '';
  const sortBy = (searchParams.get('sort') as CatalogFilter['sortBy']) || 'featured';

  const categories = useMemo(() => catalogService.getCategories(), []);
  const activeCategory = useMemo(
    () => (activeCategorySlug ? catalogService.getCategoryBySlug(activeCategorySlug) : undefined),
    [activeCategorySlug]
  );

  useDocumentTitle(
    activeCategory
      ? `${activeCategory.name} — Aadhinath Collection`
      : 'Shop Collection — Aadhinath Collection'
  );

  const products = useMemo(
    () =>
      catalogService.getProducts({
        categorySlug: activeCategorySlug || undefined,
        collectionTag: activeCollection || undefined,
        searchQuery: searchQuery || undefined,
        sortBy,
      }),
    [activeCategorySlug, activeCollection, searchQuery, sortBy]
  );

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (value) {
      next.set(key, value);
    } else {
      next.delete(key);
    }
    setSearchParams(next);
  };

  const clearAllFilters = () => {
    setSearchParams(new URLSearchParams());
  };

  const pageTitle = activeCategory
    ? activeCategory.name
    : activeCollection === 'quiet-linen'
      ? 'The Quiet Linen & Cotton Edit'
      : 'All Furnishings';

  const pageDescription = activeCategory
    ? activeCategory.description
    : 'Curtains, bedsheets, carpets & rugs, towels, blankets, and cushion covers. Demonstration catalogue with indicative INR pricing.';

  return (
    <div ref={pageRef} className="bg-[#F8F6F1] pb-24">
      {/* Editorial Category Header */}
      <section className="border-b border-[#292722]/10 bg-[#EFE9DF]/45 py-14 sm:py-20">
        <div className="section-header-group ac-container">
          <p className="ac-eyebrow mb-3">Aadhinath Collection • Demonstration Catalogue</p>
          <h1 className="font-serif text-[2.45rem] leading-tight font-normal text-[#292722] sm:text-[3.3rem]">
            {pageTitle}
          </h1>
          <p className="mt-3 max-w-2xl text-[0.96rem] leading-relaxed text-[#524E46]">
            {pageDescription}
          </p>
        </div>
      </section>

      {/* Restrained Filter & Sort Bar */}
      <section className="ac-container pt-10">
        <div className="flex flex-col gap-6 border-b border-[#292722]/12 pb-6 lg:flex-row lg:items-center lg:justify-between">
          {/* Minimal Typographic Category Tabs */}
          <div
            className="flex flex-wrap items-center gap-x-6 gap-y-3"
            role="group"
            aria-label="Filter by category"
          >
            <button
              type="button"
              onClick={() => updateParam('category', '')}
              className={`pb-1 text-[0.74rem] tracking-[0.18em] uppercase transition-colors border-b cursor-pointer ${
                !activeCategorySlug
                  ? 'border-[#292722] text-[#292722] font-medium'
                  : 'border-transparent text-[#756F65] hover:text-[#292722]'
              }`}
            >
              All ({catalogService.getProducts().length})
            </button>
            {categories.map((cat) => {
              const active = activeCategorySlug === cat.slug;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => updateParam('category', cat.slug)}
                  className={`pb-1 text-[0.74rem] tracking-[0.18em] uppercase transition-colors border-b cursor-pointer ${
                    active
                      ? 'border-[#292722] text-[#292722] font-medium'
                      : 'border-transparent text-[#756F65] hover:text-[#292722]'
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>

          {/* Search & Sort Controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <div className="relative flex items-center border-b border-[#292722]/25 pb-1.5">
              <Search className="h-4 w-4 text-[#756F65] mr-2 shrink-0" strokeWidth={1.5} />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => updateParam('q', e.target.value)}
                placeholder="Filter by keyword"
                aria-label="Filter products by keyword"
                className="w-full sm:w-44 bg-transparent text-[0.86rem] text-[#292722] placeholder:text-[#756F65] focus:outline-none"
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) => updateParam('sort', e.target.value)}
              aria-label="Sort products"
              className="border-b border-[#292722]/25 bg-transparent pb-1.5 pr-4 text-[0.84rem] text-[#292722] focus:border-[#A58A60] focus:outline-none cursor-pointer"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name-asc">Name: A – Z</option>
            </select>
          </div>
        </div>

        {(activeCategorySlug || activeCollection || searchQuery) && (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-[0.8rem] text-[#524E46]">
            <p>
              Showing <strong className="font-medium text-[#292722]">{products.length}</strong>{' '}
              {products.length === 1 ? 'piece' : 'pieces'}
              {activeCollection ? ` in ${activeCollection}` : ''}
            </p>
            <button
              type="button"
              onClick={clearAllFilters}
              className="inline-flex items-center gap-1 text-[0.72rem] tracking-[0.16em] uppercase text-[#A58A60] hover:text-[#292722] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
              Reset Filters
            </button>
          </div>
        )}

        <div className="mt-10">
          <ProductGrid products={products} />
        </div>
      </section>
    </div>
  );
}
