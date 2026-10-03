import React from 'react';
import { FilterState, SortOption } from '../../types';
import { categories } from '../../data/categories';
import { skinTypes, skinConcerns } from '../../data/skinTypes';
import { ingredients } from '../../data/ingredients';
import { RotateCcw } from 'lucide-react';
import { initialFilterState } from '../../utils/filters';

interface FilterSidebarProps {
  filters: FilterState;
  onChange: (updated: FilterState) => void;
  onReset: () => void;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  filters,
  onChange,
  onReset,
}) => {
  const update = (partial: Partial<FilterState>) => {
    onChange({ ...filters, ...partial });
  };

  return (
    <aside aria-label="فیلترهای محصولات" className="bg-[#FAF8F5] border border-[#E8E2DA] rounded-2xl p-5 space-y-6">
      {/* Header with Reset */}
      <div className="flex items-center justify-between border-b border-[#E8E2DA] pb-4">
        <h3 className="text-sm font-bold text-[#202224] font-persian">فیلترهای محصولات</h3>
        <button
          onClick={onReset}
          className="flex items-center gap-1 text-xs text-[#8F8B85] hover:text-[#202224] transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" />
          <span>پاک‌سازی</span>
        </button>
      </div>

      {/* 1. Category */}
      <div>
        <h4 className="text-xs font-semibold text-[#202224] mb-2.5">دسته‌بندی</h4>
        <div className="space-y-1 text-xs">
          <button
            onClick={() => update({ category: 'all' })}
            className={`w-full text-right py-1.5 px-2 rounded-lg transition-colors cursor-pointer ${
              filters.category === 'all'
                ? 'bg-[#202224] text-white font-medium'
                : 'text-[#68645E] hover:bg-[#F5EFEB]'
            }`}
          >
            همه محصولات
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => update({ category: cat.id })}
              className={`w-full text-right py-1.5 px-2 rounded-lg transition-colors cursor-pointer flex items-center justify-between ${
                filters.category === cat.id
                  ? 'bg-[#202224] text-white font-medium'
                  : 'text-[#68645E] hover:bg-[#F5EFEB]'
              }`}
            >
              <span>{cat.persianName}</span>
              <span className={`text-[10px] ${filters.category === cat.id ? 'text-white/80' : 'text-[#8F8B85]'}`}>
                {cat.englishName}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* 2. Skin Type */}
      <div className="border-t border-[#E8E2DA] pt-4">
        <h4 className="text-xs font-semibold text-[#202224] mb-2.5">نوع پوست</h4>
        <div className="space-y-1 text-xs">
          <button
            onClick={() => update({ skinType: 'all' })}
            className={`w-full text-right py-1.5 px-2 rounded-lg transition-colors cursor-pointer ${
              filters.skinType === 'all'
                ? 'bg-[#202224] text-white font-medium'
                : 'text-[#68645E] hover:bg-[#F5EFEB]'
            }`}
          >
            همه انواع پوست
          </button>
          {skinTypes.map((st) => (
            <button
              key={st.id}
              onClick={() => update({ skinType: st.id })}
              className={`w-full text-right py-1.5 px-2 rounded-lg transition-colors cursor-pointer ${
                filters.skinType === st.id
                  ? 'bg-[#202224] text-white font-medium'
                  : 'text-[#68645E] hover:bg-[#F5EFEB]'
              }`}
            >
              {st.persianName}
            </button>
          ))}
        </div>
      </div>

      {/* 3. Skin Concern */}
      <div className="border-t border-[#E8E2DA] pt-4">
        <h4 className="text-xs font-semibold text-[#202224] mb-2.5">نیاز و دغدغه پوست</h4>
        <div className="space-y-1 text-xs">
          <button
            onClick={() => update({ skinConcern: 'all' })}
            className={`w-full text-right py-1.5 px-2 rounded-lg transition-colors cursor-pointer ${
              filters.skinConcern === 'all'
                ? 'bg-[#202224] text-white font-medium'
                : 'text-[#68645E] hover:bg-[#F5EFEB]'
            }`}
          >
            همه نیازها
          </button>
          {skinConcerns.map((sc) => (
            <button
              key={sc.id}
              onClick={() => update({ skinConcern: sc.id })}
              className={`w-full text-right py-1.5 px-2 rounded-lg transition-colors cursor-pointer ${
                filters.skinConcern === sc.id
                  ? 'bg-[#202224] text-white font-medium'
                  : 'text-[#68645E] hover:bg-[#F5EFEB]'
              }`}
            >
              {sc.persianName}
            </button>
          ))}
        </div>
      </div>

      {/* 4. Key Ingredient */}
      <div className="border-t border-[#E8E2DA] pt-4">
        <h4 className="text-xs font-semibold text-[#202224] mb-2.5">ترکیب کلیدی</h4>
        <select
          value={filters.ingredient}
          onChange={(e) => update({ ingredient: e.target.value })}
          className="w-full text-xs bg-[#F5EFEB] border border-[#E8E2DA] rounded-lg p-2 text-[#202224] focus:outline-none"
        >
          <option value="all">همه ترکیبات</option>
          {ingredients.map((ing) => (
            <option key={ing.id} value={ing.persianName}>
              {ing.persianName}
            </option>
          ))}
        </select>
      </div>

      {/* 5. Toggles: Stock & Discount */}
      <div className="border-t border-[#E8E2DA] pt-4 space-y-2.5 text-xs text-[#202224]">
        <label className="flex items-center gap-2 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={filters.onlyInStock}
            onChange={(e) => update({ onlyInStock: e.target.checked })}
            className="rounded border-[#E8E2DA] text-[#202224] focus:ring-0 accent-[#202224]"
          />
          <span>فقط کالاهای موجود</span>
        </label>

        <label className="flex items-center gap-2 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={filters.onlyDiscounted}
            onChange={(e) => update({ onlyDiscounted: e.target.checked })}
            className="rounded border-[#E8E2DA] text-[#202224] focus:ring-0 accent-[#202224]"
          />
          <span>فقط کالاهای دارای تخفیف</span>
        </label>
      </div>
    </aside>
  );
};
