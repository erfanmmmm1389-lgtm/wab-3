import React from 'react';
import { Review } from '../../types';
import { Rating } from '../Product/Rating';
import { CheckCircle2 } from 'lucide-react';

interface ReviewCardProps {
  review: Review;
}

export const ReviewCard: React.FC<ReviewCardProps> = ({ review }) => {
  return (
    <article className="bg-[#FAF8F5] border border-[#E8E2DA] rounded-2xl p-5 flex flex-col justify-between space-y-3">
      <div>
        {/* Header: Rating + Date */}
        <div className="flex items-center justify-between gap-2 mb-2">
          <Rating rating={review.rating} />
          <span className="text-xs text-[#8F8B85] font-persian">{review.date}</span>
        </div>

        {/* Title */}
        <h4 className="text-sm font-bold text-[#202224]">{review.title}</h4>

        {/* Comment */}
        <p className="text-xs sm:text-sm text-[#68645E] leading-relaxed mt-2 font-persian">
          «{review.comment}»
        </p>
      </div>

      {/* Author and Skin Type */}
      <div className="pt-3 border-t border-[#E8E2DA] flex items-center justify-between text-xs">
        <div className="flex items-center gap-1.5">
          <span className="font-semibold text-[#202224]">{review.userName}</span>
          {review.verifiedPurchase && (
            <span className="flex items-center gap-1 text-[10px] text-[#8E9E88]" title="خریدار تاییدشده">
              <CheckCircle2 className="w-3 h-3 fill-[#8E9E88] text-white" />
              <span className="hidden sm:inline">خریدار تاییدشده</span>
            </span>
          )}
        </div>

        <span className="text-[#8F8B85] font-persian text-[11px]">
          {review.skinTypeTested}
        </span>
      </div>
    </article>
  );
};
