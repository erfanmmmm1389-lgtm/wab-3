import React, { useState } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { useCart } from '../context/CartContext';
import { routines } from '../data/routines';
import { products } from '../data/products';
import { Breadcrumb } from '../components/Common/Breadcrumb';
import { SectionHeader } from '../components/Common/SectionHeader';
import { ProductCard } from '../components/Product/ProductCard';
import { Sun, Moon, Plus, Check, ArrowLeft, Layers } from 'lucide-react';
import { toPersianDigits, formatPrice } from '../utils/formatPrice';

export const RoutinesPage: React.FC = () => {
  const { currentRoute, navigate } = useNavigation();
  const { addToCart } = useCart();

  const initialRoutineId =
    currentRoute.name === 'routines' && currentRoute.routineId
      ? currentRoute.routineId
      : routines[0].id;

  const [activeRoutineId, setActiveRoutineId] = useState(initialRoutineId);
  const [addedRoutineFeedback, setAddedRoutineFeedback] = useState(false);

  const activeRoutine = routines.find((r) => r.id === activeRoutineId) || routines[0];

  const routineProducts = activeRoutine.steps
    .map((step) => ({
      step,
      product: products.find((p) => p.id === step.productId),
    }))
    .filter((item): item is { step: typeof item.step; product: (typeof products)[0] } =>
      Boolean(item.product)
    );

  const routineTotalPrice = routineProducts.reduce((sum, item) => sum + item.product.price, 0);

  const handleAddAllToCart = () => {
    routineProducts.forEach((item) => {
      addToCart(item.product);
    });
    setAddedRoutineFeedback(true);
    setTimeout(() => setAddedRoutineFeedback(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-10 sm:space-y-12">
      {/* Breadcrumb */}
      <Breadcrumb items={[{ label: 'روتین‌های مراقبت از پوست' }]} />

      {/* Header */}
      <div className="bg-[#F5EFEB] rounded-3xl p-6 sm:p-10 border border-[#E8E2DA]">
        <div className="flex items-center gap-2 text-xs font-display text-[#8F8B85] uppercase tracking-wider mb-2">
          <Layers className="w-4 h-4 text-[#202224]" />
          <span>SIMPLIFIED SKINCARE SEQUENCES</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#202224] tracking-tight">
          روتین‌های گام به گام مراقبت از پوست
        </h1>
        <p className="text-xs sm:text-sm text-[#68645E] mt-2 font-persian max-w-2xl leading-relaxed">
          فرآیند مراقبت از پوست را شفاف و هدفمند کنید. این روتین‌ها با ترتیب اصولی فرموله شده‌اند تا بهترین هماهنگی میان مواد موثره به دست آید.
        </p>
      </div>

      {/* Routine Selector Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 border-b border-[#E8E2DA]">
        {routines.map((r) => (
          <button
            key={r.id}
            onClick={() => setActiveRoutineId(r.id)}
            className={`px-4 sm:px-5 py-3 rounded-2xl text-xs sm:text-sm font-semibold transition-all cursor-pointer shrink-0 font-persian flex items-center gap-2 ${
              activeRoutine.id === r.id
                ? 'bg-[#202224] text-white shadow-xs'
                : 'bg-[#FAF8F5] text-[#68645E] hover:bg-[#F5EFEB] border border-[#E8E2DA]'
            }`}
          >
            {r.timeOfDay === 'morning' && <Sun className="w-3.5 h-3.5 text-[#D4A396]" />}
            {r.timeOfDay === 'night' && <Moon className="w-3.5 h-3.5 text-[#8E9E88]" />}
            {r.timeOfDay === 'both' && <Layers className="w-3.5 h-3.5" />}
            <span>{r.title}</span>
          </button>
        ))}
      </div>

      {/* Active Routine Card Header */}
      <div className="bg-[#FAF8F5] border border-[#E8E2DA] rounded-3xl p-6 sm:p-10 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E8E2DA] pb-6">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#8F8B85] mb-1">
              <span>{activeRoutine.englishTitle}</span>
              <span aria-hidden="true">·</span>
              <span>{toPersianDigits(activeRoutine.stepsCount)} مرحله استاندارد</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#202224]">
              {activeRoutine.title}
            </h2>
            <p className="text-xs sm:text-sm text-[#68645E] leading-relaxed mt-2 font-persian max-w-3xl">
              {activeRoutine.description}
            </p>
          </div>

          <div className="flex flex-col items-start sm:items-end gap-2 shrink-0">
            <div className="text-xs text-[#8F8B85]">
              مجموع ارزش پکیج کامل:
              <span className="font-bold text-[#202224] mr-1.5 font-persian text-sm">
                {formatPrice(routineTotalPrice)}
              </span>
            </div>

            <button
              onClick={handleAddAllToCart}
              className={`text-xs font-semibold px-5 py-3 rounded-xl transition-all flex items-center gap-2 cursor-pointer shadow-xs ${
                addedRoutineFeedback
                  ? 'bg-[#8E9E88] text-white'
                  : 'bg-[#202224] hover:bg-[#34373A] text-white'
              }`}
            >
              {addedRoutineFeedback ? (
                <>
                  <Check className="w-4 h-4 stroke-[2.5]" />
                  <span>همه محصولات به سبد اضافه شد</span>
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  <span>افزودن تمام مراحل به سبد خرید</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Steps List */}
        <div className="space-y-8 pt-2">
          {routineProducts.map(({ step, product }) => (
            <div
              key={step.stepNumber}
              className="bg-[#F5EFEB]/60 border border-[#E8E2DA] rounded-2xl p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              {/* Step info */}
              <div className="flex items-start gap-4">
                <span className="w-8 h-8 rounded-full bg-[#202224] text-white text-xs font-bold flex items-center justify-center shrink-0 font-persian mt-1">
                  {toPersianDigits(step.stepNumber)}
                </span>
                <div className="space-y-1">
                  <span className="text-[11px] text-[#8F8B85] uppercase tracking-wider font-display">
                    {step.title}
                  </span>
                  <h3 className="text-base font-bold text-[#202224]">
                    {step.persianTitle}
                  </h3>
                  <p className="text-xs text-[#68645E] leading-relaxed font-persian max-w-xl">
                    {step.tip}
                  </p>
                </div>
              </div>

              {/* Product Card mini row */}
              <div
                onClick={() => navigate({ name: 'product-details', productId: product.id })}
                className="bg-[#FAF8F5] border border-[#E8E2DA] rounded-xl p-3 flex items-center gap-3.5 hover:border-[#68645E] transition-colors cursor-pointer shrink-0 md:min-w-[280px]"
              >
                <div className="w-14 h-14 bg-[#F5EFEB] rounded-lg overflow-hidden shrink-0 border border-[#E8E2DA]">
                  <img
                    src={product.images[0]}
                    alt={product.persianName}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-[10px] text-[#8F8B85] block truncate">{product.categoryPersian}</span>
                  <h4 className="text-xs font-bold text-[#202224] truncate">{product.persianName}</h4>
                  <span className="text-xs font-bold text-[#202224] font-persian block mt-0.5">
                    {formatPrice(product.price)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
