import React from 'react';
import { X, RotateCcw } from 'lucide-react';
import { FilterState } from '../../types';
import { categories } from '../../data/categories';
import { skinTypes, skinConcerns } from '../../data/skinTypes';
import { ingredients } from '../../data/ingredients';

interface FilterDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  filters: FilterState;
  onChange: (updated: FilterState) => void;
  onReset: () => void;
}

export const FilterDrawer: React.FC<FilterDrawerProps> = ({
  isOpen,
  onClose,
  filters,
  onChange,
  onReset,
}) => {
  if (!isOpen) return null;

  const update = (partial: Partial<FilterState>) => {
    onChange({ ...filters, ...partial });
  };

  return (
    <div className="fixed inset-0 z-50 flex lg:hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="relative w-full max-w-sm bg-[#FAF8F5] h-full shadow-2xl z-10 flex flex-col justify-between overflow-hidden">
        {/* Header */}
        <div className="p-4 border-b border-[#E8E2DA] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h3 className="text-base font-bold text-[#202224]">فیلترهای پیشرفته</h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center text-[#8F8B85] hover:text-[#202224] rounded-full hover:bg-[#F5EFEB]"
            aria-label="بستن فیلترها"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Filters Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-5">
          {/* Categories */}
          <div>
            <h4 className="text-xs font-bold text-[#202224] mb-2">دسته‌بندی</h4>
            <div className="flex flex-wrap gap-1.5">
              <button
                onClick={() => update({ category: 'all' })}
                className={`text-xs px-3 py-1.5 rounded-lg border transition-colors ${
                  filters.category === 'all'
                    ? 'bg-[#202224] text-white border-[#202224]'
                    : 'bg-[#F5EFEB] text-[#68645E] border-[#E8E2DA]'
                }`}
              >
                همه
              </button>
              {categories.map((c) => (
                <button
                  key={c.id}
                  onClick={() => update({ category: c.id })}
                  className={`text-xs px-3 py-1.5 rounded-lg border transition-colors ${
                    filters.category === c.id
                      ? 'bg-[#202224] text-white border-[#202224]'
                      : 'bg-[#F5EFEB] text-[#68645E] border-[#E8E2DA]'
                  }`}
                >
                  {c.persianName}
                </button>
              ))}
            </div>
          </div>

          {/* Skin Type */}
          <div className="border-t border-[#E8E2DA] pt-4">
            <h4 className="text-xs font-bold text-[#202224] mb-2">نوع پوست</h4>
            <div className="flex flex-wrap gap-1.5">
              <button
                onClick={() => update({ skinType: 'all' })}
                className={`text-xs px-3 py-1.5 rounded-lg border transition-colors ${
                  filters.skinType === 'all'
                    ? 'bg-[#202224] text-white border-[#202224]'
                    : 'bg-[#F5EFEB] text-[#68645E] border-[#E8E2DA]'
                }`}
              >
                همه پوست‌ها
              </button>
              {skinTypes.map((st) => (
                <button
                  key={st.id}
                  onClick={() => update({ skinType: st.id })}
                  className={`text-xs px-3 py-1.5 rounded-lg border transition-colors ${
                    filters.skinType === st.id
                      ? 'bg-[#202224] text-white border-[#202224]'
                      : 'bg-[#F5EFEB] text-[#68645E] border-[#E8E2DA]'
                  }`}
                >
                  {st.persianName}
                </button>
              ))}
            </div>
          </div>

          {/* Skin Concern */}
          <div className="border-t border-[#E8E2DA] pt-4">
            <h4 className="text-xs font-bold text-[#202224] mb-2">نیاز پوستی</h4>
            <div className="flex flex-wrap gap-1.5">
              <button
                onClick={() => update({ skinConcern: 'all' })}
                className={`text-xs px-3 py-1.5 rounded-lg border transition-colors ${
                  filters.skinConcern === 'all'
                    ? 'bg-[#202224] text-white border-[#202224]'
                    : 'bg-[#F5EFEB] text-[#68645E] border-[#E8E2DA]'
                }`}
              >
                همه نیازها
              </button>
              {skinConcerns.map((sc) => (
                <button
                  key={sc.id}
                  onClick={() => update({ skinConcern: sc.id })}
                  className={`text-xs px-3 py-1.5 rounded-lg border transition-colors ${
                    filters.skinConcern === sc.id
                      ? 'bg-[#202224] text-white border-[#202224]'
                      : 'bg-[#F5EFEB] text-[#68645E] border-[#E8E2DA]'
                  }`}
                >
                  {sc.persianName}
                </button>
              ))}
            </div>
          </div>

          {/* Key Ingredients */}
          <div className="border-t border-[#E8E2DA] pt-4">
            <h4 className="text-xs font-bold text-[#202224] mb-2">ترکیبات کلیدی</h4>
            <select
              value={filters.ingredient}
              onChange={(e) => update({ ingredient: e.target.value })}
              className="w-full text-xs bg-[#F5EFEB] border border-[#E8E2DA] rounded-lg p-2.5 text-[#202224] focus:outline-none"
            >
              <option value="all">همه ترکیبات</option>
              {ingredients.map((ing) => (
                <option key={ing.id} value={ing.persianName}>
                  {ing.persianName}
                </option>
              ))}
            </select>
          </div>

          {/* Toggles */}
          <div className="border-t border-[#E8E2DA] pt-4 space-y-3 text-xs">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.onlyInStock}
                onChange={(e) => update({ onlyInStock: e.target.checked })}
                className="rounded border-[#E8E2DA] accent-[#202224]"
              />
              <span>فقط کالاهای موجود در انبار</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.onlyDiscounted}
                onChange={(e) => update({ onlyDiscounted: e.target.checked })}
                className="rounded border-[#E8E2DA] accent-[#202224]"
              />
              <span>فقط کالاهای دارای تخفیف</span>
            </label>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-[#E8E2DA] bg-[#FAF8F5] grid grid-cols-2 gap-2">
          <button
            onClick={() => {
              onReset();
              onClose();
            }}
            className="flex items-center justify-center gap-1.5 text-xs font-medium py-3 border border-[#E8E2DA] rounded-xl text-[#68645E]"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>پاک کردن فیلترها</span>
          </button>

          <button
            onClick={onClose}
            className="text-xs font-semibold py-3 bg-[#202224] text-white rounded-xl hover:bg-[#34373A] transition-colors"
          >
            اعمال فیلتر
          </button>
        </div>
      </div>
    </div>
  );
};
