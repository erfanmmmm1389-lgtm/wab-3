import React from 'react';
import { Check } from 'lucide-react';
import { SkinTypeBadge } from '../Product/SkinTypeBadge';
import { SkinTypeId } from '../../types';

interface ProductBenefitsProps {
  benefits: string[];
  skinTypes: SkinTypeId[];
}

export const ProductBenefits: React.FC<ProductBenefitsProps> = ({ benefits, skinTypes }) => {
  return (
    <div className="space-y-6">
      {/* Suitable for */}
      <div className="bg-[#FAF8F5] border border-[#E8E2DA] rounded-2xl p-4 sm:p-5">
        <h4 className="text-xs font-bold text-[#202224] mb-2">مناسب برای:</h4>
        <SkinTypeBadge skinTypes={skinTypes} />
      </div>

      {/* Benefits list */}
      <div className="bg-[#FAF8F5] border border-[#E8E2DA] rounded-2xl p-5 sm:p-6">
        <h3 className="text-base font-bold text-[#202224] mb-4">مزایای فرمولاسیون</h3>
        <ul className="space-y-3">
          {benefits.map((benefit, idx) => (
            <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-[#68645E] leading-relaxed">
              <span className="w-5 h-5 rounded-full bg-[#EEF2EC] text-[#8E9E88] flex items-center justify-center shrink-0 mt-0.5">
                <Check className="w-3 h-3 stroke-[2.5]" />
              </span>
              <span>{benefit}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
