import React, { useState } from 'react';
import { ChevronDown, ShieldCheck, Truck, Sparkles, RefreshCw } from 'lucide-react';
import { useNavigation } from '../../context/NavigationContext';

export const Footer: React.FC = () => {
  const { navigate } = useNavigation();
  const [openSection, setOpenSection] = useState<string | null>(null);

  const toggleSection = (id: string) => {
    setOpenSection((prev) => (prev === id ? null : id));
  };

  return (
    <footer className="bg-[#FAF8F5] border-t border-[#E8E2DA] pt-12 pb-24 lg:pb-12 text-[#68645E]">
      {/* 4 Brand Pillars / Trust Markers */}
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-6 border-y border-[#E8E2DA] text-center">
          <div className="flex flex-col items-center">
            <Truck className="w-5 h-5 text-[#202224] mb-2" />
            <h4 className="text-xs sm:text-sm font-bold text-[#202224]">ارسال سریع و مطمئن</h4>
            <p className="text-[11px] text-[#8F8B85] mt-1">پست پیشتاز و پیک اختصاصی</p>
          </div>

          <div className="flex flex-col items-center">
            <ShieldCheck className="w-5 h-5 text-[#202224] mb-2" />
            <h4 className="text-xs sm:text-sm font-bold text-[#202224]">تضمین اصالت و کیفیت</h4>
            <p className="text-[11px] text-[#8F8B85] mt-1">فرمولاسیون‌های تست‌شده بالینی</p>
          </div>

          <div className="flex flex-col items-center">
            <Sparkles className="w-5 h-5 text-[#202224] mb-2" />
            <h4 className="text-xs sm:text-sm font-bold text-[#202224]">ترکیبات پاک و شفاف</h4>
            <p className="text-[11px] text-[#8F8B85] mt-1">بدون تست حیوانی و فاقد اسانس</p>
          </div>

          <div className="flex flex-col items-center">
            <RefreshCw className="w-5 h-5 text-[#202224] mb-2" />
            <h4 className="text-xs sm:text-sm font-bold text-[#202224]">ضمانت مرجوعی ۷ روزه</h4>
            <p className="text-[11px] text-[#8F8B85] mt-1">پشتیبانی متعهدانه و پاسخگو</p>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-5 gap-8 lg:gap-12">
        {/* Brand Summary */}
        <div className="md:col-span-2 space-y-4">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold tracking-tight text-[#202224]">لومی</span>
            <span className="text-xs tracking-[0.25em] font-display font-medium text-[#8F8B85]">LUMI</span>
          </div>
          <p className="text-xs sm:text-sm text-[#68645E] leading-relaxed font-persian max-w-sm">
            لومی برندی متعهد به مراقبت آگاهانه و مینیمال از پوست است. ما معتقدیم پوستی سالم و شاداب با فرمول‌های شفاف، روتین‌های قابل فهم و به دور از ادعاهای مبالغه‌آمیز شکل می‌گیرد.
          </p>
          <div className="pt-2 text-xs text-[#8F8B85] space-y-1">
            <p>دفتر مرکزی: تهران، خیابان ولیعصر، برج نوآوری لومی</p>
            <p>تلفن پشتیبانی: ۰۲۱-۸۸۹۹۰۰۱۱ (شنبه تا پنجشنبه ۹ الی ۱۸)</p>
          </div>
        </div>

        {/* Column 1: Shop */}
        <div className="border-t md:border-t-0 border-[#E8E2DA] pt-4 md:pt-0">
          <div
            className="flex items-center justify-between cursor-pointer md:cursor-default"
            onClick={() => toggleSection('shop')}
          >
            <h4 className="text-sm font-bold text-[#202224]">فروشگاه</h4>
            <ChevronDown className={`w-4 h-4 md:hidden transition-transform ${openSection === 'shop' ? 'rotate-180' : ''}`} />
          </div>
          <ul className={`mt-3 space-y-2 text-xs text-[#68645E] ${openSection === 'shop' ? 'block' : 'hidden md:block'}`}>
            <li>
              <button onClick={() => navigate({ name: 'shop', filterOverride: { category: 'serum' } })} className="hover:text-[#202224] transition-colors cursor-pointer">
                انواع سرم‌های تخصصی
              </button>
            </li>
            <li>
              <button onClick={() => navigate({ name: 'shop', filterOverride: { category: 'moisturizer' } })} className="hover:text-[#202224] transition-colors cursor-pointer">
                کرم‌های مرطوب‌کننده
              </button>
            </li>
            <li>
              <button onClick={() => navigate({ name: 'shop', filterOverride: { category: 'sunscreen' } })} className="hover:text-[#202224] transition-colors cursor-pointer">
                ضدآفتاب‌های روزانه
              </button>
            </li>
            <li>
              <button onClick={() => navigate({ name: 'shop', filterOverride: { category: 'cleanser' } })} className="hover:text-[#202224] transition-colors cursor-pointer">
                شوینده‌های ملایم
              </button>
            </li>
            <li>
              <button onClick={() => navigate({ name: 'shop' })} className="hover:text-[#202224] transition-colors font-semibold cursor-pointer">
                همه محصولات
              </button>
            </li>
          </ul>
        </div>

        {/* Column 2: Skin & Care Guides */}
        <div className="border-t md:border-t-0 border-[#E8E2DA] pt-4 md:pt-0">
          <div
            className="flex items-center justify-between cursor-pointer md:cursor-default"
            onClick={() => toggleSection('guides')}
          >
            <h4 className="text-sm font-bold text-[#202224]">راهنمای مراقبت</h4>
            <ChevronDown className={`w-4 h-4 md:hidden transition-transform ${openSection === 'guides' ? 'rotate-180' : ''}`} />
          </div>
          <ul className={`mt-3 space-y-2 text-xs text-[#68645E] ${openSection === 'guides' ? 'block' : 'hidden md:block'}`}>
            <li>
              <button onClick={() => navigate({ name: 'skin-types' })} className="hover:text-[#202224] transition-colors cursor-pointer">
                راهنمای نوع پوست من
              </button>
            </li>
            <li>
              <button onClick={() => navigate({ name: 'routines' })} className="hover:text-[#202224] transition-colors cursor-pointer">
                روتین‌های گام به گام
              </button>
            </li>
            <li>
              <button onClick={() => navigate({ name: 'ingredients' })} className="hover:text-[#202224] transition-colors cursor-pointer">
                دانشنامه ترکیبات
              </button>
            </li>
            <li>
              <button onClick={() => navigate({ name: 'about' })} className="hover:text-[#202224] transition-colors cursor-pointer">
                فلسفه زیبایی پایدار
              </button>
            </li>
          </ul>
        </div>

        {/* Column 3: Customer Service */}
        <div className="border-t md:border-t-0 border-[#E8E2DA] pt-4 md:pt-0">
          <div
            className="flex items-center justify-between cursor-pointer md:cursor-default"
            onClick={() => toggleSection('service')}
          >
            <h4 className="text-sm font-bold text-[#202224]">خدمات و پشتیبانی</h4>
            <ChevronDown className={`w-4 h-4 md:hidden transition-transform ${openSection === 'service' ? 'rotate-180' : ''}`} />
          </div>
          <ul className={`mt-3 space-y-2 text-xs text-[#68645E] ${openSection === 'service' ? 'block' : 'hidden md:block'}`}>
            <li>
              <button onClick={() => navigate({ name: 'faq' })} className="hover:text-[#202224] transition-colors cursor-pointer">
                سؤالات متداول
              </button>
            </li>
            <li>
              <button onClick={() => navigate({ name: 'contact' })} className="hover:text-[#202224] transition-colors cursor-pointer">
                تماس با پشتیبانی
              </button>
            </li>
            <li>
              <button onClick={() => navigate({ name: 'about' })} className="hover:text-[#202224] transition-colors cursor-pointer">
                درباره لومی
              </button>
            </li>
            <li>
              <button onClick={() => navigate({ name: 'favorites' })} className="hover:text-[#202224] transition-colors cursor-pointer">
                لیست علاقه‌مندی‌ها
              </button>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="max-w-7xl mx-auto px-6 mt-12 pt-6 border-t border-[#E8E2DA] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8F8B85]">
        <p className="font-persian">
          تمامی حقوق مادی و معنوی برای برند لومی (LUMI Skincare) محفوظ است.
        </p>
        <p className="font-display tracking-wider text-[11px]">
          MINIMALIST BOTANICAL FORMULATIONS
        </p>
      </div>
    </footer>
  );
};
