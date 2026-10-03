import React from 'react';
import { formatPrice, toPersianDigits } from '../../utils/formatPrice';

interface PriceProps {
  price: number;
  oldPrice?: number;
  discount?: number;
  size?: 'sm' | 'md' | 'lg';
}

export const Price: React.FC<PriceProps> = ({ price, oldPrice, discount, size = 'md' }) => {
  const sizeClasses = {
    sm: 'text-xs',
    md: 'text-sm font-semibold',
    lg: 'text-lg font-bold',
  };

  return (
    <div className="flex items-baseline gap-2 font-persian">
      <span className={`${sizeClasses[size]} text-[#202224] tabular-nums`}>
        {formatPrice(price)}
      </span>

      {oldPrice && oldPrice > price && (
        <span className="text-xs text-[#8F8B85] line-through tabular-nums">
          {formatPrice(oldPrice, false)}
        </span>
      )}

      {discount && discount > 0 && (
        <span className="text-[11px] font-medium text-[#B87063] bg-[#F5ECE8] px-1.5 py-0.5 rounded">
          {toPersianDigits(discount)}٪ تخفیف
        </span>
      )}
    </div>
  );
};
