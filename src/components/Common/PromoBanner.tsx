import React, { useState } from 'react';
import { X, Sparkles } from 'lucide-react';
import { useNavigation } from '../../context/NavigationContext';

export const PromoBanner: React.FC = () => {
  const [dismissed, setDismissed] = useState(false);
  const { navigate } = useNavigation();

  if (dismissed) return null;

  return (
    <aside aria-label="اعلان تخفیف فروشگاه" className="bg-[#202224] text-[#FAF8F5] text-xs py-2 px-4 relative z-30 transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="flex-1 flex items-center justify-center gap-2 text-center text-xs tracking-wide">
          <Sparkles className="w-3.5 h-3.5 text-[#D4A396] shrink-0" />
          <span>ارسال رایگان برای خریدهای بالای ۱,۰۰۰,۰۰۰ تومان</span>
          <span className="hidden sm:inline opacity-60">·</span>
          <span className="hidden sm:inline opacity-90">۱۰٪ تخفیف با کد: <span className="font-mono text-[#D4A396] font-semibold px-1">LUMI10</span></span>
          <button
            onClick={() => navigate({ name: 'shop' })}
            className="hidden md:inline-block underline underline-offset-4 hover:text-[#D4A396] transition-colors font-medium mr-2"
          >
            مشاهده محصولات
          </button>
        </div>
        <button
          onClick={() => setDismissed(true)}
          className="text-[#FAF8F5]/60 hover:text-white p-1 rounded transition-colors shrink-0"
          aria-label="بستن پیام"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </aside>
  );
};
