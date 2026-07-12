"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";

// Дані для слайдів маркетплейсу
const slides = [
  {
    id: 1,
    title: "Підтримуй українське",
    subtitle: "Покупки з користю для тебе та країни",
    desc1: "Товари від перевірених продавців",
    desc2: "з доставкою по всій Україні",
    btnText: "Перейти до покупок",
    href: "/catalog/ukrainian-products",
    bgFrom: "from-blue-50",
    bgTo: "to-indigo-100",
    accentCircle: "bg-amber-400",
    accentBlob: "bg-blue-400"
  },
  {
    id: 2,
    title: "Супер знижки до -25%",
    subtitle: "Популярні товари за найкращими цінами",
    desc1: "Смартфони, одяг, інструменти",
    desc2: "Кількість акційного товару обмежена",
    btnText: "Дивитись акції",
    href: "/catalog/promo",
    bgFrom: "from-amber-50",
    bgTo: "to-orange-100",
    accentCircle: "bg-red-500",
    accentBlob: "bg-amber-500"
  },
  {
    id: 3,
    title: "Все для дому та саду",
    subtitle: "Створюй затишок разом з нами",
    desc1: "Стильні меблі, декор та рослини",
    desc2: "Швидка та безпечна доставка меблів",
    btnText: "В каталог дому",
    href: "/catalog/home-garden",
    bgFrom: "from-emerald-50",
    bgTo: "to-teal-100",
    accentCircle: "bg-emerald-500",
    accentBlob: "bg-lime-400"
  },
  {
    id: 4,
    title: "Нові тренди взуття",
    subtitle: "Оновлюй свій гардероб на сезон",
    desc1: "Оригінальні кросівки New Balance",
    desc2: "Примірка перед оплатою у відділенні",
    btnText: "Обрати взуття",
    href: "/catalog/clothes-shoes",
    bgFrom: "from-purple-50",
    bgTo: "to-pink-100",
    accentCircle: "bg-purple-600",
    accentBlob: "bg-pink-400"
  }
];

export default function HeroBanner() {
  const [current, setCurrent] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  // 1. Автоплей: перемикання слайду кожні 5 секунд
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // Навігаційні функції
  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

  // 2. Оживлення свайпів для мобільних телефонів
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) nextSlide();
    if (isRightSwipe) prevSlide();

    touchStartX.current = null;
    touchEndX.current = null;
  };

  return (
    <section 
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className="relative rounded-2xl overflow-hidden min-h-[360px] flex items-center group/banner select-none border border-gray-100 shadow-xs"
    >
      {/* Слайди з плавною анімацією прозорості (Fade Effect) */}
      {slides.map((slide, idx) => (
        <div
          key={slide.id}
          className={`absolute inset-0 w-full h-full bg-gradient-to-r ${slide.bgFrom} ${slide.bgTo} flex items-center transition-all duration-700 ease-in-out ${
            idx === current 
              ? "opacity-100 pointer-events-auto scale-100 z-10" 
              : "opacity-0 pointer-events-none scale-98 z-0"
          }`}
        >
          {/* Текстовий контент слайду */}
          <div className="relative z-10 max-w-xl pl-6 sm:pl-12 lg:pl-16 py-12 flex flex-col items-start gap-4">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 leading-tight">
              {slide.title}
            </h2>
            <p className="text-lg sm:text-xl font-bold text-blue-600">
              {slide.subtitle}
            </p>
            <div className="text-sm sm:text-base text-gray-500 font-bold">
              <p>{slide.desc1}</p>
              <p>{slide.desc2}</p>
            </div>
            <Link 
              href={slide.href} 
              className="mt-2 bg-blue-600 text-white font-bold px-8 py-3 rounded-xl shadow-lg shadow-blue-600/10 hover:bg-blue-700 hover:shadow-blue-700/20 transition transform hover:-translate-y-0.5 active:translate-y-0"
            >
              {slide.btnText}
            </Link>
          </div>

          {/* Анімовані графічні шейпи на бекграунді */}
          <div className="absolute inset-y-0 right-0 w-full lg:w-2/3 h-full pointer-events-none">
            <div className="absolute inset-0 bg-gradient-to-l from-white/10 via-transparent to-transparent"></div>
            {/* Велике коло */}
            <div className={`absolute right-12 bottom-0 w-72 h-80 ${slide.accentCircle} rounded-t-full opacity-30 blur-xs transition-transform duration-1000 ${idx === current ? 'translate-y-0' : 'translate-y-12'} hidden sm:block`} />
            {/* Мале коло */}
            <div className={`absolute right-48 top-12 w-64 h-64 ${slide.accentBlob} rounded-full opacity-20 blur-xs transition-transform duration-1000 ${idx === current ? 'scale-100' : 'scale-90'} hidden sm:block`} />
          </div>
        </div>
      ))}

      {/* 3. Кнопки навігації (Стрілочки) — ховаються на мобільних і плавно з'являються на десктопі при наведенні */}
      <button 
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-white/80 hover:bg-white text-slate-800 rounded-full flex items-center justify-center shadow-md hover:scale-105 active:scale-95 transition opacity-0 group-hover/banner:opacity-100 hidden md:flex font-bold"
        aria-label="Попередній слайд"
      >
        <svg className="w-5 h-5 stroke-current fill-none stroke-2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" /></svg>
      </button>
      <button 
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-white/80 hover:bg-white text-slate-800 rounded-full flex items-center justify-center shadow-md hover:scale-105 active:scale-95 transition opacity-0 group-hover/banner:opacity-100 hidden md:flex font-bold"
        aria-label="Наступний слайд"
      >
        <svg className="w-5 h-5 stroke-current fill-none stroke-2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
      </button>

      {/* 4. Інтерактивні Буліти (Крапки пагінації) */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2.5 z-20">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              idx === current 
                ? "w-7 bg-blue-600" 
                : "w-2.5 bg-gray-300 hover:bg-gray-400"
            }`}
            aria-label={`Перейти до слайду ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
}

