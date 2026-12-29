import asset1 from '../assets/images/hero_skincare_minimal_1791047462315.jpg';
import asset2 from '../assets/images/editorial_skincare_texture_1791047499192.jpg';
import React from 'react';
import { useNavigation } from '../context/NavigationContext';
import { categories } from '../data/categories';
import { products } from '../data/products';
import { skinTypes, skinConcerns } from '../data/skinTypes';
import { routines } from '../data/routines';
import { ingredients } from '../data/ingredients';
import { reviews } from '../data/reviews';
import { faqs } from '../data/faqs';
import { SectionHeader } from '../components/Common/SectionHeader';
import { ProductCard } from '../components/Product/ProductCard';
import { CategoryCard } from '../components/Cards/CategoryCard';
import { RoutineCard } from '../components/Cards/RoutineCard';
import { IngredientCard } from '../components/Cards/IngredientCard';
import { ReviewCard } from '../components/Cards/ReviewCard';
import { FAQAccordion } from '../components/Common/FAQAccordion';
import { Newsletter } from '../components/Common/Newsletter';
import { ArrowLeft, Sparkles, BookOpen, Clock, Check } from 'lucide-react';

const HERO_IMAGE = asset1;
const TEXTURE_IMAGE = asset2;

export const HomePage: React.FC = () => {
  const { navigate } = useNavigation();

  const bestSellers = products.filter((p) => p.bestSeller).slice(0, 4);
  const newArrivals = products.filter((p) => p.newArrival).slice(0, 4);

  const educationalArticles = [
    {
      id: 1,
      title: 'چطور یک روتین ساده پوستی بسازیم؟',
      readTime: '۴ دقیقه مطالعه',
      category: 'آموزش پایه',
      snippet: 'برای داشتن پوستی شاداب نیازی به روتین‌های ده‌مرحله‌ای نیست. با درک سه اصل شوینده، مرطوب‌کننده و ضدآفتاب شروع کنید.',
      route: () => navigate({ name: 'routines' }),
    },
    {
      id: 2,
      title: 'ترتیب صحیح استفاده از محصولات مراقبت از پوست',
      readTime: '۵ دقیقه مطالعه',
      category: 'راهنمای مصرف',
      snippet: 'قانون کلی این است: همیشه از سبک‌ترین بافت بر پایه آب شروع کنید و به سمت غلیظ‌ترین کرم‌ها و روغن‌های محافظ بروید.',
      route: () => navigate({ name: 'routines' }),
    },
    {
      id: 3,
      title: 'چطور نوع پوست خود را بهتر بشناسیم؟',
      readTime: '۶ دقیقه مطالعه',
      category: 'شناخت پوست',
      snippet: 'تفاوت میان پوست خشک و پوست کم‌آب (دهیدراته) چیست؟ نشانه‌های کلیدی پوست چرب، مختلط و حساس را به دقت بررسی کنید.',
      route: () => navigate({ name: 'skin-types' }),
    },
    {
      id: 4,
      title: 'چرا استفاده روزانه از ضدآفتاب مهم است؟',
      readTime: '۳ دقیقه مطالعه',
      category: 'سلامت پوست',
      snippet: 'پرتوهای فرابنفش حتی از پشت ابر و شیشه پنجره به پوست نفوذ می‌کنند. ضدآفتاب سرمایه‌گذاری شماره یک برای پیشگیری از پیری زودرس است.',
      route: () => navigate({ name: 'shop', filterOverride: { category: 'sunscreen' } }),
    },
  ];

  return (
    <div className="space-y-16 sm:space-y-24">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F5EFEB]/50 to-[#FAF8F5] pt-6 sm:pt-10 pb-12 sm:pb-16 border-b border-[#E8E2DA]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Text Side (RTL Right) */}
            <div className="lg:col-span-6 space-y-5 sm:space-y-6 text-right">
              <div className="inline-flex items-center gap-2 bg-[#F5EFEB] border border-[#E8E2DA] px-3.5 py-1.5 rounded-full text-xs text-[#68645E]">
                <Sparkles className="w-3.5 h-3.5 text-[#D4A396]" />
                <span>برند تخصصی مراقبت از پوست لومی</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#202224] tracking-tight leading-[1.25] text-balance">
                پوست بهتر، از انتخاب بهتر شروع می‌شود.
              </h1>

              <p className="text-sm sm:text-base text-[#68645E] leading-relaxed font-persian max-w-xl text-balance">
                روتین مراقبت از پوستت را ساده، آگاهانه و متناسب با نیازت بساز. لومی با حذف ترکیبات غیرضروری و تمرکز بر اثربخشی پایدار همراه شماست.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  onClick={() => navigate({ name: 'shop' })}
                  className="bg-[#202224] hover:bg-[#34373A] text-white text-xs sm:text-sm font-semibold px-6 py-3.5 rounded-xl transition-all flex items-center gap-2 cursor-pointer shadow-xs"
                >
                  <span>مشاهده محصولات</span>
                  <ArrowLeft className="w-4 h-4" />
                </button>

                <button
                  onClick={() => navigate({ name: 'routines' })}
                  className="bg-[#FAF8F5] hover:bg-[#F5EFEB] text-[#202224] border border-[#E8E2DA] text-xs sm:text-sm font-semibold px-5 py-3.5 rounded-xl transition-colors cursor-pointer"
                >
                  پیدا کردن روتین مناسب
                </button>
              </div>

              {/* Editorial Trust Markers */}
              <div className="pt-4 border-t border-[#E8E2DA]/80 grid grid-cols-3 gap-2 text-xs text-[#68645E]">
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#8E9E88]" />
                  <span>۱۰۰٪ بدون تست حیوانی</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#8E9E88]" />
                  <span>فاقد اسانس مصنوعی</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#8E9E88]" />
                  <span>تست درماتولوژیک</span>
                </div>
              </div>
            </div>

            {/* Visual Side (RTL Left) */}
            <div className="lg:col-span-6 relative">
              <div className="relative aspect-4/3 sm:aspect-16/10 rounded-3xl overflow-hidden shadow-xl border border-[#E8E2DA] bg-[#F5EFEB]">
                <img
                  src={HERO_IMAGE}
                  alt="مجموعه محصولات مراقبت از پوست لومی"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                <div className="absolute bottom-4 right-4 bg-[#FAF8F5]/90 backdrop-blur-md px-4 py-2 rounded-xl text-xs text-[#202224] border border-[#E8E2DA] shadow-xs">
                  <span className="font-bold">LUMI Essential Collection</span>
                  <span className="block text-[11px] text-[#68645E]">تولید بر پایه استانداردهای پاک</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED CATEGORIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="دسته‌بندی‌های مراقبتی"
          subtitle="محصولات لومی بر اساس مرحله مصرف و بافت تفکیک شده‌اند تا روتین شما سرراست باشد."
          actionText="مشاهده تمام دسته‌ها"
          onAction={() => navigate({ name: 'categories' })}
        />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {categories.slice(0, 6).map((cat) => (
            <CategoryCard key={cat.id} category={cat} />
          ))}
        </div>
      </section>

      {/* 3. BEST SELLERS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="پرفروش‌ترین فرمول‌ها"
          subtitle="محصولاتی که بیشترین رضایت و تکرار خرید را از سوی کاربران لومی داشته‌اند."
          actionText="مشاهده همه"
          onAction={() => navigate({ name: 'shop', filterOverride: { sort: 'bestseller' } })}
        />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 4. SHOP BY SKIN TYPE */}
      <section className="bg-[#F5EFEB]/60 py-12 sm:py-16 border-y border-[#E8E2DA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="محصول مناسب پوست خودت را پیدا کن"
            subtitle="هر نوع پوستی نیاز به ساختار و رویکرد متفاوتی دارد. نوع پوست خود را برگزینید:"
            actionText="راهنمای جامع نوع پوست"
            onAction={() => navigate({ name: 'skin-types' })}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {skinTypes.map((st) => (
              <button
                key={st.id}
                onClick={() => navigate({ name: 'shop', filterOverride: { skinType: st.id } })}
                className="bg-[#FAF8F5] border border-[#E8E2DA] rounded-2xl p-5 text-right hover:border-[#202224] hover:shadow-xs transition-all cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] font-display text-[#8F8B85] uppercase tracking-wider block mb-1">
                    {st.englishName}
                  </span>
                  <h3 className="text-base font-bold text-[#202224] group-hover:text-[#68645E] transition-colors">
                    {st.persianName}
                  </h3>
                  <p className="text-xs text-[#68645E] leading-relaxed mt-2 font-persian line-clamp-3">
                    {st.tagline}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#E8E2DA] flex items-center justify-between text-xs text-[#202224] font-semibold group-hover:text-[#D4A396] transition-colors">
                  <span>مشاهده محصولات</span>
                  <ArrowLeft className="w-3.5 h-3.5" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SHOP BY SKIN CONCERN */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="نیاز پوستت را انتخاب کن"
          subtitle="محصولات هدفمند متناسب با دغدغه فعلی پوست شما"
          actionText="مشاهده تمام فیلترها"
          onAction={() => navigate({ name: 'shop' })}
        />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {skinConcerns.map((concern) => (
            <button
              key={concern.id}
              onClick={() => navigate({ name: 'shop', filterOverride: { skinConcern: concern.id } })}
              className="bg-[#FAF8F5] border border-[#E8E2DA] hover:border-[#68645E] p-4 rounded-xl text-right transition-colors cursor-pointer group"
            >
              <h3 className="text-xs sm:text-sm font-bold text-[#202224] group-hover:text-[#68645E]">
                {concern.persianName}
              </h3>
              <p className="text-[11px] text-[#8F8B85] mt-1 line-clamp-2 leading-relaxed font-persian">
                {concern.description}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* 6. NEW ARRIVALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="تازه‌های لومی"
          subtitle="جدیدترین فرمولاسیون‌های توسعه‌یافته با ترکیبات فعال طبیعی"
          actionText="مشاهده در فروشگاه"
          onAction={() => navigate({ name: 'shop', filterOverride: { sort: 'newest' } })}
        />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 7. SKINCARE ROUTINES PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="روتین‌های مراقبتی گام به گام"
          subtitle="مسیرهای شفاف و ساده برای مراقبت صبحگاهی، شبانه و نیازهای اختصاصی"
          actionText="مشاهده تمام روتین‌ها"
          onAction={() => navigate({ name: 'routines' })}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {routines.slice(0, 3).map((routine) => (
            <RoutineCard key={routine.id} routine={routine} />
          ))}
        </div>
      </section>

      {/* 8. FEATURED INGREDIENTS PREVIEW */}
      <section className="bg-[#F5EFEB]/40 py-12 sm:py-16 border-y border-[#E8E2DA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="ترکیبات را بشناسید"
            subtitle="آگاهی از مواد موثره فرمول‌ها به شما قدرت انتخاب هوشمندانه می‌دهد."
            actionText="دانشنامه ترکیبات"
            onAction={() => navigate({ name: 'ingredients' })}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ingredients.slice(0, 4).map((ing) => (
              <IngredientCard key={ing.id} ingredient={ing} />
            ))}
          </div>
        </div>
      </section>

      {/* 9. EDUCATIONAL CONTENT / MAGAZINE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="آموزش و آگاهی پوستی"
          subtitle="یادداشت‌های کاربردی برای درک بهتر نیازهای زیستی پوست شما"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {educationalArticles.map((art) => (
            <article
              key={art.id}
              onClick={art.route}
              className="bg-[#FAF8F5] border border-[#E8E2DA] rounded-2xl p-5 flex flex-col justify-between hover:border-[#68645E]/40 hover:-translate-y-0.5 transition-all cursor-pointer group"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-[#8F8B85] mb-2 font-persian">
                  <span>{art.category}</span>
                  <span className="flex items-center gap-1 text-[11px]">
                    <Clock className="w-3 h-3" />
                    {art.readTime}
                  </span>
                </div>

                <h3 className="text-sm sm:text-base font-bold text-[#202224] group-hover:text-[#68645E] transition-colors leading-snug">
                  {art.title}
                </h3>

                <p className="text-xs text-[#68645E] leading-relaxed mt-2.5 font-persian line-clamp-3">
                  {art.snippet}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#E8E2DA] flex items-center justify-between text-xs font-semibold text-[#202224] group-hover:text-[#D4A396] transition-colors">
                <span>مطالعه یادداشت</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 10. CUSTOMER REVIEWS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="تجربه کاربران لومی"
          subtitle="نظرات واقعی خریداران درباره بافت، جذب و تجربه مصرف محصولات"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {reviews.slice(0, 3).map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      </section>

      {/* 11. FAQ ACCORDION */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6">
        <SectionHeader
          title="پرسش‌های متداول"
          subtitle="پاسخ به سوالات پرتکرار خریداران در مورد انتخاب محصول، سفارش و ارسال"
          align="center"
        />

        <FAQAccordion items={faqs.slice(0, 5)} />
      </section>

      {/* 12. NEWSLETTER */}
      <div className="px-4">
        <Newsletter />
      </div>
    </div>
  );
};
