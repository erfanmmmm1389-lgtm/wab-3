import React from 'react';
import { Menu, X, Search, Heart, ShoppingBag, ChevronLeft } from 'lucide-react';
import { useNavigation } from '../../context/NavigationContext';
import { useCart } from '../../context/CartContext';
import { useFavorites } from '../../context/FavoritesContext';
import { toPersianDigits } from '../../utils/formatPrice';
import { categories } from '../../data/categories';

export const MobileHeader: React.FC = () => {
  const {
    currentRoute,
    navigate,
    setIsSearchOpen,
    isMobileMenuOpen,
    setIsMobileMenuOpen,
  } = useNavigation();
  const { itemCount, setIsCartDrawerOpen } = useCart();
  const { favoriteCount } = useFavorites();

  const handleNav = (route: any) => {
    setIsMobileMenuOpen(false);
    navigate(route);
  };

  return (
    <>
      <header className="lg:hidden sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#E8E2DA] h-14 px-4 flex items-center justify-between">
        {/* Left Side (RTL right): Menu Toggle + Brand */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="w-10 h-10 flex items-center justify-center text-[#202224] rounded-lg active:bg-[#F5EFEB]"
            aria-label="باز کردن منوی اصلی"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <button
            onClick={() => handleNav({ name: 'home' })}
            className="text-right"
            aria-label="صفحه اصلی لومی"
          >
            <span className="text-xl font-bold tracking-tight text-[#202224]">
              لومی
            </span>
            <span className="text-[10px] tracking-widest font-display text-[#8F8B85] mr-1.5 font-medium">
              LUMI
            </span>
          </button>
        </div>

        {/* Right Side (RTL left): Search, Fav, Cart */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => setIsSearchOpen(true)}
            className="w-10 h-10 flex items-center justify-center text-[#202224] rounded-full active:bg-[#F5EFEB]"
            aria-label="جستجو"
          >
            <Search className="w-5 h-5" />
          </button>

          <button
            onClick={() => handleNav({ name: 'favorites' })}
            className="w-10 h-10 flex items-center justify-center text-[#202224] rounded-full active:bg-[#F5EFEB] relative"
            aria-label="علاقه‌مندی‌ها"
          >
            <Heart className="w-5 h-5" />
            {favoriteCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-[#D4A396] text-[#202224] font-bold text-[10px] rounded-full flex items-center justify-center font-persian">
                {toPersianDigits(favoriteCount)}
              </span>
            )}
          </button>

          <button
            onClick={() => setIsCartDrawerOpen(true)}
            className="w-10 h-10 flex items-center justify-center text-[#202224] rounded-full active:bg-[#F5EFEB] relative"
            aria-label="سبد خرید"
          >
            <ShoppingBag className="w-5 h-5" />
            {itemCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-[#202224] text-white font-bold text-[10px] rounded-full flex items-center justify-center font-persian">
                {toPersianDigits(itemCount)}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Mobile Menu Drawer Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
            onClick={() => setIsMobileMenuOpen(false)}
          />

          <div className="relative w-[85%] max-w-xs bg-[#FAF8F5] h-full shadow-2xl z-10 flex flex-col justify-between overflow-y-auto">
            {/* Drawer Header */}
            <div>
              <div className="p-4 border-b border-[#E8E2DA] flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-[#202224]">لومی | LUMI</h2>
                  <p className="text-xs text-[#8F8B85]">مراقبت آگاهانه و اصیل از پوست</p>
                </div>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-9 h-9 flex items-center justify-center text-[#68645E] rounded-full hover:bg-[#F5EFEB]"
                  aria-label="بستن منو"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Navigation Links */}
              <div className="py-2 px-3">
                <button
                  onClick={() => handleNav({ name: 'home' })}
                  className={`w-full flex items-center justify-between p-3 rounded-lg text-sm font-medium ${
                    currentRoute.name === 'home'
                      ? 'bg-[#F5EFEB] text-[#202224] font-semibold'
                      : 'text-[#68645E]'
                  }`}
                >
                  <span>صفحه اصلی</span>
                  <ChevronLeft className="w-4 h-4 opacity-50" />
                </button>

                <button
                  onClick={() => handleNav({ name: 'shop' })}
                  className={`w-full flex items-center justify-between p-3 rounded-lg text-sm font-medium ${
                    currentRoute.name === 'shop'
                      ? 'bg-[#F5EFEB] text-[#202224] font-semibold'
                      : 'text-[#68645E]'
                  }`}
                >
                  <span>فروشگاه محصولات</span>
                  <ChevronLeft className="w-4 h-4 opacity-50" />
                </button>

                <button
                  onClick={() => handleNav({ name: 'categories' })}
                  className={`w-full flex items-center justify-between p-3 rounded-lg text-sm font-medium ${
                    currentRoute.name === 'categories'
                      ? 'bg-[#F5EFEB] text-[#202224] font-semibold'
                      : 'text-[#68645E]'
                  }`}
                >
                  <span>دسته‌بندی‌های مراقبتی</span>
                  <ChevronLeft className="w-4 h-4 opacity-50" />
                </button>

                <button
                  onClick={() => handleNav({ name: 'skin-types' })}
                  className={`w-full flex items-center justify-between p-3 rounded-lg text-sm font-medium ${
                    currentRoute.name === 'skin-types'
                      ? 'bg-[#F5EFEB] text-[#202224] font-semibold'
                      : 'text-[#68645E]'
                  }`}
                >
                  <span>راهنمای نوع پوست من</span>
                  <ChevronLeft className="w-4 h-4 opacity-50" />
                </button>

                <button
                  onClick={() => handleNav({ name: 'routines' })}
                  className={`w-full flex items-center justify-between p-3 rounded-lg text-sm font-medium ${
                    currentRoute.name === 'routines'
                      ? 'bg-[#F5EFEB] text-[#202224] font-semibold'
                      : 'text-[#68645E]'
                  }`}
                >
                  <span>روتین‌های گام به گام</span>
                  <ChevronLeft className="w-4 h-4 opacity-50" />
                </button>

                <button
                  onClick={() => handleNav({ name: 'ingredients' })}
                  className={`w-full flex items-center justify-between p-3 rounded-lg text-sm font-medium ${
                    currentRoute.name === 'ingredients'
                      ? 'bg-[#F5EFEB] text-[#202224] font-semibold'
                      : 'text-[#68645E]'
                  }`}
                >
                  <span>دانشنامه ترکیبات فعال</span>
                  <ChevronLeft className="w-4 h-4 opacity-50" />
                </button>

                <button
                  onClick={() => handleNav({ name: 'about' })}
                  className={`w-full flex items-center justify-between p-3 rounded-lg text-sm font-medium ${
                    currentRoute.name === 'about'
                      ? 'bg-[#F5EFEB] text-[#202224] font-semibold'
                      : 'text-[#68645E]'
                  }`}
                >
                  <span>درباره لومی</span>
                  <ChevronLeft className="w-4 h-4 opacity-50" />
                </button>

                <button
                  onClick={() => handleNav({ name: 'contact' })}
                  className={`w-full flex items-center justify-between p-3 rounded-lg text-sm font-medium ${
                    currentRoute.name === 'contact'
                      ? 'bg-[#F5EFEB] text-[#202224] font-semibold'
                      : 'text-[#68645E]'
                  }`}
                >
                  <span>تماس و پشتیبانی</span>
                  <ChevronLeft className="w-4 h-4 opacity-50" />
                </button>

                <button
                  onClick={() => handleNav({ name: 'faq' })}
                  className={`w-full flex items-center justify-between p-3 rounded-lg text-sm font-medium ${
                    currentRoute.name === 'faq'
                      ? 'bg-[#F5EFEB] text-[#202224] font-semibold'
                      : 'text-[#68645E]'
                  }`}
                >
                  <span>پرسش‌های متداول</span>
                  <ChevronLeft className="w-4 h-4 opacity-50" />
                </button>
              </div>

              {/* Category Quick Chips */}
              <div className="p-4 border-t border-[#E8E2DA] mt-2">
                <span className="text-xs text-[#8F8B85] block mb-2 font-medium">دسته‌بندی‌های محبوب:</span>
                <div className="flex flex-wrap gap-1.5">
                  {categories.slice(0, 5).map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => handleNav({ name: 'shop', filterOverride: { category: cat.id } })}
                      className="text-xs bg-[#F5EFEB] text-[#202224] px-2.5 py-1.5 rounded hover:bg-[#EAE5DF] transition-colors"
                    >
                      {cat.persianName}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Drawer Footer Info */}
            <div className="p-4 border-t border-[#E8E2DA] bg-[#F5EFEB]/50 text-xs text-[#8F8B85] space-y-1">
              <p>پشتیبانی: ۰۲۱-۸۸۹۹۰۰۱۱</p>
              <p>شنبه تا پنجشنبه ۹ الی ۱۸</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
