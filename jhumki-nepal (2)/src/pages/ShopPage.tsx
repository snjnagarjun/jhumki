import { useEffect, useMemo, useState } from 'react';
import { ChevronDown, Search, SlidersHorizontal, X } from 'lucide-react';
import type {
  AppRoute,
  CategorySlug,
  FilterState,
  SortOption,
} from '../types/store';
import { CATEGORIES, CATEGORY_LABELS, PRODUCTS } from '../data/catalog';
import { filterAndSortProducts, formatNPR } from '../utils/storeLogic';
import { usePageSEO } from '../utils/seo';
import { ProductCard } from '../components/ProductCard';

interface ShopPageProps {
  initialCategory?: CategorySlug | 'all';
  initialQuery?: string;
  onNavigate: (route: AppRoute) => void;
  onSyncUrl: (category: CategorySlug | 'all', query: string) => void;
}

const PRICE_PRESETS: Array<{
  label: string;
  min: number | null;
  max: number | null;
}> = [
  { label: 'All prices', min: null, max: null },
  { label: 'Under NPR 3,000', min: null, max: 3000 },
  { label: 'NPR 3,000 – NPR 6,000', min: 3000, max: 6000 },
  { label: 'Above NPR 6,000', min: 6000, max: null },
];

export function ShopPage({
  initialCategory = 'all',
  initialQuery = '',
  onNavigate,
  onSyncUrl,
}: ShopPageProps) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<CategorySlug | 'all'>(initialCategory);
  const [minPriceInput, setMinPriceInput] = useState('');
  const [maxPriceInput, setMaxPriceInput] = useState('');
  const [sort, setSort] = useState<SortOption>('newest');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Sync if user navigates via category links while already on /shop
  useEffect(() => {
    setCategory(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  const minPrice = minPriceInput.trim() === '' ? null : Number(minPriceInput);
  const maxPrice = maxPriceInput.trim() === '' ? null : Number(maxPriceInput);

  const filterState: FilterState = useMemo(
    () => ({
      query,
      category,
      minPrice: minPrice !== null && !Number.isNaN(minPrice) ? minPrice : null,
      maxPrice: maxPrice !== null && !Number.isNaN(maxPrice) ? maxPrice : null,
      sort,
    }),
    [query, category, minPrice, maxPrice, sort]
  );

  const filteredProducts = useMemo(
    () => filterAndSortProducts(PRODUCTS, filterState),
    [filterState]
  );

  const activeFilterCount =
    (category !== 'all' ? 1 : 0) +
    (filterState.minPrice !== null || filterState.maxPrice !== null ? 1 : 0) +
    (query.trim().length > 0 ? 1 : 0);

  const pageTitle =
    category === 'all'
      ? "Shop Women's Clothing, Jewellery, Bags & Footwear — Jhumki Nepal"
      : `${CATEGORY_LABELS[category]} — Shop Jhumki Nepal`;

  const pageDescription =
    category === 'all'
      ? "Browse Jhumki Nepal's full collection of women's clothing, antique gold jhumkas, embroidered potli bags, suede juttis, and pashmina accessories. All prices in NPR."
      : `Explore curated Nepali ${CATEGORY_LABELS[category].toLowerCase()} by Jhumki Nepal. Prices in NPR with nationwide delivery across Nepal.`;

  usePageSEO({
    title: pageTitle,
    description: pageDescription,
    path: category === 'all' ? '/shop' : `/shop?category=${category}`,
    ogType: 'website',
  });

  const handleSelectCategory = (next: CategorySlug | 'all') => {
    setCategory(next);
    onSyncUrl(next, query);
  };

  const handleQueryChange = (nextQuery: string) => {
    setQuery(nextQuery);
    onSyncUrl(category, nextQuery);
  };

  const handleSelectPricePreset = (min: number | null, max: number | null) => {
    setMinPriceInput(min !== null ? String(min) : '');
    setMaxPriceInput(max !== null ? String(max) : '');
  };

  const handleResetFilters = () => {
    setQuery('');
    setCategory('all');
    setMinPriceInput('');
    setMaxPriceInput('');
    setSort('newest');
    onSyncUrl('all', '');
  };

  const isPresetActive = (min: number | null, max: number | null) =>
    filterState.minPrice === min && filterState.maxPrice === max;

  const renderFilterSections = (idPrefix: string) => (
    <div className="space-y-8">
      {/* Categories */}
      <div>
        <h2 className="font-sans text-xs font-semibold tracking-[0.1em] text-[#645855]">
          Category
        </h2>
        <div className="mt-3 flex flex-col gap-1">
          <button
            type="button"
            onClick={() => handleSelectCategory('all')}
            aria-pressed={category === 'all'}
            className={`flex min-h-[40px] items-center justify-between rounded-lg px-3 text-left text-sm transition-colors ${
              category === 'all'
                ? 'bg-[#F6E5E7] font-semibold text-[#9E4455]'
                : 'text-[#261F1E] hover:bg-[#F2EBE0]'
            }`}
          >
            <span>All Categories</span>
            <span className="text-xs tabular-nums text-[#645855]">
              {PRODUCTS.length}
            </span>
          </button>

          {CATEGORIES.map((cat) => {
            const count = PRODUCTS.filter((p) => p.category === cat.slug).length;
            const active = category === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => handleSelectCategory(cat.slug)}
                aria-pressed={active}
                className={`flex min-h-[40px] items-center justify-between rounded-lg px-3 text-left text-sm transition-colors ${
                  active
                    ? 'bg-[#F6E5E7] font-semibold text-[#9E4455]'
                    : 'text-[#261F1E] hover:bg-[#F2EBE0]'
                }`}
              >
                <span>{cat.name}</span>
                <span className="text-xs tabular-nums text-[#645855]">
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Price range in NPR */}
      <div className="border-t border-[#E6DDD0] pt-6">
        <h2 className="font-sans text-xs font-semibold tracking-[0.1em] text-[#645855]">
          Price Range (NPR)
        </h2>
        <div className="mt-3 flex flex-col gap-1">
          {PRICE_PRESETS.map((preset) => {
            const active = isPresetActive(preset.min, preset.max);
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => handleSelectPricePreset(preset.min, preset.max)}
                aria-pressed={active}
                className={`flex min-h-[40px] items-center rounded-lg px-3 text-left text-sm transition-colors ${
                  active
                    ? 'bg-[#F6E5E7] font-semibold text-[#9E4455]'
                    : 'text-[#261F1E] hover:bg-[#F2EBE0]'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <div>
            <label
              htmlFor={`${idPrefix}-min-price`}
              className="block text-xs text-[#645855]"
            >
              Min (NPR)
            </label>
            <input
              id={`${idPrefix}-min-price`}
              type="number"
              min={0}
              step={100}
              inputMode="numeric"
              placeholder="1000"
              value={minPriceInput}
              onChange={(e) => setMinPriceInput(e.target.value)}
              className="mt-1 h-10 w-full rounded-lg border border-[#E6DDD0] bg-white px-3 text-sm tabular-nums text-[#261F1E] placeholder:text-[#645855]/50 focus:border-[#9E4455] focus:outline-none"
            />
          </div>
          <div>
            <label
              htmlFor={`${idPrefix}-max-price`}
              className="block text-xs text-[#645855]"
            >
              Max (NPR)
            </label>
            <input
              id={`${idPrefix}-max-price`}
              type="number"
              min={0}
              step={100}
              inputMode="numeric"
              placeholder="12000"
              value={maxPriceInput}
              onChange={(e) => setMaxPriceInput(e.target.value)}
              className="mt-1 h-10 w-full rounded-lg border border-[#E6DDD0] bg-white px-3 text-sm tabular-nums text-[#261F1E] placeholder:text-[#645855]/50 focus:border-[#9E4455] focus:outline-none"
            />
          </div>
        </div>
      </div>

      {activeFilterCount > 0 && (
        <button
          type="button"
          onClick={handleResetFilters}
          className="inline-flex h-10 w-full items-center justify-center rounded-lg border border-[#E6DDD0] bg-white px-4 text-xs font-medium text-[#261F1E] transition-colors hover:bg-[#F2EBE0]"
        >
          Clear all filters
        </button>
      )}
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Page header */}
      <div className="border-b border-[#E6DDD0] pb-8">
        <p className="text-xs font-medium tracking-[0.12em] text-[#9E4455]">
          Jhumki Nepal Boutique
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold text-[#261F1E] sm:text-5xl">
          {category === 'all' ? 'Shop the Collection' : CATEGORY_LABELS[category]}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#645855] sm:text-base">
          {category === 'all'
            ? 'Every piece is priced in Nepalese Rupees (NPR) and crafted in small batches for lasting elegance.'
            : CATEGORIES.find((c) => c.slug === category)?.description}
        </p>
      </div>

      {/* Search & Sort Toolbar */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-md">
          <label htmlFor="shop-search-input" className="sr-only">
            Search products
          </label>
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#645855]"
            aria-hidden="true"
          />
          <input
            id="shop-search-input"
            type="search"
            value={query}
            onChange={(e) => handleQueryChange(e.target.value)}
            placeholder="Search kurtas, jhumkas, potlis, pashmina..."
            className="h-11 w-full rounded-full border border-[#E6DDD0] bg-white pl-10 pr-10 text-sm text-[#261F1E] placeholder:text-[#645855]/70 focus:border-[#9E4455] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => handleQueryChange('')}
              aria-label="Clear search query"
              className="absolute right-2 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-[#645855] hover:bg-[#F2EBE0]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-3">
          {/* Mobile Filter Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full border border-[#E6DDD0] bg-white px-4 text-sm font-medium text-[#261F1E] whitespace-nowrap transition-colors hover:bg-[#F2EBE0] lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4 text-[#9E4455]" aria-hidden="true" />
            <span>
              Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
            </span>
          </button>

          {/* Sort Select */}
          <div className="flex flex-1 items-center gap-2 sm:flex-initial">
            <label
              htmlFor="shop-sort-select"
              className="hidden text-xs font-medium text-[#645855] sm:inline whitespace-nowrap"
            >
              Sort by
            </label>
            <div className="relative w-full sm:w-auto">
              <select
                id="shop-sort-select"
                aria-label="Sort products"
                value={sort}
                onChange={(e) => setSort(e.target.value as SortOption)}
                className="h-11 w-full appearance-none rounded-full border border-[#E6DDD0] bg-white pl-4 pr-10 text-sm text-[#261F1E] focus:border-[#9E4455] focus:outline-none sm:w-auto"
              >
                <option value="newest">Newest First</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#645855]"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Quick Category Strip */}
      <div
        aria-label="Quick category filter"
        className="mt-4 flex gap-2 overflow-x-auto pb-1 lg:hidden"
      >
        <button
          type="button"
          onClick={() => handleSelectCategory('all')}
          aria-pressed={category === 'all'}
          className={`h-10 rounded-full px-4 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
            category === 'all'
              ? 'bg-[#261F1E] text-[#FAF6F0]'
              : 'border border-[#E6DDD0] bg-white text-[#261F1E]'
          }`}
        >
          All
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat.slug}
            type="button"
            onClick={() => handleSelectCategory(cat.slug)}
            aria-pressed={category === cat.slug}
            className={`h-10 rounded-full px-4 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
              category === cat.slug
                ? 'bg-[#261F1E] text-[#FAF6F0]'
                : 'border border-[#E6DDD0] bg-white text-[#261F1E]'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Main Content Layout */}
      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Desktop Sidebar Filters */}
        <aside
          aria-label="Product filters"
          className="hidden lg:col-span-3 lg:block"
        >
          <div className="sticky top-24 rounded-2xl border border-[#E6DDD0] bg-[#F2EBE0]/45 p-6">
            {renderFilterSections('desktop')}
          </div>
        </aside>

        {/* Product Grid */}
        <div className="lg:col-span-9">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#645855]">
            <p className="tabular-nums">
              Showing <strong className="font-semibold text-[#261F1E]">{filteredProducts.length}</strong>{' '}
              {filteredProducts.length === 1 ? 'piece' : 'pieces'}
              {filterState.minPrice !== null || filterState.maxPrice !== null
                ? ` · ${
                    filterState.minPrice !== null
                      ? formatNPR(filterState.minPrice)
                      : 'NPR 0'
                  } – ${
                    filterState.maxPrice !== null
                      ? formatNPR(filterState.maxPrice)
                      : 'Any'
                  }`
                : ''}
            </p>
            {activeFilterCount > 0 && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="font-medium text-[#9E4455] underline underline-offset-4 hover:text-[#833544]"
              >
                Reset filters
              </button>
            )}
          </div>

          {filteredProducts.length === 0 ? (
            <div className="rounded-2xl border border-[#E6DDD0] bg-[#F2EBE0]/50 px-6 py-16 text-center">
              <h2 className="font-display text-2xl font-medium text-[#261F1E]">
                No pieces match your current filters
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-[#645855]">
                Try broadening your NPR price range, switching categories, or
                clearing your search term.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-6 inline-flex h-11 items-center rounded-full bg-[#9E4455] px-6 text-sm font-medium text-white transition-colors hover:bg-[#833544]"
              >
                Reset all filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 md:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onNavigate={onNavigate}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Slide-Over Filter Drawer */}
      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Filter products"
        >
          <button
            type="button"
            aria-label="Close filters backdrop"
            onClick={() => setMobileFiltersOpen(false)}
            className="fixed inset-0 bg-[#261F1E]/45 backdrop-blur-[1px]"
          />
          <div className="relative z-10 flex h-full w-full max-w-sm flex-col bg-[#FAF6F0] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E6DDD0] px-5 py-4">
              <h2 className="font-display text-2xl font-semibold text-[#261F1E]">
                Filter Collection
              </h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filter drawer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#261F1E] hover:bg-[#F2EBE0]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-5">
              {renderFilterSections('mobile')}
            </div>

            <div className="border-t border-[#E6DDD0] bg-[#F2EBE0]/60 px-5 py-4">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="inline-flex h-12 w-full items-center justify-center rounded-full bg-[#9E4455] px-6 text-sm font-medium text-white transition-colors hover:bg-[#833544]"
              >
                Show {filteredProducts.length}{' '}
                {filteredProducts.length === 1 ? 'Product' : 'Products'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
