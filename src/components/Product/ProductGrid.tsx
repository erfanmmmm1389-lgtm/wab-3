import React from 'react';
import { Product } from '../../types';
import { ProductCard } from './ProductCard';

interface ProductGridProps {
  products: Product[];
  emptyMessage?: string;
  columns?: 3 | 4;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  emptyMessage = 'محصولی با این مشخصات یافت نشد.',
  columns = 4,
}) => {
  if (products.length === 0) {
    return (
      <div className="py-16 text-center text-[#8F8B85] border border-dashed border-[#E8E2DA] rounded-2xl bg-[#FAF8F5]">
        <p className="text-base font-medium text-[#202224]">{emptyMessage}</p>
        <p className="text-xs mt-1.5 text-[#8F8B85]">فیلترهای انتخابی را تغییر داده یا جستجوی دیگری انجام دهید.</p>
      </div>
    );
  }

  const colClass = columns === 3 
    ? 'grid-cols-2 md:grid-cols-3 lg:grid-cols-3' 
    : 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4';

  return (
    <div className={`grid ${colClass} gap-3 sm:gap-4 lg:gap-6`}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};
