"use client";

import { useState } from "react";
import Link from "next/link";

const faqItems = [
  {
    q: "Як скасувати або змінити замовлення?",
    a: "Ви можете скасувати або змінити замовлення у вашому особистому кабінеті до моменту його відправки продавцем, або написати в наш чат підтримки, вказавши номер замовлення."
  },
  {
    q: "Що робити, якщо товар прийшов із дефектом?",
    a: "Обов'язково зафіксуйте пошкодження у відділенні перевізника (складіть акт про пошкодження) та не забирайте посилку. Напишіть нам, і ми оформимо заміну або повернення коштів."
  },
  {
    q: "Які терміни повернення коштів?",
    a: "Повернення коштів на банківську картку здійснюється протягом 1–3 робочих днів з моменту перевірки повернутого товару продавцем."
  }
];

export default function SupportContent() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Дякуємо, ${formData.name}! Ваше повідомлення надіслано. Наш менеджер зв'яжеться з вами найближчим часом.`);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-gray-50 text-slate-800 antialiased py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Хлібні крихти */}
        <nav className="text-xs sm:text-sm text-gray-400 font-semibold flex items-center gap-2">
          <Link href="/" className="hover:text-blue-600 transition">Головна</Link>
          <span>/</span>
          <span className="text-gray-600">Підтримка 24/7</span>
        </nav>

        {/* Основний блок */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 sm:p-10 grid grid-cols-1 md:grid-cols-2 gap-10">
          
          {/* Ліва частина: Контакти та Месенджери */}
          <div className="space-y-6">
            <div className="space-y-2">
              <span className="text-blue-600 font-black text-xs uppercase tracking-wider bg-blue-50 px-2.5 py-1 rounded-md">
                Ми завжди поруч
              </span>
              <h1 className="text-3xl font-black text-slate-900 tracking-tight">
                Служба підтримки 24/7
              </h1>
              <p className="text-sm text-gray-400 font-semibold leading-relaxed">
                Оберіть зручний для вас спосіб зв'язку. Наші оператори готові відповісти на будь-яке запитання цілодобово.
              </p>
            </div>

            {/* Телефони та пошта */}
            <div className="space-y-3 pt-2 text-sm font-bold text-slate-700">
              <Link href="tel:0800000000" className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:text-blue-600 hover:bg-gray-100/50 transition">
                <span className="text-xl">📞</span>
                <div>
                  <p className="text-xs text-gray-400 font-semibold">Гаряча лінія (безкоштовно)</p>
                  <p>0 800 00 00 00</p>
                </div>
              </Link>
              <Link href="mailto:support@marketo.ua" className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:text-blue-600 hover:bg-gray-100/50 transition">
                <span className="text-xl">✉️</span>
                <div>
                  <p className="text-xs text-gray-400 font-semibold">Електронна пошта</p>
                  <p>support@marketo.ua</p>
                </div>
              </Link>
            </div>

            {/* Швидкі чати в месенджерах */}
            <div className="space-y-3">
              <p className="text-xs font-black uppercase text-slate-400 tracking-wider">Швидкі чати</p>
              <div className="grid grid-cols-2 gap-3">
                <Link href="https://t.me" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 p-3 bg-sky-50 text-sky-700 font-extrabold text-sm rounded-xl hover:bg-sky-100 transition">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M11.944 0C5.344 0 0 5.344 0 11.944c0 5.622 3.88 10.33 9.122 11.637.111.022.23-.022.28-.122l1.22-3.834 3.738 2.766c.078.056.178.067.267.022.089-.044.144-.133.155-.233l2.25-18.064c.011-.1-.033-.2-.111-.256a.274.274 0 0 0-.278-.011L.744 8.744a.279.279 0 0 0-.022.489l4.57 2.856 9.774-6.134c.056-.033.122-.033.167.011.044.044.044.122 0 .167l-7.9 7.155 1.056 4.334 2.856-2.222 3.967 2.934c.067.05./156.056.222.022.078-.033.133-.1.144-.189l3.41-17.067c.022-.1-.01-.2-.078-.267a.286.286 0 0 0-.256-.078L11.944 0z"/></svg>
                  Telegram
                </Link>
                <Link href="https://viber.com" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 p-3 bg-purple-50 text-purple-700 font-extrabold text-sm rounded-xl hover:bg-purple-100 transition">
                  <span className="text-base">💜</span>
                  Viber
                </Link>
              </div>
            </div>
          </div>

          {/* Права частина: Форма зворотного зв'язку */}
          <div className="bg-gray-50/50 border border-gray-100 p-6 rounded-2xl">
            <h3 className="font-extrabold text-slate-900 mb-4 flex items-center gap-2">
              📝 Написати нам
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-400 mb-1.5">Ваше ім'я</label>
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-blue-500 font-medium transition"
                  placeholder="Олександр"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 mb-1.5">Ваш Email</label>
                <input 
                  type="email" 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-blue-500 font-medium transition"
                  placeholder="alex@gmail.com"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 mb-1.5">Повідомлення</label>
                <textarea 
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-blue-500 font-medium transition resize-none"
                  placeholder="Опишіть ваше запитання..."
                  required
                />
              </div>
              <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl shadow-md shadow-blue-600/10 transition active:scale-98">
                Надіслати запит
              </button>
            </form>
          </div>

        </div>

        {/* Блок Частих Запитань (FAQ) */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 sm:p-10 space-y-4">
          <h2 className="text-xl font-extrabold text-slate-900 tracking-tight mb-2">
            Часті запитання
          </h2>
          <div className="space-y-3">
            {faqItems.map((item, idx) => (
              <div key={idx} className="border border-gray-150 rounded-xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-4 font-bold text-sm text-left bg-gray-50/50 hover:bg-gray-50 transition"
                >
                  <span>{item.q}</span>
                  <span className={`text-xs text-gray-400 transition-transform duration-200 ${openFaq === idx ? "rotate-180" : ""}`}>
                    ▼
                  </span>
                </button>
                {openFaq === idx && (
                  <div className="p-4 bg-white border-t border-gray-100 text-xs sm:text-sm text-gray-500 font-medium leading-relaxed animate-in fade-in duration-150">
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
