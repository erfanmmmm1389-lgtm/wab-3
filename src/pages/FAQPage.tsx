import React, { useState } from 'react';
import { faqs } from '../data/faqs';
import { Breadcrumb } from '../components/Common/Breadcrumb';
import { FAQAccordion } from '../components/Common/FAQAccordion';
import { HelpCircle } from 'lucide-react';

export const FAQPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', name: 'همه پرسش‌ها' },
    { id: 'skincare', name: 'انتخاب و نوع پوست' },
    { id: 'shopping', name: 'خرید و حجم محصول' },
    { id: 'shipping', name: 'روش و هزینه ارسال' },
    { id: 'returns', name: 'ضمانت و مرجوعی' },
  ];

  const filteredFaqs =
    activeCategory === 'all'
      ? faqs
      : faqs.filter((f) => f.category === activeCategory);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 space-y-8 sm:space-y-10">
      {/* Breadcrumb */}
      <Breadcrumb items={[{ label: 'پرسش‌های متداول' }]} />

      {/* Header */}
      <div className="bg-[#F5EFEB] rounded-3xl p-6 sm:p-10 border border-[#E8E2DA] text-center space-y-2">
        <div className="w-10 h-10 rounded-full bg-[#FAF8F5] flex items-center justify-center mx-auto text-[#202224] mb-3">
          <HelpCircle className="w-5 h-5" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#202224] tracking-tight">
          پرسش‌های متداول خریداران
        </h1>
        <p className="text-xs sm:text-sm text-[#68645E] font-persian max-w-xl mx-auto leading-relaxed">
          پاسخ شفاف به پرتکرارترین سؤالات درباره نحوه انتخاب محصول، ارسال مرسوله و ضمانت اصالت.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 justify-start sm:justify-center border-b border-[#E8E2DA]">
        {categories.map((c) => (
          <button
            key={c.id}
            onClick={() => setActiveCategory(c.id)}
            className={`px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer shrink-0 font-persian ${
              activeCategory === c.id
                ? 'bg-[#202224] text-white shadow-xs'
                : 'bg-[#FAF8F5] text-[#68645E] hover:bg-[#F5EFEB] border border-[#E8E2DA]'
            }`}
          >
            {c.name}
          </button>
        ))}
      </div>

      {/* Accordion */}
      <div className="bg-[#FAF8F5] border border-[#E8E2DA] rounded-3xl p-6 sm:p-8">
        <FAQAccordion items={filteredFaqs} />
      </div>
    </div>
  );
};
