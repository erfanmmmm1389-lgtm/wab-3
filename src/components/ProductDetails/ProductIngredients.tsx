import React from 'react';
import { Sparkles } from 'lucide-react';

interface ProductIngredientsProps {
  ingredients: string[];
  details?: { name: string; role: string; explanation: string }[];
}

export const ProductIngredients: React.FC<ProductIngredientsProps> = ({ ingredients, details }) => {
  return (
    <div className="bg-[#FAF8F5] border border-[#E8E2DA] rounded-2xl p-5 sm:p-6 space-y-4">
      <div>
        <h3 className="text-base font-bold text-[#202224] flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#D4A396]" />
          <span>ترکیبات کلیدی و عملکرد</span>
        </h3>
        <p className="text-xs text-[#68645E] mt-1 font-persian">
          فرمولاسیون شفاف، بدون الکل‌های مضر، فاقد پارابن و تست حیوانی
        </p>
      </div>

      {details && details.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          {details.map((item, idx) => (
            <div key={idx} className="p-3.5 bg-[#F5EFEB] rounded-xl border border-[#E8E2DA]">
              <div className="flex items-baseline justify-between mb-1">
                <span className="text-xs font-bold text-[#202224]">{item.name}</span>
                <span className="text-[10px] text-[#8F8B85]">{item.role}</span>
              </div>
              <p className="text-xs text-[#68645E] leading-relaxed font-persian">
                {item.explanation}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-wrap gap-2 pt-2">
          {ingredients.map((ing, idx) => (
            <span
              key={idx}
              className="text-xs bg-[#F5EFEB] text-[#202224] px-3 py-1.5 rounded-lg border border-[#E8E2DA] font-medium"
            >
              {ing}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};
