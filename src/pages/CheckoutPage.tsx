import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigation } from '../context/NavigationContext';
import { Breadcrumb } from '../components/Common/Breadcrumb';
import { formatPrice, toPersianDigits } from '../utils/formatPrice';
import { CheckCircle2, ShieldCheck, Truck, ArrowLeft, PackageCheck } from 'lucide-react';

const IRAN_PROVINCES = [
  'تهران',
  'اصفهان',
  'فارس',
  'خراسان رضوی',
  'البرز',
  'آذربایجان شرقی',
  'مازندران',
  'گیلان',
  'خوزستان',
  'کرمان',
  'قم',
  'یزد',
  'مرکزی',
  'همدان',
  'قزوین',
];

export const CheckoutPage: React.FC = () => {
  const { items, subtotal, discountAmount, shippingFee, finalTotal, clearCart } = useCart();
  const { navigate } = useNavigation();

  // Form State
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [province, setProvince] = useState('تهران');
  const [city, setCity] = useState('تهران');
  const [address, setAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState<'express' | 'standard'>('standard');
  const [notes, setNotes] = useState('');

  // Validation & Success
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');

  const validateForm = () => {
    const err: Record<string, string> = {};
    if (!fullName.trim()) err.fullName = 'لطفاً نام و نام خانوادگی را وارد نمایید.';
    if (!mobile.trim()) {
      err.mobile = 'شماره موبایل الزامی است.';
    } else if (!/^09\d{9}$/.test(mobile.trim())) {
      err.mobile = 'شماره موبایل معتبر نیست (مثال: ۰۹۱۲۳۴۵۶۷۸۹)';
    }
    if (!address.trim()) err.address = 'لطفاً نشانی کامل پستی را وارد کنید.';
    if (!postalCode.trim() || postalCode.trim().length < 10) {
      err.postalCode = 'کد پستی ۱۰ رقمی معتبر الزامی است.';
    }
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const generatedNumber = `LUMI-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderNumber(generatedNumber);
    setIsSubmitted(true);
    clearCart();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // SUCCESS SCREEN
  if (isSubmitted) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12 text-center space-y-6">
        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#EEF2EC] text-[#8E9E88] flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-10 h-10 sm:w-12 sm:h-12" />
        </div>

        <div>
          <span className="text-xs font-display uppercase tracking-widest text-[#8E9E88] font-bold">
            ORDER CONFIRMED
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#202224] mt-1">
            سفارش شما با موفقیت ثبت شد
          </h1>
          <p className="text-xs sm:text-sm text-[#68645E] mt-2 font-persian">
            سپاس از اعتماد شما به لومی. فاکتور سفارش و کد رهگیری پستی به شماره <span className="font-bold text-[#202224] font-persian" dir="ltr">{mobile}</span> ارسال شد.
          </p>
        </div>

        {/* Order Details Card */}
        <div className="bg-[#FAF8F5] border border-[#E8E2DA] rounded-3xl p-6 text-right space-y-4">
          <div className="flex items-center justify-between border-b border-[#E8E2DA] pb-3 text-xs">
            <span className="text-[#8F8B85]">شماره سفارش:</span>
            <span className="font-mono font-bold text-[#202224] tracking-wider text-sm">
              {orderNumber}
            </span>
          </div>

          <div className="flex items-center justify-between border-b border-[#E8E2DA] pb-3 text-xs">
            <span className="text-[#8F8B85]">تحویل گیرنده:</span>
            <span className="font-semibold text-[#202224]">{fullName}</span>
          </div>

          <div className="flex items-center justify-between border-b border-[#E8E2DA] pb-3 text-xs">
            <span className="text-[#8F8B85]">آدرس ارسال:</span>
            <span className="font-semibold text-[#202224] max-w-xs text-left truncate">{province}، {city}، {address}</span>
          </div>

          <div className="flex items-center justify-between text-xs">
            <span className="text-[#8F8B85]">مبلغ نهایی پرداختی:</span>
            <span className="font-bold text-[#202224] font-persian text-sm">
              {formatPrice(finalTotal)}
            </span>
          </div>
        </div>

        <div className="flex justify-center gap-3 pt-4">
          <button
            onClick={() => navigate({ name: 'home' })}
            className="bg-[#202224] hover:bg-[#34373A] text-white text-xs sm:text-sm font-semibold px-6 py-3 rounded-xl transition-colors cursor-pointer"
          >
            بازگشت به صفحه اصلی
          </button>
          <button
            onClick={() => navigate({ name: 'shop' })}
            className="bg-[#FAF8F5] hover:bg-[#F5EFEB] text-[#202224] border border-[#E8E2DA] text-xs sm:text-sm font-semibold px-6 py-3 rounded-xl transition-colors cursor-pointer"
          >
            ادامه خرید از فروشگاه
          </button>
        </div>
      </div>
    );
  }

  // If cart is empty and not submitted yet
  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="text-xl font-bold text-[#202224]">سبد خرید شما برای تسویه خالی است.</h2>
        <button
          onClick={() => navigate({ name: 'shop' })}
          className="bg-[#202224] text-white text-xs font-semibold px-6 py-3 rounded-xl"
        >
          مشاهده فروشگاه
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
      {/* Breadcrumb */}
      <Breadcrumb
        items={[
          { label: 'سبد خرید', onClick: () => navigate({ name: 'cart' }) },
          { label: 'تسویه حساب و ثبت نهایی' },
        ]}
      />

      <div className="border-b border-[#E8E2DA] pb-4">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#202224] tracking-tight">
          ثبت نهایی و مشخصات ارسال
        </h1>
        <p className="text-xs sm:text-sm text-[#68645E] mt-1 font-persian">
          لطفاً اطلاعات گیرنده و نشانی دقیق تحویل مرسوله را وارد فرمایید.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form Fields (8 cols) */}
        <div className="lg:col-span-8 bg-[#FAF8F5] border border-[#E8E2DA] rounded-3xl p-6 sm:p-8 space-y-6">
          {/* Section 1: Receiver Details */}
          <div>
            <h2 className="text-base font-bold text-[#202224] mb-4 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#202224] text-white text-xs flex items-center justify-center font-persian">
                ۱
              </span>
              <span>مشخصات گیرنده</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="font-semibold text-[#202224] block mb-1.5">
                  نام و نام خانوادگی <span className="text-[#B87063]">*</span>
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="مثال: مریم احمدی"
                  className="w-full p-3 bg-[#F5EFEB] border border-[#E8E2DA] rounded-xl text-[#202224] focus:outline-none focus:border-[#202224]"
                />
                {errors.fullName && <p className="text-[#B87063] text-[11px] mt-1">{errors.fullName}</p>}
              </div>

              <div>
                <label className="font-semibold text-[#202224] block mb-1.5">
                  شماره موبایل <span className="text-[#B87063]">*</span>
                </label>
                <input
                  type="tel"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                  dir="ltr"
                  className="w-full p-3 bg-[#F5EFEB] border border-[#E8E2DA] rounded-xl text-[#202224] text-right focus:outline-none focus:border-[#202224] font-persian"
                />
                {errors.mobile && <p className="text-[#B87063] text-[11px] mt-1">{errors.mobile}</p>}
              </div>
            </div>
          </div>

          {/* Section 2: Address */}
          <div className="border-t border-[#E8E2DA] pt-6">
            <h2 className="text-base font-bold text-[#202224] mb-4 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#202224] text-white text-xs flex items-center justify-center font-persian">
                ۲
              </span>
              <span>نشانی دقیق ارسال</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs mb-4">
              <div>
                <label className="font-semibold text-[#202224] block mb-1.5">استان</label>
                <select
                  value={province}
                  onChange={(e) => setProvince(e.target.value)}
                  className="w-full p-3 bg-[#F5EFEB] border border-[#E8E2DA] rounded-xl text-[#202224] focus:outline-none"
                >
                  {IRAN_PROVINCES.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-semibold text-[#202224] block mb-1.5">شهر</label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="نام شهر"
                  className="w-full p-3 bg-[#F5EFEB] border border-[#E8E2DA] rounded-xl text-[#202224] focus:outline-none"
                />
              </div>

              <div>
                <label className="font-semibold text-[#202224] block mb-1.5">
                  کد پستی ۱۰ رقمی <span className="text-[#B87063]">*</span>
                </label>
                <input
                  type="text"
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  placeholder="۱۲۳۴۵۶۷۸۹۰"
                  maxLength={10}
                  dir="ltr"
                  className="w-full p-3 bg-[#F5EFEB] border border-[#E8E2DA] rounded-xl text-[#202224] text-right focus:outline-none font-persian"
                />
                {errors.postalCode && <p className="text-[#B87063] text-[11px] mt-1">{errors.postalCode}</p>}
              </div>
            </div>

            <div className="text-xs">
              <label className="font-semibold text-[#202224] block mb-1.5">
                نشانی پستی کامل (خیابان، کوچه، پلاک، واحد) <span className="text-[#B87063]">*</span>
              </label>
              <textarea
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                rows={2}
                placeholder="نشانی دقیق خود را برای تحویل مامور پست یا پیک بنویسید..."
                className="w-full p-3 bg-[#F5EFEB] border border-[#E8E2DA] rounded-xl text-[#202224] focus:outline-none"
              />
              {errors.address && <p className="text-[#B87063] text-[11px] mt-1">{errors.address}</p>}
            </div>
          </div>

          {/* Section 3: Shipping Method */}
          <div className="border-t border-[#E8E2DA] pt-6">
            <h2 className="text-base font-bold text-[#202224] mb-4 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#202224] text-white text-xs flex items-center justify-center font-persian">
                ۳
              </span>
              <span>روش ارسال مرسوله</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <label
                className={`p-4 rounded-2xl border cursor-pointer flex items-start gap-3 transition-colors ${
                  deliveryMethod === 'standard'
                    ? 'border-[#202224] bg-[#F5EFEB]'
                    : 'border-[#E8E2DA] bg-[#FAF8F5]'
                }`}
              >
                <input
                  type="radio"
                  name="delivery"
                  checked={deliveryMethod === 'standard'}
                  onChange={() => setDeliveryMethod('standard')}
                  className="mt-1 accent-[#202224]"
                />
                <div>
                  <span className="font-bold text-[#202224] block">پست پیشتاز سراسری</span>
                  <span className="text-[#8F8B85] text-[11px] mt-0.5 block">۲ الی ۴ روز کاری در کل کشور</span>
                </div>
              </label>

              <label
                className={`p-4 rounded-2xl border cursor-pointer flex items-start gap-3 transition-colors ${
                  deliveryMethod === 'express'
                    ? 'border-[#202224] bg-[#F5EFEB]'
                    : 'border-[#E8E2DA] bg-[#FAF8F5]'
                }`}
              >
                <input
                  type="radio"
                  name="delivery"
                  checked={deliveryMethod === 'express'}
                  onChange={() => setDeliveryMethod('express')}
                  className="mt-1 accent-[#202224]"
                />
                <div>
                  <span className="font-bold text-[#202224] block">پیک اختصاصی شهری (تهران)</span>
                  <span className="text-[#8F8B85] text-[11px] mt-0.5 block">تحویل ۲۴ ساعته در بازه انتخابی</span>
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Order Summary & Submit (4 cols) */}
        <div className="lg:col-span-4 bg-[#FAF8F5] border border-[#E8E2DA] rounded-3xl p-6 space-y-6 sticky top-28">
          <h2 className="text-lg font-bold text-[#202224] pb-3 border-b border-[#E8E2DA]">
            خلاصه اقلام سفارش
          </h2>

          <div className="space-y-3 max-h-60 overflow-y-auto divide-y divide-[#E8E2DA]">
            {items.map((item) => (
              <div key={`${item.product.id}-${item.selectedVolume.size}`} className="pt-2 first:pt-0 flex items-center justify-between text-xs">
                <div>
                  <h4 className="font-semibold text-[#202224] line-clamp-1">{item.product.persianName}</h4>
                  <span className="text-[11px] text-[#8F8B85]">
                    {item.selectedVolume.persianSize} × {toPersianDigits(item.quantity)}
                  </span>
                </div>
                <span className="font-bold text-[#202224] font-persian shrink-0">
                  {formatPrice(item.calculatedPrice * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="space-y-2 text-xs text-[#68645E] pt-3 border-t border-[#E8E2DA]">
            <div className="flex justify-between">
              <span>جمع جزء:</span>
              <span className="font-persian font-medium text-[#202224]">{formatPrice(subtotal)}</span>
            </div>

            {discountAmount > 0 && (
              <div className="flex justify-between text-[#B87063]">
                <span>تخفیف:</span>
                <span className="font-persian font-medium">- {formatPrice(discountAmount)}</span>
              </div>
            )}

            <div className="flex justify-between">
              <span>ارسال:</span>
              <span className="font-persian font-medium text-[#202224]">
                {shippingFee === 0 ? <span className="text-[#8E9E88] font-bold">رایگان</span> : formatPrice(shippingFee)}
              </span>
            </div>

            <div className="flex justify-between text-base font-bold text-[#202224] pt-3 border-t border-[#E8E2DA]">
              <span>مبلغ نهایی:</span>
              <span className="font-persian">{formatPrice(finalTotal)}</span>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-[#202224] hover:bg-[#34373A] text-white text-xs sm:text-sm font-semibold py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs"
          >
            <PackageCheck className="w-4 h-4" />
            <span>ثبت نهایی سفارش</span>
          </button>

          <p className="text-[11px] text-[#8F8B85] text-center">
            این یک سفارش تستی در محیط پروتوتایپ لومی است و هزینه واقعی کسر نمی‌گردد.
          </p>
        </div>
      </form>
    </div>
  );
};
