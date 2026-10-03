import React from 'react';
import { SkinTypeId } from '../../types';

interface SkinTypeBadgeProps {
  skinTypes: SkinTypeId[];
  className?: string;
}

const SKIN_TYPE_NAMES: Record<SkinTypeId, string> = {
  dry: 'خشک',
  oily: 'چرب',
  combination: 'مختلط',
  sensitive: 'حساس',
  normal: 'نرمال',
};

export const SkinTypeBadge: React.FC<SkinTypeBadgeProps> = ({ skinTypes, className = '' }) => {
  if (!skinTypes || skinTypes.length === 0) return null;

  if (skinTypes.length === 5) {
    return (
      <span className={`text-[11px] text-[#68645E] font-medium ${className}`}>
        مناسب انواع پوست
      </span>
    );
  }

  const names = skinTypes.map((st) => SKIN_TYPE_NAMES[st]);

  return (
    <div className={`flex items-center gap-1.5 text-[11px] text-[#8F8B85] ${className}`}>
      <span>پوست:</span>
      <span className="text-[#68645E]">
        {names.join(' · ')}
      </span>
    </div>
  );
};
