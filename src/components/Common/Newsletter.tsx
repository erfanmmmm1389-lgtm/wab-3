import React, { useState } from 'react';
import { Mail, Check } from 'lucide-react';

export const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() && email.includes('@')) {
      setSubscribed(true);
    }
  };

  return (
    <section aria-labelledby="newsletter-title" className="bg-[#F5EFEB] border border-[#E8E2DA] rounded-3xl p-6 sm:p-10 my-10 max-w-5xl mx-auto">
      <div className="max-w-xl mx-auto text-center space-y-3">
        <div className="w-10 h-10 rounded-full bg-[#FAF8F5] flex items-center justify-center mx-auto text-[#68645E]">
          <Mail className="w-5 h-5 stroke-[1.6]" />
        </div>

        <h3 id="newsletter-title" className="text-xl sm:text-2xl font-bold text-[#202224]">
          عضویت در خبرنامه آگاهانه لومی
        </h3>

        <p className="text-xs sm:text-sm text-[#68645E] leading-relaxed font-persian">
          تازه‌ترین راهنماهای علمی مراقبت از پوست، اطلاع از موجودی محصولات جدید و کدهای تخفیف اختصاصی را در ایمیل خود دریافت کنید.
        </p>

        {subscribed ? (
          <div className="flex items-center justify-center gap-2 text-xs sm:text-sm text-[#8E9E88] font-bold bg-[#EEF2EC] py-3 px-4 rounded-xl mt-4">
            <Check className="w-4 h-4" />
            <span>سپاس! ایمیل شما با موفقیت ثبت شد. تخفیف ۱۰٪ به زودی ارسال می‌شود.</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 mt-4 pt-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="آدرس ایمیل شما (مثال: user@example.com)"
              required
              className="flex-1 text-xs sm:text-sm px-4 py-3 bg-[#FAF8F5] border border-[#E8E2DA] rounded-xl text-[#202224] focus:outline-none focus:border-[#202224] font-display text-left"
              dir="ltr"
            />
            <button
              type="submit"
              className="bg-[#202224] hover:bg-[#34373A] text-white text-xs sm:text-sm font-semibold px-6 py-3 rounded-xl transition-colors shrink-0 cursor-pointer"
            >
              عضویت در خبرنامه
            </button>
          </form>
        )}

        <p className="text-[11px] text-[#8F8B85]">
          ما به حریم خصوصی شما احترام می‌گذاریم و هیچ‌گاه پیام ناخواسته ارسال نخواهیم کرد.
        </p>
      </div>
    </section>
  );
};
