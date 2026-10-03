import React, { useState } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { ingredients } from '../data/ingredients';
import { products } from '../data/products';
import { Breadcrumb } from '../components/Common/Breadcrumb';
import { ProductCard } from '../components/Product/ProductCard';
import { Sparkles, ArrowLeft } from 'lucide-react';

export const IngredientsPage: React.FC = () => {
  const { navigate } = useNavigation();
  const [selectedIngredient, setSelectedIngredient] = useState(ingredients[0]);

  const matchingProducts = products.filter((p) =>
    selectedIngredient.productIds.includes(p.id)
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-10 sm:space-y-12">
      {/* Breadcrumb */}
      <Breadcrumb items={[{ label: 'دانشنامه ترکیبات' }]} />

      {/* Header */}
      <div className="bg-[#F5EFEB] rounded-3xl p-6 sm:p-10 border border-[#E8E2DA]">
        <div className="flex items-center gap-2 text-xs font-display text-[#8F8B85] uppercase tracking-wider mb-2">
          <Sparkles className="w-4 h-4 text-[#D4A396]" />
          <span>ACTIVE BOTANICAL SCIENCE</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#202224] tracking-tight">
          ترکیبات فعال را بشناسید
        </h1>
        <p className="text-xs sm:text-sm text-[#68645E] mt-2 font-persian max-w-2xl leading-relaxed">
          ما در لومی به شفافیت کامل در فرمولاسیون باور داریم. در این بخش با مواد موثره به کار رفته در محصولات ما، نقش فیزیولوژیک آن‌ها و مزایای علمی‌شان آشنا شوید.
        </p>
      </div>

      {/* Horizontal Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 border-b border-[#E8E2DA]">
        {ingredients.map((ing) => (
          <button
            key={ing.id}
            onClick={() => setSelectedIngredient(ing)}
            className={`px-4 sm:px-5 py-3 rounded-2xl text-xs sm:text-sm font-semibold transition-all cursor-pointer shrink-0 font-persian ${
              selectedIngredient.id === ing.id
                ? 'bg-[#202224] text-white shadow-xs'
                : 'bg-[#FAF8F5] text-[#68645E] hover:bg-[#F5EFEB] border border-[#E8E2DA]'
            }`}
          >
            {ing.persianName}
          </button>
        ))}
      </div>

      {/* Active Ingredient Spotlight */}
      <div className="bg-[#FAF8F5] border border-[#E8E2DA] rounded-3xl p-6 sm:p-10 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E8E2DA] pb-6">
          <div>
            <span className="text-xs font-display text-[#8F8B85] uppercase tracking-wider">
              {selectedIngredient.englishName}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#202224] mt-1">
              {selectedIngredient.persianName}
            </h2>
          </div>

          <button
            onClick={() => navigate({ name: 'shop', filterOverride: { ingredient: selectedIngredient.persianName } })}
            className="bg-[#202224] hover:bg-[#34373A] text-white text-xs font-semibold px-5 py-3 rounded-xl transition-colors flex items-center gap-2 cursor-pointer self-start sm:self-auto"
          >
            <span>مشاهده همه محصولات حاوی این ترکیب</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>

        <p className="text-sm sm:text-base text-[#68645E] leading-relaxed font-persian">
          {selectedIngredient.shortExplanation}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#F5EFEB] rounded-2xl p-5 sm:p-6 border border-[#E8E2DA]">
            <h3 className="text-sm sm:text-base font-bold text-[#202224] mb-3">نقش در سلامت و تعادل پوست</h3>
            <p className="text-xs sm:text-sm text-[#68645E] leading-relaxed font-persian">
              {selectedIngredient.roleInSkin}
            </p>
          </div>

          <div className="bg-[#F5EFEB] rounded-2xl p-5 sm:p-6 border border-[#E8E2DA]">
            <h3 className="text-sm sm:text-base font-bold text-[#202224] mb-3">مزایای بارز بالینی</h3>
            <ul className="space-y-2">
              {selectedIngredient.benefits.map((b, i) => (
                <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-[#68645E]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#8E9E88] shrink-0 mt-2" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Matching Products */}
      <section className="space-y-6">
        <h3 className="text-xl font-bold text-[#202224]">
          محصولات لومی حاوی {selectedIngredient.persianName}
        </h3>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
          {matchingProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
};
