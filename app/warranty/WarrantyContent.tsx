import Link from "next/link";

export default function WarrantyContent() {
  return (
    <div className="min-h-screen bg-gray-50 text-slate-800 antialiased py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl border border-gray-100 shadow-sm p-6 sm:p-10 space-y-10">
        
        {/* Хлібні крихти */}
        <nav className="text-xs sm:text-sm text-gray-400 font-semibold flex items-center gap-2">
          <Link href="/" className="hover:text-blue-600 transition">Головна</Link>
          <span>/</span>
          <span className="text-gray-600">Гарантія якості</span>
        </nav>

        {/* Головний блок-банер */}
        <div className="bg-gradient-to-r from-amber-400 to-orange-500 text-white rounded-2xl p-6 sm:p-8 relative overflow-hidden shadow-lg shadow-amber-500/10">
          <div className="relative z-10 max-w-xl space-y-3">
            <span className="bg-white/20 text-white font-extrabold text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-md">
              Офіційні зобов'язання
            </span>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight">
              100% Гарантія якості та захисту
            </h1>
            <p className="text-xs sm:text-sm text-amber-50 font-medium leading-relaxed">
              Ми співпрацюємо лише з перевіреними продавцями та брендами. На всі товари, представлені в маркетплейсі Marketo, розповсюджується офіційна гарантія.
            </p>
          </div>
          {/* Декоративна медаль на SVG */}
          <div className="absolute right-6 bottom-1/2 translate-y-1/2 text-white/10 hidden md:block select-none pointer-events-none">
            <svg className="w-40 h-40 fill-current" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H7c0-2.76 2.24-5 5-5s5 2.24 5 5c0 1.04-.42 1.99-1.07 2.75z"/>
            </svg>
          </div>
        </div>

        {/* Ключові положення гарантії */}
        <div className="space-y-6">
          <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
            Ваші права як покупця
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Повернення 14 днів */}
            <div className="p-6 bg-gray-50 border border-gray-150 rounded-2xl space-y-2">
              <div className="text-2xl">🔄</div>
              <h3 className="font-extrabold text-slate-900">Обмін та повернення протягом 14 днів</h3>
              <p className="text-xs sm:text-sm text-gray-400 font-semibold leading-normal">
                Відповідно до Закону України «Про захист прав споживачів», ви можете повернути або обміняти товар належної якості протягом 14 днів, якщо він не використовувався, збережено його товарний вигляд, пломби та розрахунковий документ.
              </p>
            </div>

            {/* Офіційні сервісні центри */}
            <div className="p-6 bg-gray-50 border border-gray-150 rounded-2xl space-y-2">
              <div className="text-2xl">🛠️</div>
              <h3 className="font-extrabold text-slate-900">Обслуговування в сервісних центрах</h3>
              <p className="text-xs sm:text-sm text-gray-400 font-semibold leading-normal">
                Складні технічні товари супроводжуються гарантійним талоном від виробника чи продавця. У разі несправності ви маєте право на безкоштовний ремонт в авторизованих сервісних центрах протягом усього гарантійного терміну.
              </p>
            </div>
          </div>
        </div>

        {/* Покроковий процес повернення товару */}
        <div className="space-y-6 border-t pt-8 border-gray-100">
          <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
            Як оформити обмін або повернення?
          </h2>
          
          <div className="relative border-l-2 border-blue-100 pl-6 ml-3 space-y-6 text-sm font-semibold text-gray-500">
            {/* Крок 1 */}
            <div className="relative">
              <span className="absolute -left-[31px] top-0 bg-blue-600 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-black">1</span>
              <h4 className="text-slate-900 font-extrabold text-sm mb-1">Перевірте умови</h4>
              <p className="text-xs text-gray-400 leading-normal">Переконайтеся, що товарний вигляд продукту, упаковка, ярлики та чек повністю збережені, а з моменту покупки не минуло 14 днів.</p>
            </div>

            {/* Крок 2 */}
            <div className="relative">
              <span className="absolute -left-[31px] top-0 bg-blue-600 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-black">2</span>
              <h4 className="text-slate-900 font-extrabold text-sm mb-1">Зв'яжіться з підтримкою</h4>
              <p className="text-xs text-gray-400 leading-normal">Напишіть нам у чат підтримки або заповніть форму зворотного зв'язку, вказавши номер замовлення та причину повернення.</p>
            </div>

            {/* Крок 3 */}
            <div className="relative">
              <span className="absolute -left-[31px] top-0 bg-blue-600 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-black">3</span>
              <h4 className="text-slate-900 font-extrabold text-sm mb-1">Надішліть посилку та отримайте кошти</h4>
              <p className="text-xs text-gray-400 leading-normal">Відправте товар назад за вказаними реквізитами. Після перевірки товару продавцем гроші повернуться на вашу картку протягом 1–3 робочих днів.</p>
            </div>
          </div>
        </div>

        {/* Блок швидкої дії */}
        <div className="bg-blue-50/50 rounded-2xl p-6 border border-blue-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <h4 className="font-extrabold text-sm text-blue-900 mb-0.5">Потрібна допомога з гарантійним випадком?</h4>
            <p className="text-xs text-blue-700/80 font-medium">Наша служба підтримки працює цілодобово.</p>
          </div>
          <Link 
            href="/support" 
            className="bg-blue-600 text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-xl hover:bg-blue-700 transition active:scale-98 shadow-md shadow-blue-600/10 whitespace-nowrap"
          >
            Зв'язатися з нами
          </Link>
        </div>

      </div>
    </div>
  );
}
