import React, { useState } from 'react';
import { X, ShoppingBag, ArrowLeft, Check, Tag } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useNavigation } from '../../context/NavigationContext';
import { formatPrice, toPersianDigits } from '../../utils/formatPrice';
import { CartItemRow } from './CartItemRow';

export const CartDrawer: React.FC = () => {
  const {
    items,
    isCartDrawerOpen,
    setIsCartDrawerOpen,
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

  if (!isCartDrawerOpen) return null;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputCode.trim()) return;
    const res = applyPromoCode(inputCode);
    setPromoFeedback(res);
    if (res.success) setInputCode('');
  };

  const handleCheckout = () => {
    setIsCartDrawerOpen(false);
    navigate({ name: 'checkout' });
  };

  const handleViewCartPage = () => {
    setIsCartDrawerOpen(false);
    navigate({ name: 'cart' });
  };

  const amountRemainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const shippingProgress = Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100));

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
        onClick={() => setIsCartDrawerOpen(false)}
      />

      {/* Drawer */}
      <div className="relative w-full max-w-md bg-[#FAF8F5] h-full shadow-2xl z-10 flex flex-col justify-between">
        {/* Drawer Header */}
        <div className="p-4 sm:p-5 border-b border-[#E8E2DA] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#202224]" />
            <h2 className="text-base font-bold text-[#202224] font-persian">
              سبد خرید شما ({toPersianDigits(itemCount)})
            </h2>
          </div>
          <button
            onClick={() => setIsCartDrawerOpen(false)}
            className="w-8 h-8 flex items-center justify-center text-[#8F8B85] hover:text-[#202224] rounded-full hover:bg-[#F5EFEB] transition-colors"
            aria-label="بستن سبد خرید"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Progress Indicator */}
        {items.length > 0 && (
          <div className="bg-[#F5EFEB] px-4 py-2.5 border-b border-[#E8E2DA] text-xs">
            {amountRemainingForFreeShipping > 0 ? (
              <p className="text-[#68645E]">
                فقط <span className="font-bold text-[#202224] font-persian">{formatPrice(amountRemainingForFreeShipping)}</span> تا ارسال رایگان باقیست!
              </p>
            ) : (
              <p className="text-[#8E9E88] font-semibold flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5" />
                سفارش شما مشمول ارسال رایگان شد!
              </p>
            )}
            <div className="w-full bg-[#E8E2DA] h-1.5 rounded-full mt-2 overflow-hidden">
              <div
                className="bg-[#202224] h-full rounded-full transition-all duration-300"
                style={{ width: `${shippingProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* Cart Items Scroll Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 divide-y divide-[#E8E2DA]">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#F5EFEB] flex items-center justify-center text-[#8F8B85]">
                <ShoppingBag className="w-8 h-8 stroke-[1.5]" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-[#202224]">سبد خرید شما خالی است</h3>
                <p className="text-xs text-[#8F8B85] mt-1 max-w-xs">
                  محصولات متناسب با نوع پوست و روتین مورد نظر خود را انتخاب و به سبد اضافه کنید.
                </p>
              </div>
              <button
                onClick={() => {
                  setIsCartDrawerOpen(false);
                  navigate({ name: 'shop' });
                }}
                className="bg-[#202224] text-white text-xs font-medium px-5 py-2.5 rounded-lg hover:bg-[#34373A] transition-colors"
              >
                مشاهده محصولات فروشگاه
              </button>
            </div>
          ) : (
            <div className="space-y-1">
              {items.map((item) => (
                <CartItemRow
                  key={`${item.product.id}-${item.selectedVolume.size}`}
                  item={item}
                />
              ))}
            </div>
          )}
        </div>

        {/* Drawer Footer / Summary */}
        {items.length > 0 && (
          <div className="p-4 sm:p-5 border-t border-[#E8E2DA] bg-[#FAF8F5] space-y-3">
            {/* Promo Code Input */}
            <form onSubmit={handleApplyPromo} className="flex gap-2">
              <div className="relative flex-1">
                <Tag className="w-3.5 h-3.5 text-[#8F8B85] absolute right-2.5 top-3" />
                <input
                  type="text"
                  value={inputCode}
                  onChange={(e) => setInputCode(e.target.value)}
                  placeholder="کد تخفیف (مثال: LUMI10)"
                  className="w-full text-xs pr-8 pl-3 py-2 bg-[#F5EFEB] border border-[#E8E2DA] rounded-lg focus:outline-none focus:border-[#202224] font-persian uppercase"
                />
              </div>
              <button
                type="submit"
                className="bg-[#202224] text-[#FAF8F5] text-xs font-medium px-4 py-2 rounded-lg hover:bg-[#34373A] transition-colors shrink-0"
              >
                اعمال
              </button>
            </form>

            {promoFeedback && (
              <p className={`text-[11px] ${promoFeedback.success ? 'text-[#8E9E88]' : 'text-[#B87063]'}`}>
                {promoFeedback.message}
              </p>
            )}

            {promoCode && (
              <div className="flex items-center justify-between text-xs text-[#8E9E88] bg-[#EEF2EC] px-2.5 py-1.5 rounded">
                <span>کد تخفیف فعال: {promoCode}</span>
                <button
                  type="button"
                  onClick={removePromoCode}
                  className="text-xs text-[#B87063] hover:underline"
                >
                  حذف
                </button>
              </div>
            )}

            {/* Calculations Breakdown */}
            <div className="space-y-1.5 text-xs text-[#68645E] pt-1">
              <div className="flex justify-between">
                <span>مجموع اقلام:</span>
                <span className="font-persian font-medium text-[#202224]">{formatPrice(subtotal)}</span>
              </div>

              {discountAmount > 0 && (
                <div className="flex justify-between text-[#B87063]">
                  <span>تخفیف:</span>
                  <span className="font-persian font-medium">- {formatPrice(discountAmount)}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>هزینه ارسال:</span>
                <span className="font-persian font-medium text-[#202224]">
                  {shippingFee === 0 ? (
                    <span className="text-[#8E9E88] font-bold">رایگان</span>
                  ) : (
                    formatPrice(shippingFee)
                  )}
                </span>
              </div>

              <div className="flex justify-between text-sm font-bold text-[#202224] pt-2 border-t border-[#E8E2DA]">
                <span>مبلغ قابل پرداخت:</span>
                <span className="font-persian">{formatPrice(finalTotal)}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                onClick={handleViewCartPage}
                className="w-full text-center text-xs font-semibold py-2.5 border border-[#E8E2DA] hover:bg-[#F5EFEB] rounded-xl transition-colors text-[#202224]"
              >
                مشاهده سبد کامل
              </button>
              <button
                onClick={handleCheckout}
                className="w-full text-center text-xs font-semibold py-2.5 bg-[#202224] hover:bg-[#34373A] text-white rounded-xl transition-colors flex items-center justify-center gap-1.5"
              >
                <span>تسویه حساب</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
