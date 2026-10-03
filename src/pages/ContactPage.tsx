import React, { useState } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { Breadcrumb } from '../components/Common/Breadcrumb';
import { Phone, Mail, MapPin, Clock, Check, Send } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const { navigate } = useNavigation();

  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [subject, setSubject] = useState('مشاوره روتین و انتخاب محصول');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !message.trim()) {
      setError('لطفاً تمامی فیلدهای الزامی را تکمیل نمایید.');
      return;
    }
    setError('');
    setSubmitted(true);
    setName('');
    setContact('');
    setMessage('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-10 sm:space-y-12">
      {/* Breadcrumb */}
      <Breadcrumb items={[{ label: 'تماس با ما' }]} />

      {/* Header */}
      <div className="bg-[#F5EFEB] rounded-3xl p-6 sm:p-10 border border-[#E8E2DA]">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#202224] tracking-tight">
          تماس و ارتباط با لومی
        </h1>
        <p className="text-xs sm:text-sm text-[#68645E] mt-2 font-persian max-w-xl leading-relaxed">
          سوالی درباره روتین یا وضعیت سفارش خود دارید؟ تیم مشاوره و پشتیبانی لومی در سریع‌ترین زمان پاسخگوی شماست.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Contact Form (7 cols) */}
        <div className="lg:col-span-7 bg-[#FAF8F5] border border-[#E8E2DA] rounded-3xl p-6 sm:p-8 space-y-6">
          <h2 className="text-lg font-bold text-[#202224]">ارسال پیام به کارشناسان لومی</h2>

          {submitted ? (
            <div className="p-6 bg-[#EEF2EC] rounded-2xl text-center space-y-2 text-[#8E9E88]">
              <Check className="w-8 h-8 mx-auto" />
              <h3 className="text-base font-bold text-[#202224]">پیام شما با موفقیت ثبت شد</h3>
              <p className="text-xs text-[#68645E] font-persian">
                کارشناسان پوست لومی ظرف کمتر از ۲۴ ساعت کاری با شما تماس خواهند گرفت.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-3 text-xs text-[#202224] underline font-medium"
              >
                ارسال پیام دیگر
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              {error && <p className="text-[#B87063] bg-[#F5ECE8] p-3 rounded-xl">{error}</p>}

              <div>
                <label className="font-semibold text-[#202224] block mb-1.5">
                  نام و نام خانوادگی <span className="text-[#B87063]">*</span>
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="مثال: آوا نوری"
                  className="w-full p-3 bg-[#F5EFEB] border border-[#E8E2DA] rounded-xl text-[#202224] focus:outline-none focus:border-[#202224]"
                />
              </div>

              <div>
                <label className="font-semibold text-[#202224] block mb-1.5">
                  شماره موبایل یا ایمیل <span className="text-[#B87063]">*</span>
                </label>
                <input
                  type="text"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="۰۹۱۲۳۴۵۶۷۸۹ یا user@example.com"
                  className="w-full p-3 bg-[#F5EFEB] border border-[#E8E2DA] rounded-xl text-[#202224] focus:outline-none focus:border-[#202224] font-persian"
                />
              </div>

              <div>
                <label className="font-semibold text-[#202224] block mb-1.5">موضوع پیام</label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full p-3 bg-[#F5EFEB] border border-[#E8E2DA] rounded-xl text-[#202224] focus:outline-none"
                >
                  <option value="مشاوره روتین و انتخاب محصول">مشاوره روتین و انتخاب محصول</option>
                  <option value="پیگیری سفارش و مرسوله">پیگیری سفارش و مرسوله</option>
                  <option value="انتقاد و پیشنهاد">انتقاد و پیشنهاد</option>
                  <option value="همکاری تجاری">همکاری تجاری</option>
                </select>
              </div>

              <div>
                <label className="font-semibold text-[#202224] block mb-1.5">
                  متن پیام <span className="text-[#B87063]">*</span>
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={4}
                  placeholder="پیام یا پرسش خود را اینجا بنویسید..."
                  className="w-full p-3 bg-[#F5EFEB] border border-[#E8E2DA] rounded-xl text-[#202224] focus:outline-none focus:border-[#202224]"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#202224] hover:bg-[#34373A] text-white text-xs sm:text-sm font-semibold py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs"
              >
                <Send className="w-4 h-4" />
                <span>ارسال پیام</span>
              </button>
            </form>
          )}
        </div>

        {/* Contact Info (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#FAF8F5] border border-[#E8E2DA] rounded-3xl p-6 sm:p-8 space-y-5">
            <h2 className="text-lg font-bold text-[#202224]">اطلاعات تماس لومی</h2>

            <div className="space-y-4 text-xs sm:text-sm text-[#68645E]">
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#202224] shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-[#202224] block">مرکز ارتباط با مشتریان:</span>
                  <span className="font-persian text-[#202224] text-base font-bold">۰۲۱-۸۸۹۹۰۰۱۱</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#202224] shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-[#202224] block">ساعات پاسخگویی:</span>
                  <span>شنبه تا چهارشنبه ۹ الی ۱۸ | پنج‌شنبه‌ها ۹ الی ۱۴</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#202224] shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-[#202224] block">ایمیل پشتیبانی:</span>
                  <span className="font-display">care@lumi-skincare.ir</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#202224] shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-[#202224] block">نشانی استودیو لومی:</span>
                  <span>تهران، خیابان ولیعصر، نرسیده به پارک وی، مجتمع نوآوری لومی</span>
                </div>
              </div>
            </div>

            {/* Quick FAQ Box */}
            <div className="mt-6 pt-4 border-t border-[#E8E2DA]">
              <p className="text-xs text-[#8F8B85] mb-2 font-persian">
                شاید پاسخ پرسش شما هم‌اکنون در بخش سوالات متداول موجود باشد:
              </p>
              <button
                onClick={() => navigate({ name: 'faq' })}
                className="text-xs font-bold text-[#202224] hover:text-[#D4A396] transition-colors"
              >
                مشاهده پرسش‌های متداول ←
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
