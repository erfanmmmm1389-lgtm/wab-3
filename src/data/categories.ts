import asset1 from '../assets/images/editorial_skincare_texture_1791047499192.jpg';
import asset2 from '../assets/images/product_serum_amber_1791047476810.jpg';
import asset3 from '../assets/images/product_cream_jar_1791047487318.jpg';
import asset4 from '../assets/images/hero_skincare_minimal_1791047462315.jpg';
import { CategoryInfo } from '../types';

export const categories: CategoryInfo[] = [
  {
    id: 'cleanser',
    slug: 'cleanser',
    persianName: 'شوینده',
    englishName: 'Cleanser',
    description: 'پاک‌کننده‌های ملایم و سازگار با سد دفاعی پوست بدون ایجاد خشکی و کشیدگی',
    productCount: 4,
    image: asset1,
  },
  {
    id: 'toner',
    slug: 'toner',
    persianName: 'تونر',
    englishName: 'Toner',
    description: 'تنظیم‌کننده PH و آبرسان پایه برای آماده‌سازی پوست برای جذب مراحل بعدی روتین',
    productCount: 3,
    image: asset2,
  },
  {
    id: 'serum',
    slug: 'serum',
    persianName: 'سرم',
    englishName: 'Serum',
    description: 'فرمول‌های غلیظ و هدفمند برای پاسخ به نیازهای اختصاصی پوست مانند آبرسانی، شفافیت و سد دفاعی',
    productCount: 5,
    image: asset2,
  },
  {
    id: 'moisturizer',
    slug: 'moisturizer',
    persianName: 'کرم مرطوب‌کننده',
    englishName: 'Moisturizer',
    description: 'کرم‌ها و لوسیون‌های سبک برای قفل کردن رطوبت و تقویت سد چربی پوست در طول شبانه‌روز',
    productCount: 4,
    image: asset3,
  },
  {
    id: 'sunscreen',
    slug: 'sunscreen',
    persianName: 'ضدآفتاب',
    englishName: 'Sunscreen',
    description: 'محافظت روزانه با فیلترهای نسل جدید در برابر اشعه‌های UVA و UVB بدون رد سفیدی',
    productCount: 3,
    image: asset4,
  },
  {
    id: 'face-mask',
    slug: 'face-mask',
    persianName: 'ماسک صورت',
    englishName: 'Face Mask',
    description: 'مراقبت‌های عمقی و دوره‌ای برای آرام‌بخشی، سم‌زدایی ملایم و آبرسانی متمرکز',
    productCount: 3,
    image: asset3,
  },
  {
    id: 'eye-cream',
    slug: 'eye-cream',
    persianName: 'کرم دور چشم',
    englishName: 'Eye Cream',
    description: 'فرمولاسیون بسیار ظریف و بدون بو برای رفع خشکی و کاهش تیرگی ناحیه حساس دور چشم',
    productCount: 2,
    image: asset3,
  },
  {
    id: 'lip-care',
    slug: 'lip-care',
    persianName: 'محصولات لب',
    englishName: 'Lip Care',
    description: 'بالم‌ها و اسکراب‌های مغذی با بافت نرم و بدون چسبندگی برای حفظ نرمی پایدار لب‌ها',
    productCount: 2,
    image: asset1,
  },
  {
    id: 'body-care',
    slug: 'body-care',
    persianName: 'مراقبت از بدن',
    englishName: 'Body Care',
    description: 'لوسیون‌های غنی از سرامید و روغن‌های گیاهی سبک برای لطافت و شادابی سرتاسر بدن',
    productCount: 2,
    image: asset4,
  },
];
