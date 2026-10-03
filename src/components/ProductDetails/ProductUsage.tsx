import React from 'react';
import { toPersianDigits } from '../../utils/formatPrice';

interface ProductUsageProps {
  steps: string[];
}

export const ProductUsage: React.FC<ProductUsageProps> = ({ steps }) => {
  return (
    <div className="bg-[#FAF8F5] border border-[#E8E2DA] rounded-2xl p-5 sm:p-6 space-y-4">
      <h3 className="text-base font-bold text-[#202224]">روش استفاده صحیح</h3>
      <div className="space-y-3">
        {steps.map((step, idx) => (
          <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-[#68645E]">
            <span className="w-6 h-6 rounded-full bg-[#202224] text-[#FAF8F5] text-xs font-bold flex items-center justify-center shrink-0 font-persian mt-0.5">
              {toPersianDigits(idx + 1)}
            </span>
            <p className="leading-relaxed font-persian pt-0.5">{step}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
