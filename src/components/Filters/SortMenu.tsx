import React from 'react';
import { SortOption } from '../../types';
import { ArrowUpDown } from 'lucide-react';

interface SortMenuProps {
  currentSort: SortOption;
  onSortChange: (sort: SortOption) => void;
}

const SORT_OPTIONS: { id: SortOption; label: string }[] = [
  { id: 'newest', label: 'جدیدترین' },
  { id: 'bestseller', label: 'پرفروش‌ترین' },
  { id: 'popular', label: 'محبوب‌ترین' },
  { id: 'price-asc', label: 'ارزان‌ترین' },
  { id: 'price-desc', label: 'گران‌ترین' },
  { id: 'discount', label: 'بیشترین تخفیف' },
];

export const SortMenu: React.FC<SortMenuProps> = ({ currentSort, onSortChange }) => {
  return (
    <div className="flex items-center gap-2 text-xs">
      <div className="hidden sm:flex items-center gap-1.5 text-[#8F8B85]">
        <ArrowUpDown className="w-3.5 h-3.5" />
        <span>مرتب‌سازی:</span>
      </div>

      <div className="hidden sm:flex items-center gap-1 bg-[#F5EFEB] p-1 rounded-xl">
        {SORT_OPTIONS.map((opt) => (
          <button
            key={opt.id}
            onClick={() => onSortChange(opt.id)}
            className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer font-medium ${
              currentSort === opt.id
                ? 'bg-[#FAF8F5] text-[#202224] shadow-xs'
                : 'text-[#68645E] hover:text-[#202224]'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* Mobile Select dropdown */}
      <div className="sm:hidden w-full">
        <select
          value={currentSort}
          onChange={(e) => onSortChange(e.target.value as SortOption)}
          className="w-full text-xs bg-[#F5EFEB] border border-[#E8E2DA] rounded-lg py-2 px-3 text-[#202224] focus:outline-none"
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.id} value={opt.id}>
              مرتب‌سازی: {opt.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};
