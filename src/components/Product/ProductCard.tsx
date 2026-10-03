import React, { useState } from 'react';
import { ShoppingBag, Check } from 'lucide-react';
import { Product } from '../../types';
import { Price } from './Price';
import { FavoriteButton } from './FavoriteButton';
import { SkinTypeBadge } from './SkinTypeBadge';
import { useCart } from '../../context/CartContext';
import { useNavigation } from '../../context/NavigationContext';

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const { navigate } = useNavigation();
  const [imageError, setImageError] = useState(false);
  const [isAddedFeedback, setIsAddedFeedback] = useState(false);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product);
    setIsAddedFeedback(true);
    setTimeout(() => setIsAddedFeedback(false), 1200);
  };

  const handleCardClick = () => {
    navigate({ name: 'product-details', productId: product.id });
  };

  return (
    <article
      onClick={handleCardClick}
      className="group flex flex-col bg-[#FAF8F5] border border-[#E8E2DA] rounded-xl overflow-hidden hover:border-[#68645E]/40 hover:shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
    >
      {/* Product Image Stage */}
      <div className="relative aspect-4/3 sm:aspect-square bg-[#F5EFEB] overflow-hidden">
        {!imageError ? (
          <img
            src={product.images[0]}
            alt={product.persianName}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImageError(true)}
            className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-500 ease-out"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#F5EFEB] to-[#EAE5DF]">
            <span className="text-2xl font-serif text-[#8F8B85] mb-2 font-display">LUMI</span>
            <span className="text-xs text-[#68645E] font-persian line-clamp-1">{product.persianName}</span>
          </div>
        )}

        {/* Favorite Button Overlay */}
        <div className="absolute top-3 left-3 z-10">
          <FavoriteButton productId={product.id} size="sm" />
        </div>

        {/* Subtle Editorial Tag (At most 1) */}
        {product.bestSeller && (
          <div className="absolute top-3 right-3 text-[10px] font-semibold text-[#202224] bg-[#FAF8F5]/90 backdrop-blur-xs px-2 py-0.5 rounded shadow-xs font-persian">
            پرفروش
          </div>
        )}
        {!product.bestSeller && product.newArrival && (
          <div className="absolute top-3 right-3 text-[10px] font-semibold text-[#68645E] bg-[#FAF8F5]/90 backdrop-blur-xs px-2 py-0.5 rounded shadow-xs font-persian">
            جدید
          </div>
        )}
      </div>

      {/* Product Details Section */}
      <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between gap-2.5">
        <div>
          {/* Metadata row: unboxed text with dot */}
          <div className="flex items-center gap-1.5 text-xs text-[#8F8B85] mb-1">
            <span>{product.categoryPersian}</span>
            <span aria-hidden="true">·</span>
            <span>{product.volume}</span>
          </div>

          {/* Title */}
          <h3 className="text-sm sm:text-base font-semibold text-[#202224] group-hover:text-[#68645E] transition-colors line-clamp-1">
            {product.persianName}
          </h3>

          {/* Short description */}
          <p className="text-xs text-[#68645E] line-clamp-1 mt-1 font-persian leading-relaxed">
            {product.shortDescription}
          </p>

          {/* Skin type indicator */}
          <div className="mt-2">
            <SkinTypeBadge skinTypes={product.skinTypes} />
          </div>
        </div>

        {/* Price & Action Row */}
        <div className="pt-2 border-t border-[#E8E2DA]/60 flex items-center justify-between gap-2 mt-auto">
          <Price
            price={product.price}
            oldPrice={product.oldPrice}
            discount={product.discount}
            size="sm"
          />

          <button
            onClick={handleQuickAdd}
            className={`flex items-center justify-center w-8 h-8 rounded-lg transition-colors cursor-pointer shrink-0 ${
              isAddedFeedback
                ? 'bg-[#8E9E88] text-white'
                : 'bg-[#F5EFEB] hover:bg-[#202224] text-[#202224] hover:text-[#FAF8F5]'
            }`}
            aria-label={`افزودن ${product.persianName} به سبد خرید`}
            title="افزودن سریع به سبد خرید"
          >
            {isAddedFeedback ? (
              <Check className="w-4 h-4 stroke-[2.5]" />
            ) : (
              <ShoppingBag className="w-4 h-4 stroke-[1.8]" />
            )}
          </button>
        </div>
      </div>
    </article>
  );
};
