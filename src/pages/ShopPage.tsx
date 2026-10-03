import React, { useState, useMemo, useEffect } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { products } from '../data/products';
import { FilterState, SortOption } from '../types';
import { initialFilterState, filterAndSortProducts } from '../utils/filters';
import { ProductGrid } from '../components/Product/ProductGrid';
import { FilterSidebar } from '../components/Filters/FilterSidebar';
import { FilterDrawer } from '../components/Filters/FilterDrawer';
import { SortMenu } from '../components/Filters/SortMenu';
import { Breadcrumb } from '../components/Common/Breadcrumb';
import { SlidersHorizontal, X, RotateCcw } from 'lucide-react';
import { toPersianDigits } from '../utils/formatPrice';

export const ShopPage: React.FC = () => {
  const { currentRoute, isFilterDrawerOpen, setIsFilterDrawerOpen } = useNavigation();

  // Initialize filters with any route override
  const [filters, setFilters] = useState<FilterState>(() => {
    if (currentRoute.name === 'shop' && currentRoute.filterOverride) {
      return { ...initialFilterState, ...currentRoute.filterOverride };
    }
    return initialFilterState;
  });

  // Sync if route changes
  useEffect(() => {
    if (currentRoute.name === 'shop' && currentRoute.filterOverride) {
      setFilters((prev) => ({ ...prev, ...currentRoute.filterOverride }));
    }
  }, [currentRoute]);

  const filteredProducts = useMemo(() => {
    return filterAndSortProducts(products, filters);
  }, [filters]);

  const handleResetFilters = () => {
    setFilters(initialFilterState);
  };

  const hasActiveFilters =
    filters.category !== 'all' ||
    filters.skinType !== 'all' ||
    filters.skinConcern !== 'all' ||
    filters.ingredient !== 'all' ||
    filters.onlyInStock ||
    filters.onlyDiscounted ||
    Boolean(filters.searchQuery);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Breadcrumb */}
      <Breadcrumb items={[{ label: 'فروشگاه محصولات' }]} />

      {/* Header Banner */}
      <div className="bg-[#F5EFEB] rounded-3xl p-6 sm:p-10 border border-[#E8E2DA]">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#202224] tracking-tight">
          فروشگاه محصولات لومی
        </h1>
        <p className="text-xs sm:text-sm text-[#68645E] mt-2 font-persian max-w-xl leading-relaxed">
          فرمول‌های مینیمال و تاییدشده برای روتینی آرامش‌بخش، آگاهانه و سازگار با نیازهای پوست.
        </p>
      </div>

      {/* Controls Bar: Mobile Filter Button, Count & Sort */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
        <div className="flex items-center justify-between sm:justify-start gap-3">
          {/* Mobile Filter Button */}
          <button
            onClick={() => setIsFilterDrawerOpen(true)}
            className="lg:hidden flex items-center gap-2 bg-[#FAF8F5] border border-[#E8E2DA] hover:border-[#202224] text-[#202224] text-xs font-semibold px-4 py-2.5 rounded-xl cursor-pointer"
          >
            <SlidersHorizontal className="w-4 h-4 text-[#68645E]" />
            <span>فیلترها</span>
            {hasActiveFilters && (
              <span className="w-2 h-2 rounded-full bg-[#D4A396]" />
            )}
          </button>

          <span className="text-xs text-[#8F8B85] font-persian">
            نمایش <span className="font-semibold text-[#202224]">{toPersianDigits(filteredProducts.length)}</span> محصول
          </span>
        </div>

        {/* Sort Menu */}
        <SortMenu
          currentSort={filters.sort}
          onSortChange={(sort: SortOption) => setFilters({ ...filters, sort })}
        />
      </div>

      {/* Active Filter Chips */}
      {hasActiveFilters && (
        <div className="flex flex-wrap items-center gap-2 text-xs pt-1">
          <span className="text-[#8F8B85]">فیلترهای فعال:</span>

          {filters.category !== 'all' && (
            <span className="inline-flex items-center gap-1 bg-[#F5EFEB] text-[#202224] px-2.5 py-1 rounded-lg border border-[#E8E2DA]">
              <span>دسته: {filters.category}</span>
              <button onClick={() => setFilters({ ...filters, category: 'all' })} className="p-0.5 hover:text-[#B87063]">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          {filters.skinType !== 'all' && (
            <span className="inline-flex items-center gap-1 bg-[#F5EFEB] text-[#202224] px-2.5 py-1 rounded-lg border border-[#E8E2DA]">
              <span>پوست: {filters.skinType}</span>
              <button onClick={() => setFilters({ ...filters, skinType: 'all' })} className="p-0.5 hover:text-[#B87063]">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          {filters.skinConcern !== 'all' && (
            <span className="inline-flex items-center gap-1 bg-[#F5EFEB] text-[#202224] px-2.5 py-1 rounded-lg border border-[#E8E2DA]">
              <span>نیاز: {filters.skinConcern}</span>
              <button onClick={() => setFilters({ ...filters, skinConcern: 'all' })} className="p-0.5 hover:text-[#B87063]">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          {filters.ingredient !== 'all' && (
            <span className="inline-flex items-center gap-1 bg-[#F5EFEB] text-[#202224] px-2.5 py-1 rounded-lg border border-[#E8E2DA]">
              <span>ترکیب: {filters.ingredient}</span>
              <button onClick={() => setFilters({ ...filters, ingredient: 'all' })} className="p-0.5 hover:text-[#B87063]">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          {filters.onlyInStock && (
            <span className="inline-flex items-center gap-1 bg-[#F5EFEB] text-[#202224] px-2.5 py-1 rounded-lg border border-[#E8E2DA]">
              <span>فقط موجود</span>
              <button onClick={() => setFilters({ ...filters, onlyInStock: false })} className="p-0.5 hover:text-[#B87063]">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          {filters.onlyDiscounted && (
            <span className="inline-flex items-center gap-1 bg-[#F5EFEB] text-[#202224] px-2.5 py-1 rounded-lg border border-[#E8E2DA]">
              <span>تخفیف‌دار</span>
              <button onClick={() => setFilters({ ...filters, onlyDiscounted: false })} className="p-0.5 hover:text-[#B87063]">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          {filters.searchQuery && (
            <span className="inline-flex items-center gap-1 bg-[#F5EFEB] text-[#202224] px-2.5 py-1 rounded-lg border border-[#E8E2DA]">
              <span>جستجو: «{filters.searchQuery}»</span>
              <button onClick={() => setFilters({ ...filters, searchQuery: '' })} className="p-0.5 hover:text-[#B87063]">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          <button
            onClick={handleResetFilters}
            className="text-xs text-[#8F8B85] hover:text-[#202224] underline mr-2"
          >
            پاک کردن همه
          </button>
        </div>
      )}

      {/* Main Grid + Sidebar Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        {/* Desktop Sidebar */}
        <div className="hidden lg:block lg:col-span-1 sticky top-28">
          <FilterSidebar
            filters={filters}
            onChange={setFilters}
            onReset={handleResetFilters}
          />
        </div>

        {/* Products Grid */}
        <div className="lg:col-span-3">
          <ProductGrid
            products={filteredProducts}
            columns={3}
            emptyMessage="محصولی مطابق فیلترهای انتخابی شما یافت نشد."
          />
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <FilterDrawer
        isOpen={isFilterDrawerOpen}
        onClose={() => setIsFilterDrawerOpen(false)}
        filters={filters}
        onChange={setFilters}
        onReset={handleResetFilters}
      />
    </div>
  );
};
