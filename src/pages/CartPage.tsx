import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigation } from '../context/NavigationContext';
import { Breadcrumb } from '../components/Common/Breadcrumb';
import { EmptyState } from '../components/Common/EmptyState';
import { formatPrice, toPersianDigits } from '../utils/formatPrice';
import { QuantitySelector } from '../components/Product/QuantitySelector';
import { ShoppingBag, Trash2, ArrowLeft, Tag, ShieldCheck, Truck } from 'lucide-react';

export const CartPage: React.FC = () => {
  const {
    items,
    updateQuantity,
    updateVolume,
    removeFromCart,
    clearCart,
    subtotal,
    discountAmount,
    shippingFee,
    freeShippingThreshold,
    finalTotal,
    itemCount,
    promoCode,
    applyPromoCode,
    removePromoCode,
  } = useCart();
  const { navigate } = useNavigation();

  const [inputCode, setInputCode] = useState('');
  const [promoFeedback, setPromoFeedback] = useState<{ success: boolean; message: string } | null>(null);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputCode.trim()) return;
    const res = applyPromoCode(inputCode);
    setPromoFeedback(res);
    if (res.success) setInputCode('');
  };

  const amountRemainingForFree = Math.max(0, freeShippingThreshold - subtotal);

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
        <Breadcrumb items={[{ label: 'سبد خرید' }]} />
        <EmptyState
          icon={ShoppingBag}
          title="سبد خرید شما خالی است"
          description="هنوز محصولی را به سبد خرید خود اضافه نکرده‌اید. با مراجعه به بخش محصولات، روتین مورد نظر خود را آغاز کنید."
          actionText="مشاهده محصولات فروشگاه"
          onAction={() => navigate({ name: 'shop' })}
        />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
      {/* Breadcrumb */}
      <Breadcrumb items={[{ label: 'سبد خرید' }]} />

      <div className="flex items-baseline justify-between border-b border-[#E8E2DA] pb-4">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#202224] tracking-tight">
          سبد خرید ({toPersianDigits(itemCount)} قلم کالا)
        </h1>
        <button
          onClick={clearCart}
          className="text-xs text-[#8F8B85] hover:text-[#B87063] transition-colors cursor-pointer"
        >
          خالی کردن سبد
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Items Table / Cards (8 cols) */}
        <div className="lg:col-span-8 bg-[#FAF8F5] border border-[#E8E2DA] rounded-3xl p-4 sm:p-6 divide-y divide-[#E8E2DA]">
          {items.map((item) => (
            <div
              key={`${item.product.id}-${item.selectedVolume.size}`}
              className="py-5 first:pt-0 last:pb-0 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            >
              {/* Product Info */}
              <div className="flex items-center gap-4">
                <div
                  onClick={() => navigate({ name: 'product-details', productId: item.product.id })}
                  className="w-20 h-20 bg-[#F5EFEB] rounded-2xl overflow-hidden shrink-0 border border-[#E8E2DA] cursor-pointer"
                >
                  <img
                    src={item.product.images[0]}
                    alt={item.product.persianName}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="space-y-1">
                  <span className="text-[11px] text-[#8F8B85]">{item.product.categoryPersian}</span>
                  <h3
                    onClick={() => navigate({ name: 'product-details', productId: item.product.id })}
                    className="text-sm font-bold text-[#202224] hover:text-[#68645E] cursor-pointer transition-colors"
                  >
                    {item.product.persianName}
                  </h3>

                  {/* Volume Switcher */}
                  <div className="flex items-center gap-2 pt-1 text-xs text-[#68645E]">
                    <span>حجم انتخابی:</span>
                    {item.product.availableVolumes.length > 1 ? (
                      <select
                        value={item.selectedVolume.size}
                        onChange={(e) => {
                          const targetVol = item.product.availableVolumes.find(
                            (v) => v.size === e.target.value
                          );
                          if (targetVol) {
                            updateVolume(item.product.id, item.selectedVolume.size, targetVol);
                          }
                        }}
                        className="bg-[#F5EFEB] border border-[#E8E2DA] rounded px-2 py-0.5 font-persian focus:outline-none"
                      >
                        {item.product.availableVolumes.map((vol) => (
                          <option key={vol.size} value={vol.size}>
                            {vol.persianSize}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <span className="font-semibold text-[#202224]">{item.selectedVolume.persianSize}</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Quantity, Total & Remove */}
              <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pt-2 sm:pt-0">
                <QuantitySelector
                  quantity={item.quantity}
                  onIncrement={() => updateQuantity(item.product.id, item.selectedVolume.size, item.quantity + 1)}
                  onDecrement={() => updateQuantity(item.product.id, item.selectedVolume.size, item.quantity - 1)}
                  size="md"
                />

                <div className="text-left font-persian min-w-[100px]">
                  <span className="text-base font-bold text-[#202224]">
                    {formatPrice(item.calculatedPrice * item.quantity)}
                  </span>
                  {item.quantity > 1 && (
                    <span className="block text-[11px] text-[#8F8B85]">
                      هر عدد: {formatPrice(item.calculatedPrice)}
                    </span>
                  )}
                </div>

                <button
                  onClick={() => removeFromCart(item.product.id, item.selectedVolume.size)}
                  className="text-[#8F8B85] hover:text-[#B87063] transition-colors p-2"
                  aria-label="حذف از سبد"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary (4 cols) */}
        <div className="lg:col-span-4 bg-[#FAF8F5] border border-[#E8E2DA] rounded-3xl p-6 space-y-6 sticky top-28">
          <h2 className="text-lg font-bold text-[#202224] pb-3 border-b border-[#E8E2DA]">
            خلاصه صورت‌حساب
          </h2>

          {/* Free Shipping Alert */}
          <div className="bg-[#F5EFEB] rounded-2xl p-4 text-xs space-y-2">
            <div className="flex items-center gap-2 text-[#202224] font-medium">
              <Truck className="w-4 h-4 text-[#8E9E88]" />
              {amountRemainingForFree > 0 ? (
                <span>
                  فقط <span className="font-bold font-persian">{formatPrice(amountRemainingForFree)}</span> تا ارسال رایگان
                </span>
              ) : (
                <span className="text-[#8E9E88] font-bold">تبریک! سفارش شما مشمول ارسال رایگان است.</span>
              )}
            </div>
            <div className="w-full bg-[#E8E2DA] h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-[#202224] h-full rounded-full transition-all"
                style={{ width: `${Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100))}%` }}
              />
            </div>
          </div>

          {/* Promo Code Form */}
          <form onSubmit={handleApplyPromo} className="space-y-2">
            <label className="text-xs font-semibold text-[#202224] block">کد تخفیف دارید؟</label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Tag className="w-3.5 h-3.5 text-[#8F8B85] absolute right-2.5 top-3" />
                <input
                  type="text"
                  value={inputCode}
                  onChange={(e) => setInputCode(e.target.value)}
                  placeholder="LUMI10"
                  className="w-full text-xs pr-8 pl-3 py-2.5 bg-[#F5EFEB] border border-[#E8E2DA] rounded-xl focus:outline-none uppercase font-display"
                />
              </div>
              <button
                type="submit"
                className="bg-[#202224] text-white text-xs font-semibold px-4 py-2.5 rounded-xl hover:bg-[#34373A] transition-colors"
              >
                اعمال
              </button>
            </div>
            {promoFeedback && (
              <p className={`text-[11px] ${promoFeedback.success ? 'text-[#8E9E88]' : 'text-[#B87063]'}`}>
                {promoFeedback.message}
              </p>
            )}
            {promoCode && (
              <div className="flex items-center justify-between text-xs text-[#8E9E88] bg-[#EEF2EC] px-3 py-1.5 rounded-lg">
                <span>تخفیف فعال: {promoCode}</span>
                <button type="button" onClick={removePromoCode} className="text-[#B87063] hover:underline">
                  حذف
                </button>
              </div>
            )}
          </form>

          {/* Financial Breakdown */}
          <div className="space-y-3 text-xs text-[#68645E] pt-2 border-t border-[#E8E2DA]">
            <div className="flex justify-between">
              <span>قیمت اقلام ({toPersianDigits(itemCount)} عدد):</span>
              <span className="font-persian font-medium text-[#202224]">{formatPrice(subtotal)}</span>
            </div>

            {discountAmount > 0 && (
              <div className="flex justify-between text-[#B87063]">
                <span>تخفیف اعمال‌شده:</span>
                <span className="font-persian font-medium">- {formatPrice(discountAmount)}</span>
              </div>
            )}

            <div className="flex justify-between">
              <span>هزینه بسته‌بندی و ارسال:</span>
              <span className="font-persian font-medium text-[#202224]">
                {shippingFee === 0 ? <span className="text-[#8E9E88] font-bold">رایگان</span> : formatPrice(shippingFee)}
              </span>
            </div>

            <div className="flex justify-between text-base font-bold text-[#202224] pt-3 border-t border-[#E8E2DA]">
              <span>مبلغ نهایی پرداخت:</span>
              <span className="font-persian">{formatPrice(finalTotal)}</span>
            </div>
          </div>

          {/* CTA */}
          <button
            onClick={() => navigate({ name: 'checkout' })}
            className="w-full bg-[#202224] hover:bg-[#34373A] text-white text-xs sm:text-sm font-semibold py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs"
          >
            <span>ادامه جهت ثبت سفارش</span>
            <ArrowLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#8F8B85]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#8E9E88]" />
            <span>پرداخت امن و پشتیبانی اختصاصی لومی</span>
          </div>
        </div>
      </div>
    </div>
  );
};
