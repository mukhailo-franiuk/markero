import { Metadata } from "next";
import Link from "next/link";
import { MoveLeft, HelpCircle, LayoutGrid, Search } from "lucide-react";

export const metadata: Metadata = {
  title: "Сторінку не знайдено (404) | Marketo",
  description: "Запитувана сторінка не існує або була перенесена на іншу адресу маркетплейса Marketo.",
};

export default function NotFound() {
  return (
    <div className="min-h-[85vh] bg-gray-50 flex items-center justify-center p-4 sm:p-6 font-sans text-slate-800 antialiased">
      <div className="bg-white border border-gray-150/80 rounded-3xl p-6 sm:p-10 max-w-lg w-full text-center shadow-xl space-y-6 animate-in zoom-in-95 duration-200">
        
        {/* КРАСИВИЙ ВІЗУАЛЬНИЙ ХЕДЕР З ЦИФРАМИ 404 */}
        <div className="relative py-4 select-none">
          <h1 className="text-7xl sm:text-8xl font-black text-slate-900/10 tracking-widest leading-none font-mono">
            404
          </h1>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="p-3 bg-blue-50 text-blue-600 rounded-2xl shadow-xs border border-blue-100/50 animate-bounce">
              <Search size={32} className="stroke-[2.5]" />
            </span>
          </div>
        </div>

        {/* ТЕКСТОВЕ ПОВІДОМЛЕННЯ */}
        <div className="space-y-2">
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight leading-tight">
            Сторінку не знайдено
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 font-semibold leading-relaxed max-w-sm mx-auto">
            На жаль, запитувана вами сторінка не існує, була видалена або тимчасово недоступна. Перевірте правильність написання URL-адреси.
          </p>
        </div>

        {/* НАВІГАЦІЙНІ КНОПКИ ДЛЯ ПОВЕРНЕННЯ КОРИСТУВАЧА */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          {/* Кнопка на головну */}
          <Link
            href="/"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black text-xs py-3.5 px-4 rounded-xl shadow-md shadow-blue-600/10 transition active:scale-95 flex items-center justify-center gap-2 group focus:outline-none"
          >
            <MoveLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" />
            На головну сторінку
          </Link>

          {/* Кнопка в каталог */}
          <Link
            href="/catalog"
            className="w-full bg-gray-50 hover:bg-gray-100 border border-gray-200 text-gray-600 hover:text-slate-800 font-bold text-xs py-3.5 px-4 rounded-xl transition active:scale-95 flex items-center justify-center gap-2 focus:outline-none"
          >
            <LayoutGrid size={14} />
            Перейти до каталогу
          </Link>
        </div>

        {/* СЕРВІСНА СТРИЧКА ПОМОЧІ */}
        <div className="pt-4 border-t border-gray-50 flex justify-center">
          <Link 
            href="/support" 
            className="text-[11px] font-black text-gray-400 hover:text-blue-600 flex items-center gap-1 transition"
          >
            <HelpCircle size={13} /> Знайшли помилку на сайті? Повідомте нас
          </Link>
        </div>

      </div>
    </div>
  );
}

