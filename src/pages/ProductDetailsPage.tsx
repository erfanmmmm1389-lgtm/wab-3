import React from 'react';
import { useNavigation } from '../context/NavigationContext';
import { products } from '../data/products';
import { reviews } from '../data/reviews';
import { Breadcrumb } from '../components/Common/Breadcrumb';
import { ImageGallery } from '../components/ProductDetails/ImageGallery';
import { ProductInfo } from '../components/ProductDetails/ProductInfo';
import { ProductBenefits } from '../components/ProductDetails/ProductBenefits';
import { ProductIngredients } from '../components/ProductDetails/ProductIngredients';
import { ProductUsage } from '../components/ProductDetails/ProductUsage';
import { ReviewCard } from '../components/Cards/ReviewCard';
import { ProductCard } from '../components/Product/ProductCard';
import { SectionHeader } from '../components/Common/SectionHeader';
import { EmptyState } from '../components/Common/EmptyState';
import { AlertCircle } from 'lucide-react';

interface ProductDetailsPageProps {
  productId: string;
}

export const ProductDetailsPage: React.FC<ProductDetailsPageProps> = ({ productId }) => {
  const { navigate } = useNavigation();

  const product = products.find((p) => p.id === productId);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16">
        <EmptyState
          icon={AlertCircle}
          title="محصول مورد نظر یافت نشد"
          description="ممکن است آدرس محصول تغییر کرده یا از دسترس خارج شده باشد."
          actionText="بازگشت به فروشگاه"
          onAction={() => navigate({ name: 'shop' })}
        />
      </div>
    );
  }

  // Related products from same category or skin type
  const relatedProducts = products
    .filter((p) => p.id !== product.id && (p.category === product.category || p.skinTypes.some((st) => product.skinTypes.includes(st))))
    .slice(0, 4);

  // Reviews for this product (or general fallback reviews)
  const productReviews = reviews.filter((r) => r.productId === product.id);
  const displayedReviews = productReviews.length > 0 ? productReviews : reviews.slice(0, 2);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-12 sm:space-y-16">
      {/* Breadcrumb */}
      <Breadcrumb
        items={[
          { label: 'فروشگاه', onClick: () => navigate({ name: 'shop' }) },
          {
            label: product.categoryPersian,
            onClick: () => navigate({ name: 'shop', filterOverride: { category: product.category } }),
          },
          { label: product.persianName },
        ]}
      />

      {/* Main Top Section: Gallery (Left) & Contiguous Purchase Module (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Gallery */}
        <div className="lg:col-span-7">
          <ImageGallery images={product.images} productName={product.persianName} />
        </div>

        {/* Purchase Info */}
        <div className="lg:col-span-5 sticky top-28">
          <ProductInfo product={product} />
        </div>
      </div>

      {/* Detailed Technical Sections: Benefits, Ingredients, Usage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-6 border-t border-[#E8E2DA]">
        <div className="lg:col-span-6 space-y-6">
          <ProductBenefits benefits={product.benefits} skinTypes={product.skinTypes} />
          <ProductUsage steps={product.howToUse} />
        </div>

        <div className="lg:col-span-6 space-y-6">
          <ProductIngredients
            ingredients={product.ingredients}
            details={product.ingredientDetails}
          />

          {/* Description Prose */}
          <div className="bg-[#FAF8F5] border border-[#E8E2DA] rounded-2xl p-5 sm:p-6 space-y-3">
            <h3 className="text-base font-bold text-[#202224]">درباره فرمولاسیون</h3>
            <p className="text-xs sm:text-sm text-[#68645E] leading-relaxed font-persian">
              {product.description}
            </p>
          </div>
        </div>
      </div>

      {/* Customer Reviews Section */}
      <section className="pt-6 border-t border-[#E8E2DA]">
        <SectionHeader
          title="نظرات و تجربیات مصرف‌کنندگان"
          subtitle="بازخوردهای تاییدشده در مورد بافت و اثربخشی این محصول"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {displayedReviews.map((rev) => (
            <ReviewCard key={rev.id} review={rev} />
          ))}
        </div>
      </section>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <section className="pt-6 border-t border-[#E8E2DA]">
          <SectionHeader
            title="محصولات مکمل و مشابه"
            subtitle="پیشنهاد لومی برای تکمیل روتین مراقبتی شما"
            actionText="مشاهده تمام محصولات"
            onAction={() => navigate({ name: 'shop' })}
          />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
