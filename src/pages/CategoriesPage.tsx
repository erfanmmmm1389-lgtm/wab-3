import React from 'react';
import { useNavigation } from '../context/NavigationContext';
import { categories } from '../data/categories';
import { Breadcrumb } from '../components/Common/Breadcrumb';
import { CategoryCard } from '../components/Cards/CategoryCard';

export const CategoriesPage: React.FC = () => {
  const { navigate } = useNavigation();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-10">
      {/* Breadcrumb */}
      <Breadcrumb items={[{ label: 'دسته‌بندی‌های مراقبتی' }]} />

      {/* Header */}
      <div className="bg-[#F5EFEB] rounded-3xl p-6 sm:p-10 border border-[#E8E2DA]">
        <span className="text-xs font-display uppercase tracking-widest text-[#8F8B85] block mb-2">
          CURATED PRODUCT CATEGORIES
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#202224] tracking-tight">
          دسته‌بندی‌های مراقبت از پوست لومی
        </h1>
        <p className="text-xs sm:text-sm text-[#68645E] mt-2 font-persian max-w-xl leading-relaxed">
          کاوش بر اساس مرحله استفاده در روتین؛ از پاک‌کننده‌های ملایم تا سرم‌های هدفمند و ضدآفتاب‌های روزانه.
        </p>
      </div>

      {/* Grid of Categories */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat) => (
          <div key={cat.id} className="space-y-2">
            <CategoryCard category={cat} />
            <p className="text-xs text-[#68645E] px-1 font-persian leading-relaxed">
              {cat.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
