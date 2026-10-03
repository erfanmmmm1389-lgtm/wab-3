import React from 'react';
import { Home, Compass, Layers, Heart, ShoppingBag } from 'lucide-react';
import { useNavigation } from '../../context/NavigationContext';
import { useCart } from '../../context/CartContext';
import { useFavorites } from '../../context/FavoritesContext';
import { toPersianDigits } from '../../utils/formatPrice';

export const MobileBottomNav: React.FC = () => {
  const { currentRoute, navigate } = useNavigation();
  const { itemCount, setIsCartDrawerOpen } = useCart();
  const { favoriteCount } = useFavorites();

  const isCurrent = (name: string) => currentRoute.name === name;

  return (
    <nav aria-label="ناوبری سریع موبایل" className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-md border-t border-[#E8E2DA] px-2 py-1.5 safe-pb shadow-[0_-4px_16px_rgba(0,0,0,0.03)]">
      <div className="flex items-center justify-around max-w-md mx-auto">
        {/* 1. خانه */}
        <button
          onClick={() => navigate({ name: 'home' })}
          className={`flex flex-col items-center justify-center w-14 h-12 rounded-lg transition-colors cursor-pointer ${
            isCurrent('home') ? 'text-[#202224]' : 'text-[#8F8B85] hover:text-[#68645E]'
          }`}
          aria-label="صفحه اصلی"
        >
          <Home className={`w-5 h-5 ${isCurrent('home') ? 'stroke-[2.2]' : 'stroke-[1.6]'}`} />
          <span className={`text-[10px] mt-0.5 font-persian ${isCurrent('home') ? 'font-bold' : 'font-normal'}`}>
            خانه
          </span>
        </button>

        {/* 2. فروشگاه */}
        <button
          onClick={() => navigate({ name: 'shop' })}
          className={`flex flex-col items-center justify-center w-14 h-12 rounded-lg transition-colors cursor-pointer ${
            isCurrent('shop') ? 'text-[#202224]' : 'text-[#8F8B85] hover:text-[#68645E]'
          }`}
          aria-label="فروشگاه"
        >
          <Compass className={`w-5 h-5 ${isCurrent('shop') ? 'stroke-[2.2]' : 'stroke-[1.6]'}`} />
          <span className={`text-[10px] mt-0.5 font-persian ${isCurrent('shop') ? 'font-bold' : 'font-normal'}`}>
            فروشگاه
          </span>
        </button>

        {/* 3. روتین */}
        <button
          onClick={() => navigate({ name: 'routines' })}
          className={`flex flex-col items-center justify-center w-14 h-12 rounded-lg transition-colors cursor-pointer ${
            isCurrent('routines') ? 'text-[#202224]' : 'text-[#8F8B85] hover:text-[#68645E]'
          }`}
          aria-label="روتین‌ها"
        >
          <Layers className={`w-5 h-5 ${isCurrent('routines') ? 'stroke-[2.2]' : 'stroke-[1.6]'}`} />
          <span className={`text-[10px] mt-0.5 font-persian ${isCurrent('routines') ? 'font-bold' : 'font-normal'}`}>
            روتین
          </span>
        </button>

        {/* 4. علاقه‌مندی */}
        <button
          onClick={() => navigate({ name: 'favorites' })}
          className={`flex flex-col items-center justify-center w-14 h-12 rounded-lg transition-colors cursor-pointer relative ${
            isCurrent('favorites') ? 'text-[#202224]' : 'text-[#8F8B85] hover:text-[#68645E]'
          }`}
          aria-label="علاقه‌مندی‌ها"
        >
          <div className="relative">
            <Heart className={`w-5 h-5 ${isCurrent('favorites') ? 'stroke-[2.2]' : 'stroke-[1.6]'}`} />
            {favoriteCount > 0 && (
              <span className="absolute -top-1 -right-2 min-w-[15px] h-[15px] bg-[#D4A396] text-[#202224] text-[9px] font-bold rounded-full flex items-center justify-center px-0.5">
                {toPersianDigits(favoriteCount)}
              </span>
            )}
          </div>
          <span className={`text-[10px] mt-0.5 font-persian ${isCurrent('favorites') ? 'font-bold' : 'font-normal'}`}>
            علاقه‌مندی
          </span>
        </button>

        {/* 5. سبد */}
        <button
          onClick={() => setIsCartDrawerOpen(true)}
          className="flex flex-col items-center justify-center w-14 h-12 rounded-lg text-[#8F8B85] hover:text-[#202224] transition-colors cursor-pointer relative"
          aria-label="سبد خرید"
        >
          <div className="relative">
            <ShoppingBag className="w-5 h-5 stroke-[1.6]" />
            {itemCount > 0 && (
              <span className="absolute -top-1 -right-2 min-w-[15px] h-[15px] bg-[#202224] text-[#FAF8F5] text-[9px] font-bold rounded-full flex items-center justify-center px-0.5">
                {toPersianDigits(itemCount)}
              </span>
            )}
          </div>
          <span className="text-[10px] mt-0.5 font-persian">
            سبد
          </span>
        </button>
      </div>
    </nav>
  );
};
