import React from 'react';
import { IngredientInfo } from '../../types';
import { useNavigation } from '../../context/NavigationContext';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { toPersianDigits } from '../../utils/formatPrice';

interface IngredientCardProps {
  ingredient: IngredientInfo;
}

export const IngredientCard: React.FC<IngredientCardProps> = ({ ingredient }) => {
  const { navigate } = useNavigation();

  return (
    <article
      onClick={() => navigate({ name: 'shop', filterOverride: { ingredient: ingredient.persianName } })}
      className="bg-[#FAF8F5] border border-[#E8E2DA] rounded-2xl p-5 sm:p-6 flex flex-col justify-between hover:border-[#68645E]/40 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer group"
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="text-[10px] tracking-wider uppercase font-display text-[#8F8B85]">
            {ingredient.englishName}
          </span>
          <Sparkles className="w-3.5 h-3.5 text-[#D4A396]" />
        </div>

        <h3 className="text-base sm:text-lg font-bold text-[#202224] group-hover:text-[#68645E] transition-colors">
          {ingredient.persianName}
        </h3>

        <p className="text-xs sm:text-sm text-[#68645E] leading-relaxed mt-2 font-persian">
          {ingredient.shortExplanation}
        </p>

        <div className="mt-4 pt-3 border-t border-[#E8E2DA]">
          <span className="text-[11px] text-[#8F8B85] block mb-1.5 font-medium">عملکرد در فرمولاسیون:</span>
          <p className="text-xs text-[#202224] font-persian line-clamp-2">
            {ingredient.roleInSkin}
          </p>
        </div>
      </div>

      <div className="mt-5 pt-3 border-t border-[#E8E2DA] flex items-center justify-between text-xs">
        <span className="text-[#8F8B85] font-persian">
          {toPersianDigits(ingredient.productIds.length)} محصول حاوی این ترکیب
        </span>
        <span className="font-semibold text-[#202224] group-hover:text-[#D4A396] transition-colors inline-flex items-center gap-1">
          <span>مشاهده محصولات</span>
          <ArrowLeft className="w-3.5 h-3.5" />
        </span>
      </div>
    </article>
  );
};
