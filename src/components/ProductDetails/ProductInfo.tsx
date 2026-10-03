import React, { useState } from 'react';
import { Product, ProductVolume } from '../../types';
import { Rating } from '../Product/Rating';
import { FavoriteButton } from '../Product/FavoriteButton';
import { QuantitySelector } from '../Product/QuantitySelector';
import { formatPrice } from '../../utils/formatPrice';
import { useCart } from '../../context/CartContext';
import { useNavigation } from '../../context/NavigationContext';
import { ShoppingBag, Zap, Check, Shield } from 'lucide-react';

interface ProductInfoProps {
  product: Product;
}

export const ProductInfo: React.FC<ProductInfoProps> = ({ product }) => {
  const { addToCart } = useCart();
  const { navigate } = useNavigation();

  const [selectedVolume, setSelectedVolume] = useState<ProductVolume>(
    product.availableVolumes[0] || {
      size: product.volume,
      persianSize: product.volume,
      priceModifier: 1,
    }
  );
  const [quantity, setQuantity] = useState(1);
  const [addedAnimation, setAddedAnimation] = useState(false);

  const calculatedUnitPrice = Math.round(product.price * selectedVolume.priceModifier);
  const calculatedOldPrice = product.oldPrice
    ? Math.round(product.oldPrice * selectedVolume.priceModifier)
    : undefined;

  const handleAddToCart = () => {
    addToCart(product, selectedVolume, quantity);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 1500);
  };

  const handleBuyNow = () => {
    addToCart(product, selectedVolume, quantity);
    navigate({ name: 'checkout' });
  };

  return (
    <div className="space-y-6">
      {/* Category & English Name */}
      <div>
        <div className="flex items-center justify-between text-xs text-[#8F8B85] mb-1">
          <div className="flex items-center gap-2">
            <span>{product.categoryPersian}</span>
            <span aria-hidden="true">·</span>
            <span>{product.brand}</span>
          </div>

          <FavoriteButton productId={product.id} size="sm" />
        </div>

        <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#202224] tracking-tight">
          {product.persianName}
        </h1>

        <p className="text-xs text-[#8F8B85] font-display mt-1">
          {product.englishName}
        </p>
      </div>

      {/* Rating & Stock */}
      <div className="flex items-center justify-between py-2 border-y border-[#E8E2DA] text-xs">
        <Rating rating={product.rating} reviewCount={product.reviewCount} size="md" />

        <div className="flex items-center gap-1.5 text-[#8E9E88] font-medium">
          <span className="w-2 h-2 rounded-full bg-[#8E9E88]" />
          <span>موجود در انبار لومی</span>
        </div>
      </div>

      {/* Price Block */}
      <div className="bg-[#F5EFEB] rounded-2xl p-4 sm:p-5 flex items-baseline justify-between">
        <span className="text-xs sm:text-sm text-[#68645E]">قیمت محصول:</span>
        <div className="text-left font-persian">
          <div className="text-xl sm:text-2xl font-bold text-[#202224]">
            {formatPrice(calculatedUnitPrice * quantity)}
          </div>
          {calculatedOldPrice && (
            <div className="text-xs text-[#8F8B85] line-through mt-0.5">
              {formatPrice(calculatedOldPrice * quantity, false)} تومان
            </div>
          )}
        </div>
      </div>

      {/* Volume Selector */}
      {product.availableVolumes.length > 1 && (
        <div>
          <label className="text-xs font-bold text-[#202224] block mb-2 font-persian">
            انتخاب حجم: <span className="font-normal text-[#68645E]">({selectedVolume.persianSize})</span>
          </label>
          <div className="flex flex-wrap gap-2">
            {product.availableVolumes.map((vol) => {
              const isSelected = selectedVolume.size === vol.size;
              return (
                <button
                  key={vol.size}
                  onClick={() => setSelectedVolume(vol)}
                  className={`text-xs px-4 py-2.5 rounded-xl border transition-all cursor-pointer font-medium font-persian ${
                    isSelected
                      ? 'border-[#202224] bg-[#202224] text-white shadow-xs'
                      : 'border-[#E8E2DA] bg-[#FAF8F5] text-[#202224] hover:border-[#68645E]'
                  }`}
                >
                  {vol.persianSize}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Quantity & CTA Row */}
      <div className="space-y-3 pt-2">
        <div className="flex items-center gap-3">
          <div className="w-32 shrink-0">
            <QuantitySelector
              quantity={quantity}
              onIncrement={() => setQuantity((q) => q + 1)}
              onDecrement={() => setQuantity((q) => Math.max(1, q - 1))}
              max={product.stock}
            />
          </div>

          <button
            onClick={handleAddToCart}
            className={`flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs ${
              addedAnimation
                ? 'bg-[#8E9E88] text-white'
                : 'bg-[#202224] hover:bg-[#34373A] text-white'
            }`}
          >
            {addedAnimation ? (
              <>
                <Check className="w-4 h-4 stroke-[2.5]" />
                <span>به سبد اضافه شد</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" />
                <span>افزودن به سبد خرید</span>
              </>
            )}
          </button>
        </div>

        <button
          onClick={handleBuyNow}
          className="w-full py-3 px-4 rounded-xl text-xs sm:text-sm font-semibold bg-[#F5EFEB] hover:bg-[#EAE5DF] text-[#202224] border border-[#E8E2DA] transition-colors flex items-center justify-center gap-2 cursor-pointer"
        >
          <Zap className="w-4 h-4 text-[#D4A396]" />
          <span>خرید سریع و مستقیم</span>
        </button>
      </div>

      {/* Trust Mini-Badge */}
      <div className="pt-2 text-xs text-[#8F8B85] flex items-center gap-2">
        <Shield className="w-4 h-4 text-[#8E9E88] shrink-0" />
        <span>تضمین اصالت کالا و ارسال با بسته‌بندی ایمن ضدضربه</span>
      </div>
    </div>
  );
};
