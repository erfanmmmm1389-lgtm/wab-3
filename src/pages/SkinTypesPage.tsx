import React, { useState } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { skinTypes } from '../data/skinTypes';
import { products } from '../data/products';
import { Breadcrumb } from '../components/Common/Breadcrumb';
import { ProductCard } from '../components/Product/ProductCard';
import { SectionHeader } from '../components/Common/SectionHeader';
import { Check, Info, ArrowLeft } from 'lucide-react';

export const SkinTypesPage: React.FC = () => {
  const { navigate } = useNavigation();
  const [selectedSkinType, setSelectedSkinType] = useState(skinTypes[0]);

  const recommendedProducts = products.filter((p) =>
    selectedSkinType.recommendedProductIds.includes(p.id)
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-10 sm:space-y-12">
      {/* Breadcrumb */}
      <Breadcrumb items={[{ label: 'راهنمای نوع پوست من' }]} />

      {/* Header */}
      <div className="bg-[#F5EFEB] rounded-3xl p-6 sm:p-10 border border-[#E8E2DA]">
        <span className="text-xs font-display uppercase tracking-widest text-[#8F8B85] block mb-2">
          SKIN TYPE DISCOVERY
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#202224] tracking-tight">
          راهنمای جامع شناخت نوع پوست شما
        </h1>
        <p className="text-xs sm:text-sm text-[#68645E] mt-2 font-persian max-w-2xl leading-relaxed">
          شناخت درست نوع پوست، اولین و مهم‌ترین گام برای ساخت یک روتین اثربخش و پرهیز از خرید محصولات نامناسب است.
        </p>
      </div>

      {/* Skin Type Tabs / Selector */}
      <div className="flex gap-2 overflow-x-auto pb-2 border-b border-[#E8E2DA]">
        {skinTypes.map((st) => (
          <button
            key={st.id}
            onClick={() => setSelectedSkinType(st)}
            className={`px-5 py-3 rounded-2xl text-xs sm:text-sm font-semibold transition-all cursor-pointer shrink-0 font-persian ${
              selectedSkinType.id === st.id
                ? 'bg-[#202224] text-white shadow-xs'
                : 'bg-[#FAF8F5] text-[#68645E] hover:bg-[#F5EFEB] border border-[#E8E2DA]'
            }`}
          >
            {st.persianName}
          </button>
        ))}
      </div>

      {/* Active Skin Type Detail Card */}
      <div className="bg-[#FAF8F5] border border-[#E8E2DA] rounded-3xl p-6 sm:p-10 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E8E2DA] pb-6">
          <div>
            <span className="text-xs font-display text-[#8F8B85] uppercase tracking-wider">
              {selectedSkinType.englishName}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#202224] mt-1">
              {selectedSkinType.persianName}
            </h2>
            <p className="text-xs sm:text-sm text-[#8E9E88] font-semibold mt-1">
              {selectedSkinType.tagline}
            </p>
          </div>

          <button
            onClick={() => navigate({ name: 'shop', filterOverride: { skinType: selectedSkinType.id } })}
            className="bg-[#202224] hover:bg-[#34373A] text-white text-xs font-semibold px-5 py-3 rounded-xl transition-colors flex items-center gap-2 cursor-pointer self-start sm:self-auto"
          >
            <span>مشاهده همه محصولات این پوست</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>

        {/* Description */}
        <p className="text-xs sm:text-sm text-[#68645E] leading-relaxed font-persian">
          {selectedSkinType.description}
        </p>

        {/* 2-column: Common signs vs Care tips */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Common signs */}
          <div className="bg-[#F5EFEB] rounded-2xl p-5 sm:p-6 border border-[#E8E2DA]">
            <h3 className="text-sm sm:text-base font-bold text-[#202224] mb-3">نشانه‌های رایج</h3>
            <ul className="space-y-2.5">
              {selectedSkinType.characteristics.map((c, i) => (
                <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#68645E]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4A396] shrink-0 mt-2" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Care tips */}
          <div className="bg-[#F5EFEB] rounded-2xl p-5 sm:p-6 border border-[#E8E2DA]">
            <h3 className="text-sm sm:text-base font-bold text-[#202224] mb-3">اصول کلیدی مراقبت</h3>
            <ul className="space-y-2.5">
              {selectedSkinType.careTips.map((tip, i) => (
                <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#68645E]">
                  <Check className="w-4 h-4 text-[#8E9E88] shrink-0 mt-0.5" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="flex items-start gap-2.5 p-4 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA] text-xs text-[#8F8B85]">
          <Info className="w-4 h-4 text-[#8F8B85] shrink-0 mt-0.5" />
          <span>
            توجه: این راهنما صرفاً جنبه آموزشی و آگاهی‌بخشی در انتخاب محصولات دارد و به عنوان تشخیص یا مشاوره درمانی بیماری‌های پوستی تلقی نمی‌شود.
          </span>
        </div>
      </div>

      {/* Recommended Products for this Skin Type */}
      <section className="space-y-6">
        <SectionHeader
          title={`محصولات پیشنهادی برای ${selectedSkinType.persianName}`}
          subtitle="ترکیبات سازگار و بهینه‌سازی شده برای نیازهای ویژه این نوع پوست"
          actionText="مشاهده تمام محصولات در فروشگاه"
          onAction={() => navigate({ name: 'shop', filterOverride: { skinType: selectedSkinType.id } })}
        />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
          {recommendedProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
};
