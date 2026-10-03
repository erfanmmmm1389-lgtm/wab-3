import React from 'react';
import { Search, Heart, ShoppingBag } from 'lucide-react';
import { useNavigation } from '../../context/NavigationContext';
import { useCart } from '../../context/CartContext';
import { useFavorites } from '../../context/FavoritesContext';
import { toPersianDigits } from '../../utils/formatPrice';

export const DesktopHeader: React.FC = () => {
  const { currentRoute, navigate, setIsSearchOpen } = useNavigation();
  const { itemCount, setIsCartDrawerOpen } = useCart();
  const { favoriteCount } = useFavorites();

  const isCurrent = (name: string) => currentRoute.name === name;

  return (
    <header className="hidden lg:block border-b border-[#E8E2DA] bg-[#FAF8F5]/95 backdrop-blur-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-8 h-20 flex items-center justify-between">
        {/* Zone 1: Single text element brand wordmark */}
        <button
          onClick={() => navigate({ name: 'home' })}
          className="text-right focus-visible:outline-none group cursor-pointer"
          aria-label="صفحه اصلی لومی"
        >
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold tracking-tight text-[#202224] group-hover:text-[#68645E] transition-colors">
              لومی
            </span>
            <span className="text-xs tracking-[0.25em] font-display font-medium text-[#8F8B85]">
              LUMI
            </span>
          </div>
        </button>

        {/* Zone 2: Clean 5-6 text navigation links */}
        <nav aria-label="منوی اصلی دسکتاپ" className="flex items-center gap-7 text-sm font-medium text-[#68645E]">
          <button
            onClick={() => navigate({ name: 'shop' })}
            className={`transition-colors py-2 relative hover:text-[#202224] cursor-pointer ${
              isCurrent('shop') ? 'text-[#202224] font-semibold' : ''
            }`}
          >
            فروشگاه
            {isCurrent('shop') && (
              <span className="absolute bottom-0 inset-x-0 h-0.5 bg-[#202224] rounded-full" />
            )}
          </button>

          <button
            onClick={() => navigate({ name: 'categories' })}
            className={`transition-colors py-2 relative hover:text-[#202224] cursor-pointer ${
              isCurrent('categories') ? 'text-[#202224] font-semibold' : ''
            }`}
          >
            دسته‌بندی‌ها
            {isCurrent('categories') && (
              <span className="absolute bottom-0 inset-x-0 h-0.5 bg-[#202224] rounded-full" />
            )}
          </button>

          <button
            onClick={() => navigate({ name: 'skin-types' })}
            className={`transition-colors py-2 relative hover:text-[#202224] cursor-pointer ${
              isCurrent('skin-types') ? 'text-[#202224] font-semibold' : ''
            }`}
          >
            نوع پوست من
            {isCurrent('skin-types') && (
              <span className="absolute bottom-0 inset-x-0 h-0.5 bg-[#202224] rounded-full" />
            )}
          </button>

          <button
            onClick={() => navigate({ name: 'routines' })}
            className={`transition-colors py-2 relative hover:text-[#202224] cursor-pointer ${
              isCurrent('routines') ? 'text-[#202224] font-semibold' : ''
            }`}
          >
            روتین‌ها
            {isCurrent('routines') && (
              <span className="absolute bottom-0 inset-x-0 h-0.5 bg-[#202224] rounded-full" />
            )}
          </button>

          <button
            onClick={() => navigate({ name: 'ingredients' })}
            className={`transition-colors py-2 relative hover:text-[#202224] cursor-pointer ${
              isCurrent('ingredients') ? 'text-[#202224] font-semibold' : ''
            }`}
          >
            ترکیبات
            {isCurrent('ingredients') && (
              <span className="absolute bottom-0 inset-x-0 h-0.5 bg-[#202224] rounded-full" />
            )}
          </button>

          <button
            onClick={() => navigate({ name: 'about' })}
            className={`transition-colors py-2 relative hover:text-[#202224] cursor-pointer ${
              isCurrent('about') ? 'text-[#202224] font-semibold' : ''
            }`}
          >
            داستان لومی
            {isCurrent('about') && (
              <span className="absolute bottom-0 inset-x-0 h-0.5 bg-[#202224] rounded-full" />
            )}
          </button>
        </nav>

        {/* Zone 3: Primary Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsSearchOpen(true)}
            className="flex items-center gap-2 text-xs text-[#8F8B85] hover:text-[#202224] bg-[#F5EFEB] hover:bg-[#EAE5DF] px-3.5 py-2 rounded-full transition-colors cursor-pointer"
            aria-label="جستجوی محصولات"
          >
            <Search className="w-4 h-4 text-[#68645E]" />
            <span className="font-persian">جستجوی محصول یا ترکیبات...</span>
          </button>

          <button
            onClick={() => navigate({ name: 'favorites' })}
            className="p-2.5 text-[#68645E] hover:text-[#202224] hover:bg-[#F5EFEB] rounded-full transition-colors relative cursor-pointer"
            aria-label="علاقه‌مندی‌ها"
          >
            <Heart className="w-5 h-5 stroke-[1.75]" />
            {favoriteCount > 0 && (
              <span className="absolute top-1.5 left-1.5 w-4 h-4 bg-[#D4A396] text-[#202224] font-bold text-[10px] rounded-full flex items-center justify-center font-persian">
                {toPersianDigits(favoriteCount)}
              </span>
            )}
          </button>

          <button
            onClick={() => setIsCartDrawerOpen(true)}
            className="flex items-center gap-2.5 bg-[#202224] text-[#FAF8F5] hover:bg-[#34373A] px-4 py-2 rounded-full transition-colors cursor-pointer text-xs font-medium"
            aria-label="سبد خرید"
          >
            <ShoppingBag className="w-4 h-4 text-[#D4A396]" />
            <span className="font-persian">سبد خرید</span>
            {itemCount > 0 && (
              <span className="bg-[#FAF8F5] text-[#202224] text-[11px] font-bold px-1.5 py-0.2 rounded-full font-persian">
                {toPersianDigits(itemCount)}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
