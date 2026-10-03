import React from 'react';
import { useNavigation } from '../context/NavigationContext';
import { useFavorites } from '../context/FavoritesContext';
import { products } from '../data/products';
import { Breadcrumb } from '../components/Common/Breadcrumb';
import { ProductGrid } from '../components/Product/ProductGrid';
import { EmptyState } from '../components/Common/EmptyState';
import { Heart } from 'lucide-react';

export const FavoritesPage: React.FC = () => {
  const { navigate } = useNavigation();
  const { favoriteIds } = useFavorites();

  const favoriteProducts = products.filter((p) => favoriteIds.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
      {/* Breadcrumb */}
      <Breadcrumb items={[{ label: 'علاقه‌مندی‌ها' }]} />

      {/* Header */}
      <div className="bg-[#F5EFEB] rounded-3xl p-6 sm:p-10 border border-[#E8E2DA]">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#202224] tracking-tight">
          محصولات مورد علاقه شما
        </h1>
        <p className="text-xs sm:text-sm text-[#68645E] mt-2 font-persian">
          فرمولاسیون‌هایی که برای بررسی و خرید بعدی نشان کرده‌اید.
        </p>
      </div>

      {favoriteProducts.length === 0 ? (
        <EmptyState
          icon={Heart}
          title="هنوز محصولی به علاقه‌مندی‌ها اضافه نکرده‌اید."
          description="با کلیک بر روی آیکون قلب در کارت محصولات، می‌توانید موارد دلخواه خود را در این بخش ذخیره کنید."
          actionText="مشاهده محصولات فروشگاه"
          onAction={() => navigate({ name: 'shop' })}
        />
      ) : (
        <ProductGrid products={favoriteProducts} columns={4} />
      )}
    </div>
  );
};
