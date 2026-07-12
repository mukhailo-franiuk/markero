import Link from "next/link";

export default function PaymentContent() {
  return (
    <div className="min-h-screen bg-gray-50 text-slate-800 antialiased py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl border border-gray-100 shadow-sm p-6 sm:p-10 space-y-10">
        
        {/* Хлібні крихти */}
        <nav className="text-xs sm:text-sm text-gray-400 font-semibold flex items-center gap-2">
          <Link href="/" className="hover:text-blue-600 transition">Головна</Link>
          <span>/</span>
          <span className="text-gray-600">Безпечна оплата</span>
        </nav>

        {/* Головний банер безпеки */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-2xl p-6 sm:p-8 relative overflow-hidden shadow-lg shadow-blue-600/10">
          <div className="relative z-10 max-w-xl space-y-3">
            <span className="bg-white/20 text-white font-extrabold text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-md">
              Конфіденційність та захист
            </span>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight">
              Ваші платежі під надійним захистом
            </h1>
            <p className="text-xs sm:text-sm text-blue-100 font-medium leading-relaxed">
              Усі транзакції на Marketo проходять через захищені шлюзи з підтримкою технології 3D-Secure. Ми не зберігаємо дані ваших банківських карток.
            </p>
          </div>
          {/* Графічний фоновий щит */}
          <div className="absolute right-6 bottom-1/2 translate-y-1/2 text-white/10 hidden md:block select-none pointer-events-none">
            <svg className="w-40 h-40 fill-current" viewBox="0 0 24 24">
              <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z"/>
            </svg>
          </div>
        </div>

        {/* Доступні методи оплати */}
        <div className="space-y-6">
          <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
            Способи оплати замовлення
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Оплата онлайн */}
            <div className="p-6 bg-gray-50 border border-gray-150 rounded-2xl flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="text-2xl">💳</div>
                <h3 className="font-extrabold text-slate-900">Онлайн-оплата (Visa / Mastercard / LiqPay)</h3>
                <p className="text-xs sm:text-sm text-gray-400 font-semibold leading-normal">
                  Найшвидший спосіб оплати. Кошти списуються лише після підтвердження наявності товару продавцем. Без жодних прихованих комісій.
                </p>
              </div>
              <div className="flex items-center gap-2 pt-2 border-t border-gray-200/60 opacity-70">
                <span className="text-[10px] font-black border bg-white px-2 py-0.5 rounded text-slate-700">VISA</span>
                <span className="text-[10px] font-black italic border bg-white px-2 py-0.5 rounded text-slate-700">mastercard</span>
                <span className="text-[9px] font-bold border bg-white px-2 py-0.5 rounded text-blue-800">LiqPay</span>
              </div>
            </div>

            {/* Накладений платіж */}
            <div className="p-6 bg-gray-50 border border-gray-150 rounded-2xl flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="text-2xl">💵</div>
                <h3 className="font-extrabold text-slate-900">Оплата при отриманні (Накладений платіж)</h3>
                <p className="text-xs sm:text-sm text-gray-400 font-semibold leading-normal">
                  Ви можете оплатити товар готівкою або карткою безпосередньо у відділенні «Нової Пошти» або «Укрпошти» після повного огляду та примірки посилки.
                </p>
              </div>
              <p className="text-[11px] font-bold text-amber-600 bg-amber-50 rounded-lg px-3 py-1.5 self-start">
                ⚠️ Зверніть увагу: перевізник стягує комісію за зворотний переказ грошей.
              </p>
            </div>
          </div>
        </div>

        {/* Інформація про стандарти безпеки */}
        <div className="border-t pt-8 border-gray-100 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center sm:text-left">
          <div className="space-y-1">
            <h4 className="font-extrabold text-sm text-slate-900">🔒 Шифрування SSL</h4>
            <p className="text-xs text-gray-400 font-semibold leading-normal">
              Всі дані покупців захищені надійним 256-бітним криптографічним сертифікатом шифрування.
            </p>
          </div>
          <div className="space-y-1">
            <h4 className="font-extrabold text-sm text-slate-900">🛡️ Стандарти PCI DSS</h4>
            <p className="text-xs text-gray-400 font-semibold leading-normal">
              Платіжні шлюзи повністю відповідають міжнародним стандартам безпеки індустрії платіжних карток.
            </p>
          </div>
          <div className="space-y-1">
            <h4 className="font-extrabold text-sm text-slate-900">✅ Повернення коштів</h4>
            <p className="text-xs text-gray-400 font-semibold leading-normal">
              Якщо товар не підійшов або має дефект, ми гарантуємо повернення коштів згідно з чинним законодавством.
            </p>
          </div>
        </div>

        {/* Блок перенаправлення до покупок */}
        <div className="text-center pt-4">
          <Link 
            href="/catalog" 
            className="inline-block bg-blue-600 text-white font-bold text-sm px-8 py-3 rounded-xl hover:bg-blue-700 transition active:scale-98 shadow-md shadow-blue-600/10"
          >
            Повернутися до покупок
          </Link>
        </div>

      </div>
    </div>
  );
}
