import React from 'react';
import { Star } from 'lucide-react';
import { toPersianDigits } from '../../utils/formatPrice';

interface RatingProps {
  rating: number;
  reviewCount?: number;
  size?: 'sm' | 'md';
}

export const Rating: React.FC<RatingProps> = ({ rating, reviewCount, size = 'sm' }) => {
  const iconSize = size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4';
  const textSize = size === 'sm' ? 'text-xs' : 'text-sm';

  return (
    <div className={`flex items-center gap-1.5 text-[#68645E] ${textSize}`}>
      <div className="flex items-center text-[#D4A396]">
        <Star className={`${iconSize} fill-current`} />
      </div>
      <span className="font-semibold text-[#202224] font-persian">
        {toPersianDigits(rating.toFixed(1))}
      </span>
      {reviewCount !== undefined && (
        <span className="text-[#8F8B85] font-persian">
          ({toPersianDigits(reviewCount)})
        </span>
      )}
    </div>
  );
};
