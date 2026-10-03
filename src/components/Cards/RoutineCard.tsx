import React from 'react';
import { RoutineInfo } from '../../types';
import { useNavigation } from '../../context/NavigationContext';
import { useCart } from '../../context/CartContext';
import { products } from '../../data/products';
import { Sun, Moon, ArrowLeft, Plus } from 'lucide-react';
import { toPersianDigits } from '../../utils/formatPrice';

interface RoutineCardProps {
  routine: RoutineInfo;
}

export const RoutineCard: React.FC<RoutineCardProps> = ({ routine }) => {
  const { navigate } = useNavigation();
  const { addToCart } = useCart();

  const routineProducts = routine.steps
    .map((s) => products.find((p) => p.id === s.productId))
    .filter(Boolean);

  const handleAddAll = (e: React.MouseEvent) => {
    e.stopPropagation();
    routineProducts.forEach((p) => {
      if (p) addToCart(p);
    });
  };

  return (
    <article
      onClick={() => navigate({ name: 'routines', routineId: routine.id })}
      className="bg-[#FAF8F5] border border-[#E8E2DA] rounded-2xl p-5 sm:p-6 flex flex-col justify-between hover:border-[#68645E]/40 hover:shadow-[0_4px_24px_rgba(0,0,0,0.03)] transition-all cursor-pointer group"
    >
      <div>
        {/* Header row: time badge & steps count */}
        <div className="flex items-center justify-between gap-2 text-xs text-[#8F8B85] mb-3">
          <div className="flex items-center gap-1.5 text-[#202224] font-medium">
            {routine.timeOfDay === 'morning' && <Sun className="w-4 h-4 text-[#D4A396]" />}
            {routine.timeOfDay === 'night' && <Moon className="w-4 h-4 text-[#8E9E88]" />}
            {routine.timeOfDay === 'both' && <Sun className="w-4 h-4 text-[#D4A396]" />}
            <span>
              {routine.timeOfDay === 'morning'
                ? 'روتین صبحگاهی'
                : routine.timeOfDay === 'night'
                ? 'روتین شبانه'
                : 'روتین روز و شب'}
            </span>
          </div>

          <span className="font-persian">
            {toPersianDigits(routine.stepsCount)} گام پیوسته
          </span>
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-[#202224] group-hover:text-[#68645E] transition-colors">
          {routine.title}
        </h3>

        {/* Description */}
        <p className="text-xs sm:text-sm text-[#68645E] leading-relaxed mt-2 font-persian line-clamp-2">
          {routine.description}
        </p>

        {/* Step Preview Chips */}
        <div className="mt-4 pt-3 border-t border-[#E8E2DA] space-y-2">
          {routine.steps.map((step) => {
            const stepProd = products.find((p) => p.id === step.productId);
            return (
              <div key={step.stepNumber} className="flex items-center justify-between text-xs py-1">
                <span className="text-[#202224] font-medium">{step.persianTitle}</span>
                <span className="text-[#8F8B85] text-[11px] truncate max-w-[130px]">
                  {stepProd?.persianName || ''}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer Actions */}
      <div className="mt-5 pt-4 border-t border-[#E8E2DA] flex items-center justify-between gap-2">
        <button
          onClick={handleAddAll}
          className="text-xs font-medium text-[#202224] bg-[#F5EFEB] hover:bg-[#EAE5DF] px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>افزودن کل پکیج</span>
        </button>

        <span className="text-xs font-semibold text-[#202224] group-hover:text-[#D4A396] transition-colors inline-flex items-center gap-1">
          <span>مشاهده جزئیات</span>
          <ArrowLeft className="w-3.5 h-3.5" />
        </span>
      </div>
    </article>
  );
};
