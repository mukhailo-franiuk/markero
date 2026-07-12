"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { Trash2, Plus, Minus, ArrowLeft, CreditCard, ShoppingBag, Store } from "lucide-react";

export default function CartPage() {
  const { cartItems, updateQuantity, removeFromCart, cartTotal, cartCount } = useCart();

  return (
    <div className="min-h-screen bg-gray-50 text-slate-800 antialiased py-10 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* ХЕДЕР СТОРІНКИ ТА НАВІГАЦІЯ НАЗАД */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-200/60 pb-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-gray-400">
              <Link href="/" className="hover:text-blue-600 transition">Головна</Link>
              <span>/</span>
              <span className="text-gray-500 font-bold">Мій кошик</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-3">
              <span className="p-2.5 bg-blue-600 text-white rounded-2xl text-xl sm:text-2xl shadow-md shadow-blue-600/10">
                <ShoppingBag size={22} />
              </span>
              Кошик покупця
            </h1>
          </div>

          <Link 
            href="/catalog" 
            className="flex items-center gap-2 bg-white border border-gray-200 text-gray-600 px-4 py-2 rounded-xl font-bold text-xs sm:text-sm hover:bg-gray-50 hover:text-slate-800 active:scale-98 transition shadow-xs"
          >
            <ArrowLeft size={16} /> Продовжити покупки
          </Link>
        </div>

        {/* ПЕРЕВІРКА: ЯКЩО КОШИК ПОРОЖНІЙ */}
        {cartItems.length === 0 ? (
          <div className="bg-white border border-gray-150/60 rounded-3xl p-12 text-center max-w-md mx-auto space-y-4 animate-in fade-in duration-200">
            <div className="text-5xl select-none">🛒</div>
            <div className="space-y-1">
              <h3 className="text-base font-black text-slate-900 uppercase tracking-wider">Ваш кошик порожній</h3>
              <p className="text-xs text-gray-400 font-semibold leading-relaxed">
                Ви ще не додали жодного товару до вашого замовлення. Перегляньте наш глобальний каталог, щоб знайти найкращі пропозиції!
              </p>
            </div>
            <Link 
              href="/catalog" 
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-black text-xs px-6 py-3 rounded-xl shadow-md shadow-blue-600/10 transition active:scale-95"
            >
              Перейти до каталогу товарів
            </Link>
          </div>
        ) : (
          /* ДВОКОЛОНКОВА СТРУКТУРА: СПИСОК ТОВАРІВ + ЧЕК-ЛИСТ СУМИ */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            
            {/* ЛІВА СЕКЦІЯ: РЕЄСТР ДОДАНИХ ТОВАРІВ */}
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item) => (
                <div 
                  key={item.id} 
                  className="bg-white border border-gray-150/60 p-4 rounded-3xl flex items-center gap-4 shadow-xs relative hover:border-gray-200 transition duration-150 animate-in fade-in"
                >
                  {/* ФОТОГРАФІЯ ТОВАРУ */}
                  <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gray-50 border border-gray-100 rounded-2xl flex items-center justify-center p-2 overflow-hidden flex-shrink-0">
                    {item.image ? (
                      <img src={item.image} alt={item.title} className="w-full h-full object-contain" />
                    ) : (
                      <span className="text-2xl select-none">📦</span>
                    )}
                  </div>

                  {/* ОПИС ТА ЦІНОВІ ХАРАКТЕРИСТИКИ */}
                  <div className="flex-1 min-w-0 space-y-2">
                    <div className="space-y-0.5">
                      {/* Назва крамниці */}
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-wider flex items-center gap-1">
                        <Store size={12} className="text-gray-300" />
                        {item.shopName || "Платформа Marketo"}
                      </p>
                      {/* Назва товару */}
                      <h3 className="font-extrabold text-slate-900 text-sm sm:text-base tracking-tight truncate hover:text-blue-600 transition-colors">
                        <Link href={`/product/${item.slug}`}>{item.title}</Link>
                      </h3>
                    </div>

                    {/* ПАНЕЛЬ КЕРУВАННЯ КІЛЬКІСТЮ ТА ЦІНОЮ */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      
                      {/* Інпути Плюс / Мінус */}
                      <div className="flex items-center bg-gray-50 border border-gray-200 rounded-xl px-1 py-0.5 shadow-xs">
                        <button 
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1.5 text-gray-500 hover:text-blue-600 hover:bg-white rounded-lg transition active:scale-90"
                        >
                          <Minus size={12} className="stroke-[2.5]" />
                        </button>
                        <span className="w-8 text-center text-xs font-black text-slate-900 select-none">
                          {item.quantity}
                        </span>
                        <button 
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1.5 text-gray-500 hover:text-blue-600 hover:bg-white rounded-lg transition active:scale-90"
                        >
                          <Plus size={12} className="stroke-[2.5]" />
                        </button>
                      </div>

                      {/* Сумарна ціна за дану позицію */}
                      <span className="text-sm sm:text-base font-black text-slate-900">
                        {(item.price * item.quantity).toLocaleString("uk-UA")}{" "}
                        <span className="text-xs font-bold text-blue-600">₴</span>
                      </span>
                    </div>
                  </div>

                  {/* КНОПКА ВИДАЛЕННЯ (КОШИК) ПРАВОРУЧ ЗВЕРХУ */}
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                    className="absolute top-4 right-4 text-gray-400 hover:text-red-500 p-1.5 hover:bg-red-50 rounded-xl transition cursor-pointer"
                    title="Видалити з кошика"
                  >
                    <Trash2 size={16} />
                  </button>

                </div>
              ))}
            </div>

            {/* ПРАВА СЕКЦІЯ: БЛОК ПІДРАХУНКУ СУМИ ТА ЧЕКАУТУ */}
            <div className="bg-white border border-gray-150/60 p-6 rounded-3xl shadow-xs space-y-5 lg:sticky lg:top-[160px]">
              <h3 className="font-extrabold text-xs uppercase tracking-wider text-gray-400 border-b pb-3 border-gray-100 flex items-center gap-2">
                🧾 Разом до сплати
              </h3>

              <div className="space-y-2.5 text-xs font-bold text-gray-500">
                <div className="flex justify-between">
                  <span>Усього одиниць товару:</span>
                  <span className="text-slate-800 font-extrabold">{cartCount} шт.</span>
                </div>
                <div className="flex justify-between">
                  <span>Доставка Новою Поштою:</span>
                  <span className="text-emerald-500 font-black uppercase tracking-wide text-[10px] bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-100/30">За тарифами НП</span>
                </div>
                <div className="flex justify-between pt-3 border-t border-dashed border-gray-100 items-baseline">
                  <span className="text-sm font-extrabold text-slate-900">Загальна сума:</span>
                  <span className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                    {cartTotal.toLocaleString("uk-UA")}{" "}
                    <span className="text-sm font-bold text-blue-600">₴</span>
                  </span>
                </div>
              </div>

              {/* КНОПКА ПЕРЕХОДУ ДО ОФОРМЛЕННЯ ЗАМОВЛЕННЯ */}
              <Link
                href="/checkout"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black text-xs sm:text-sm py-4 px-4 rounded-xl shadow-md shadow-blue-600/10 transition active:scale-98 flex items-center justify-center gap-2 group focus:outline-none"
              >
                <CreditCard size={16} className="group-hover:scale-105 transition" />
                Оформити замовлення
              </Link>

              <p className="text-[10px] text-gray-400 font-semibold text-center leading-normal max-w-[220px] mx-auto pt-1">
                Натискаючи кнопку, ви переходите до безпечного шлюзу оформлення доставки.
              </p>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
