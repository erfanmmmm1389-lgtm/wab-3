import React from 'react';
import { CategoryInfo } from '../../types';
import { useNavigation } from '../../context/NavigationContext';
import { toPersianDigits } from '../../utils/formatPrice';

interface CategoryCardProps {
  category: CategoryInfo;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({ category }) => {
  const { navigate } = useNavigation();

  return (
    <article
      onClick={() => navigate({ name: 'shop', filterOverride: { category: category.id } })}
      className="group relative rounded-2xl overflow-hidden border border-[#E8E2DA] bg-[#FAF8F5] cursor-pointer hover:border-[#68645E]/40 hover:-translate-y-0.5 transition-all duration-200"
    >
      <div className="aspect-4/3 w-full bg-[#F5EFEB] overflow-hidden">
        <img
          src={category.image}
          alt={category.persianName}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
      </div>

      <div className="absolute bottom-0 inset-x-0 p-4 text-white">
        <span className="text-[10px] tracking-wider uppercase font-display text-white/70 block mb-0.5">
          {category.englishName}
        </span>
        <div className="flex items-baseline justify-between">
          <h3 className="text-base sm:text-lg font-bold font-persian">
            {category.persianName}
          </h3>
          <span className="text-xs text-white/80 font-persian">
            {toPersianDigits(category.productCount)} محصول
          </span>
        </div>
      </div>
    </article>
  );
};
