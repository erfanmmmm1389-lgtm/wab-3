import React from 'react';
import { Minus, Plus } from 'lucide-react';
import { toPersianDigits } from '../../utils/formatPrice';

interface QuantitySelectorProps {
  quantity: number;
  onIncrement: () => void;
  onDecrement: () => void;
  max?: number;
  size?: 'sm' | 'md';
}

export const QuantitySelector: React.FC<QuantitySelectorProps> = ({
  quantity,
  onIncrement,
  onDecrement,
  max = 99,
  size = 'md',
}) => {
  const isSm = size === 'sm';

  return (
    <div className={`flex items-center border border-[#E8E2DA] rounded-lg bg-[#FAF8F5] overflow-hidden ${isSm ? 'h-7' : 'h-10'}`}>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onDecrement();
        }}
        className={`flex items-center justify-center hover:bg-[#F5EFEB] text-[#202224] transition-colors cursor-pointer ${
          isSm ? 'w-7 h-7' : 'w-9 h-10'
        }`}
        aria-label="کاهش تعداد"
      >
        <Minus className={isSm ? 'w-3 h-3' : 'w-3.5 h-3.5'} />
      </button>

      <span className={`text-center font-persian font-semibold text-[#202224] select-none tabular-nums ${isSm ? 'w-7 text-xs' : 'w-10 text-sm'}`}>
        {toPersianDigits(quantity)}
      </span>

      <button
        onClick={(e) => {
          e.stopPropagation();
          if (quantity < max) onIncrement();
        }}
        disabled={quantity >= max}
        className={`flex items-center justify-center hover:bg-[#F5EFEB] text-[#202224] disabled:opacity-30 disabled:hover:bg-transparent transition-colors cursor-pointer ${
          isSm ? 'w-7 h-7' : 'w-9 h-10'
        }`}
        aria-label="افزایش تعداد"
      >
        <Plus className={isSm ? 'w-3 h-3' : 'w-3.5 h-3.5'} />
      </button>
    </div>
  );
};
