import asset1 from '../assets/images/hero_skincare_minimal_1791047462315.jpg';
import asset2 from '../assets/images/editorial_skincare_texture_1791047499192.jpg';
import asset3 from '../assets/images/product_cream_jar_1791047487318.jpg';
import React from 'react';
import { useNavigation } from '../context/NavigationContext';
import { Breadcrumb } from '../components/Common/Breadcrumb';
import { Sparkles, Shield, Heart, Feather, ArrowLeft } from 'lucide-react';

const HERO_IMG = asset1;
const TEXTURE_IMG = asset2;
const CREAM_IMG = asset3;

export const AboutPage: React.FC = () => {
  const { navigate } = useNavigation();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-12 sm:space-y-16">
      {/* Breadcrumb */}
      <Breadcrumb items={[{ label: 'داستان و فلسفه لومی' }]} />

      {/* Hero Editorial */}
      <div className="relative rounded-3xl overflow-hidden bg-[#202224] text-[#FAF8F5] p-8 sm:p-14 lg:p-20">
        <div className="max-w-2xl space-y-6 relative z-10">
          <span className="text-xs font-display tracking-[0.25em] text-[#D4A396] uppercase font-semibold">
            ABOUT LUMI SKINCARE
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
            مراقبت از پوست نباید گیج‌کننده و پیچیده باشد.
          </h1>
          <p className="text-sm sm:text-base text-[#FAF8F5]/80 leading-relaxed font-persian">
            لومی (LUMI) از یک ایده ساده متولد شد: ساخت محصولاتی با فرمولاسیون شفاف، بسته‌بندی مینیمال و اثربخشی بدون ادعاهای گزاف. ما اینجا هستیم تا زیبایی را به آرامش و سلامت طبیعی پوست پیوند بزنیم.
          </p>
        </div>

        <div className="absolute inset-0 opacity-20 mix-blend-overlay">
          <img
            src={HERO_IMG}
            alt="LUMI Studio"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* 4 Pillars of LUMI */}
      <section className="space-y-6">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-xs font-display tracking-widest text-[#8F8B85] uppercase">
            OUR CORE VALUES
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#202224]">
            چهار اصل بنیادین لومی
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
          <div className="bg-[#FAF8F5] border border-[#E8E2DA] rounded-2xl p-6 space-y-3">
            <div className="w-10 h-10 rounded-full bg-[#F5EFEB] flex items-center justify-center text-[#202224]">
              <Feather className="w-5 h-5 stroke-[1.75]" />
            </div>
            <h3 className="text-base font-bold text-[#202224]">۱. سادگی هدفمند</h3>
            <p className="text-xs sm:text-sm text-[#68645E] leading-relaxed font-persian">
              حذف مراحل اضافه و ترکیبات بیهوده. روتینی که در شلوغ‌ترین روزها هم بتوان با آرامش آن را ادامه داد.
            </p>
          </div>

          <div className="bg-[#FAF8F5] border border-[#E8E2DA] rounded-2xl p-6 space-y-3">
            <div className="w-10 h-10 rounded-full bg-[#F5EFEB] flex items-center justify-center text-[#202224]">
              <Sparkles className="w-5 h-5 stroke-[1.75] text-[#D4A396]" />
            </div>
            <h3 className="text-base font-bold text-[#202224]">۲. شفافیت کامل</h3>
            <p className="text-xs sm:text-sm text-[#68645E] leading-relaxed font-persian">
              شما حق دارید دقیقاً بدانید چه ماده‌ای با چه درصدی روی پوستتان قرار می‌گیرد؛ بدون پنهان‌کاری تجاری.
            </p>
          </div>

          <div className="bg-[#FAF8F5] border border-[#E8E2DA] rounded-2xl p-6 space-y-3">
            <div className="w-10 h-10 rounded-full bg-[#F5EFEB] flex items-center justify-center text-[#202224]">
              <Shield className="w-5 h-5 stroke-[1.75] text-[#8E9E88]" />
            </div>
            <h3 className="text-base font-bold text-[#202224]">۳. احترام به سد دفاعی</h3>
            <p className="text-xs sm:text-sm text-[#68645E] leading-relaxed font-persian">
              هیچ لایه‌برداری تند یا محصول خشنی در لومی وجود ندارد. اولویت اول ما همیشه سلامت و آرامش میکروبیوم پوست است.
            </p>
          </div>

          <div className="bg-[#FAF8F5] border border-[#E8E2DA] rounded-2xl p-6 space-y-3">
            <div className="w-10 h-10 rounded-full bg-[#F5EFEB] flex items-center justify-center text-[#202224]">
              <Heart className="w-5 h-5 stroke-[1.75] text-[#D4A396]" />
            </div>
            <h3 className="text-base font-bold text-[#202224]">۴. عاری از خشونت</h3>
            <p className="text-xs sm:text-sm text-[#68645E] leading-relaxed font-persian">
              تمام محصولات لومی ۱۰۰٪ Cruelty-Free هستند و هیچ تستی بر روی حیوانات صورت نمی‌گیرد.
            </p>
          </div>
        </div>
      </section>

      {/* Editorial Photo Split Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#F5EFEB] rounded-3xl p-6 sm:p-12 border border-[#E8E2DA]">
        <div className="lg:col-span-6 space-y-4">
          <span className="text-xs font-display tracking-widest text-[#8F8B85] uppercase">
            FORMULATION CRAFT
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#202224]">
            بافت‌های سبک، سازگار با اقلیم ایران
          </h2>
          <p className="text-xs sm:text-sm text-[#68645E] leading-relaxed font-persian">
            تفاوت آب‌وهوایی در شهرهای ایران از رطوبت شمال تا خشکی فلات مرکزی نیازمند فرمول‌هایی است که بدون خفگی منافذ، محافظت عمیق ایجاد کنند. ما در لومی از پایه‌های سبک بر پایه آب، اسکوالان گیاهی و سرامیدهای بیومیمتیک بهره می‌بریم.
          </p>
          <div className="pt-2">
            <button
              onClick={() => navigate({ name: 'shop' })}
              className="bg-[#202224] text-white text-xs font-semibold px-5 py-3 rounded-xl hover:bg-[#34373A] transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              <span>مشاهده محصولات لومی</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 grid grid-cols-2 gap-4">
          <div className="aspect-square rounded-2xl overflow-hidden border border-[#E8E2DA] shadow-xs">
            <img
              src={CREAM_IMG}
              alt="کرم سرامید لومی"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="aspect-square rounded-2xl overflow-hidden border border-[#E8E2DA] shadow-xs">
            <img
              src={TEXTURE_IMG}
              alt="بافت سبک لومی"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
