import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Search, X, ArrowLeft } from 'lucide-react';
import { useNavigation } from '../../context/NavigationContext';
import { products } from '../../data/products';
import { matchesSearch } from '../../utils/search';
import { formatPrice } from '../../utils/formatPrice';

const QUICK_TAGS = [
  'هیالورونیک اسید',
  'ضدآفتاب نامرئی',
  'پوست خشک',
  'پوست چرب',
  'نیاسینامید',
  'سرامید',
  'شوینده ملایم',
  'بالم لب',
];

export const SearchOverlay: React.FC = () => {
  const { isSearchOpen, setIsSearchOpen, navigate } = useNavigation();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  const searchResults = useMemo(() => {
    if (!query.trim()) return [];
    return products.filter((p) =>
      matchesSearch(
        query,
        p.persianName,
        p.englishName,
        p.categoryPersian,
        p.ingredients,
        p.tags,
        p.shortDescription
      )
    ).slice(0, 8);
  }, [query]);

  if (!isSearchOpen) return null;

  const handleSelectProduct = (productId: string) => {
    setIsSearchOpen(false);
    navigate({ name: 'product-details', productId });
  };

  const handleSelectTag = (tag: string) => {
    setQuery(tag);
  };

  const handleViewAllResults = () => {
    setIsSearchOpen(false);
    navigate({ name: 'shop', filterOverride: { searchQuery: query } });
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-start">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
        onClick={() => setIsSearchOpen(false)}
      />

      {/* Search Container */}
      <div className="relative z-10 w-full max-w-3xl mx-auto bg-[#FAF8F5] shadow-2xl rounded-b-2xl border-b border-[#E8E2DA] max-h-[85vh] flex flex-col">
        {/* Search Header Bar */}
        <div className="p-4 sm:p-6 border-b border-[#E8E2DA] flex items-center gap-3">
          <Search className="w-5 h-5 text-[#8F8B85] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="نام محصول، ترکیب فعال یا نیاز پوستی را بنویسید..."
            className="w-full bg-transparent text-base sm:text-lg text-[#202224] placeholder-[#8F8B85] focus:outline-none font-persian"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-[#8F8B85] hover:text-[#202224] p-1"
              aria-label="پاک کردن متن جستجو"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={() => setIsSearchOpen(false)}
            className="text-xs text-[#68645E] hover:text-[#202224] bg-[#F5EFEB] hover:bg-[#EAE5DF] px-3 py-1.5 rounded-lg transition-colors shrink-0 font-medium"
          >
            بستن (Esc)
          </button>
        </div>

        {/* Quick Suggestion Tags */}
        <div className="px-4 sm:px-6 py-3 bg-[#F5EFEB]/50 border-b border-[#E8E2DA] flex items-center gap-2 overflow-x-auto text-xs text-[#68645E]">
          <span className="shrink-0 text-[#8F8B85]">پیشنهادهای سریع:</span>
          {QUICK_TAGS.map((tag) => (
            <button
              key={tag}
              onClick={() => handleSelectTag(tag)}
              className="shrink-0 bg-[#FAF8F5] border border-[#E8E2DA] hover:border-[#68645E] px-2.5 py-1 rounded text-[#202224] transition-colors cursor-pointer"
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Results Area */}
        <div className="overflow-y-auto p-4 sm:p-6 divide-y divide-[#E8E2DA]/60">
          {query.trim() === '' ? (
            <div className="py-8 text-center text-[#8F8B85]">
              <p className="text-sm">برای شروع عبارت مورد نظر خود را تایپ کنید.</p>
              <p className="text-xs mt-1 text-[#8F8B85]/80">
                می‌توانید بر اساس ترکیبات (هیالورونیک، نیاسینامید) یا نوع پوست جستجو کنید.
              </p>
            </div>
          ) : searchResults.length === 0 ? (
            <div className="py-8 text-center text-[#8F8B85]">
              <p className="text-sm font-medium text-[#202224]">نتیجه‌ای برای «{query}» یافت نشد.</p>
              <p className="text-xs mt-1.5">املای واژه را بررسی کنید یا عبارت عمومی‌تری مانند «سرم» یا «آبرسان» جستجو نمایید.</p>
            </div>
          ) : (
            <>
              <div className="space-y-1">
                {searchResults.map((product) => (
                  <button
                    key={product.id}
                    onClick={() => handleSelectProduct(product.id)}
                    className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-[#F5EFEB] transition-colors text-right group cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-[#F5EFEB] rounded-lg overflow-hidden shrink-0 border border-[#E8E2DA]">
                        <img
                          src={product.images[0]}
                          alt={product.persianName}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                          onError={(e) => {
                            (e.target as HTMLElement).style.display = 'none';
                          }}
                        />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 text-xs text-[#8F8B85]">
                          <span>{product.categoryPersian}</span>
                          <span aria-hidden="true">·</span>
                          <span>{product.volume}</span>
                        </div>
                        <h4 className="text-sm font-semibold text-[#202224] group-hover:text-[#68645E] transition-colors line-clamp-1">
                          {product.persianName}
                        </h4>
                      </div>
                    </div>

                    <div className="text-left shrink-0 mr-4">
                      <span className="text-xs font-semibold text-[#202224] font-persian">
                        {formatPrice(product.price)}
                      </span>
                    </div>
                  </button>
                ))}
              </div>

              <div className="pt-4 text-center">
                <button
                  onClick={handleViewAllResults}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#202224] hover:text-[#D4A396] transition-colors py-2 px-4 cursor-pointer"
                >
                  <span>مشاهده همه نتایج در فروشگاه</span>
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
