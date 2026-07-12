"use client";

import { useState } from "react";
import Link from "next/link";

export default function DeliveryContent() {
  const [activeTab, setActiveTab] = useState<"delivery" | "payment">("delivery");

  return (
    <div className="min-h-screen bg-gray-50 text-slate-800 antialiased py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl border border-gray-100 shadow-sm p-6 sm:p-10">
        
        {/* Хлібні крихти через Next.js Link */}
        <nav className="text-xs sm:text-sm text-gray-400 font-semibold mb-6 flex items-center gap-2">
          <Link href="/" className="hover:text-blue-600 transition">Головна</Link>
          <span>/</span>
          <span className="text-gray-600">Доставка і оплата</span>
        </nav>

        {/* Заголовок сторінки */}
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-8">
          Умови доставки та оплати
        </h1>

        {/* Перемикач табів (Вкладок) */}
        <div className="flex border-b border-gray-150 mb-8 gap-4 sm:gap-8">
          <button
            onClick={() => setActiveTab("delivery")}
            className={`pb-4 text-base sm:text-lg font-extrabold border-b-2 transition-all duration-200 flex items-center gap-2 ${
              activeTab === "delivery"
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-gray-400 hover:text-slate-600"
            }`}
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4zM6 18.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm11.5-8.5l2.25 3H17v-3h.5zM17 18.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/>
            </svg>
            Доставка
          </button>
          
          <button
            onClick={() => setActiveTab("payment")}
            className={`pb-4 text-base sm:text-lg font-extrabold border-b-2 transition-all duration-200 flex items-center gap-2 ${
              activeTab === "payment"
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-gray-400 hover:text-slate-600"
            }`}
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M21 18v1c0 1.1-.9 2-2 2H5c-1.11 0-2-.9-2-2V5c0-1.1.89-2 2-2h14c1.1 0 2 .9 2 2v1h-9c-1.11 0-2 .9-2 2v8c0 1.1.89 2 2 2h9zm-9-2h10V8H12v8zm4-2.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/>
            </svg>
            Оплата
          </button>
        </div>

        {/* ВМІСТ ВКЛАДКИ: ДОСТАВКА */}
        {activeTab === "delivery" && (
          <div className="space-y-8 animate-in fade-in duration-200">
            <p className="text-gray-500 font-medium leading-relaxed">
              Ми робимо все можливе, щоб ви отримали свої покупки якнайшвидше. Інтернет-магазин Marketo здійснює доставку товарів від перевірених продавців у будь-який куточок України.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-5 rounded-2xl bg-gray-50 border border-gray-100 flex flex-col gap-3">
                <div className="text-xl">📦</div>
                <h3 className="font-extrabold text-slate-900">Нова Пошта</h3>
                <p className="text-xs sm:text-sm text-gray-400 font-semibold leading-normal">
                  Доставка у відділення, поштомат або за адресою кур'єром. Термін доставки: 1–3 дні. Вартість — за тарифами перевізника.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-gray-50 border border-gray-100 flex flex-col gap-3">
                <div className="text-xl">✉️</div>
                <h3 className="font-extrabold text-slate-900">Укрпошта</h3>
                <p className="text-xs sm:text-sm text-gray-400 font-semibold leading-normal">
                  Економічний спосіб доставки у найближче відділення. Термін доставки: 3–6 днів. Вартість — за тарифами перевізника.
                </p>
              </div>
            </div>

            <div className="border-t pt-6 border-gray-100 text-xs sm:text-sm text-gray-400 font-medium">
              💡 <span className="font-bold text-slate-800">Важливо:</span> При отриманні посилки обов'язково перевіряйте цілісність товару безпосередньо у відділенні служби доставки.
            </div>
          </div>
        )}

        {/* ВМІСТ ВКЛАДКИ: ОПЛАТА */}
        {activeTab === "payment" && (
          <div className="space-y-8 animate-in fade-in duration-200">
            <p className="text-gray-500 font-medium leading-relaxed">
              Для вашої зручності ми пропонуємо кілька абсолютно безпечних способів оплати замовлення онлайн або при його отриманні.
            </p>

            <div className="space-y-4">
              <div className="p-5 rounded-2xl bg-gray-50 border border-gray-100 flex items-start gap-4">
                <span className="text-2xl mt-0.5">💳</span>
                <div>
                  <h3 className="font-extrabold text-slate-900 mb-1">Онлайн-оплата карткою</h3>
                  <p className="text-xs sm:text-sm text-gray-400 font-semibold leading-normal">
                    Миттєва та безпечна оплата через системи Visa, Mastercard або LiqPay безпосередньо на сайті під час оформлення замовлення.
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-gray-50 border border-gray-100 flex items-start gap-4">
                <span className="text-2xl mt-0.5">💵</span>
                <div>
                  <h3 className="font-extrabold text-slate-900 mb-1">Накладений платіж (Оплата при отриманні)</h3>
                  <p className="text-xs sm:text-sm text-gray-400 font-semibold leading-normal">
                    Оплата готівкою або карткою у відділенні компанії перевізника після огляду товару. Зверніть увагу, перевізник може стягувати комісію за переказ коштів.
                  </p>
                </div>
              </div>
            </div>

            {/* Блок зворотної трансляції на головну */}
            <div className="bg-blue-50/50 rounded-2xl p-5 border border-blue-100 text-center">
              <p className="text-sm font-bold text-blue-700 mb-3">Виникли додаткові запитання?</p>
              <Link href="/support" className="inline-block bg-blue-600 text-white font-bold text-xs sm:text-sm px-6 py-2.5 rounded-xl hover:bg-blue-700 transition active:scale-98">
                Зв'язатися з підтримкою
              </Link>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
