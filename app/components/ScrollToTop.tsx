"use client";

import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  // Функція для відстеження позиції скролу
  useEffect(() => {
    const toggleVisibility = () => {
      // Кнопка з'являється, якщо проскролено більше 300px
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    
    // Обов'язково чистимо слухач подій при розмонтуванні компонента
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  // М'який скрол вгору
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  if (!isVisible) return null;

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Вгору"
      className="fixed bottom-6 right-6 z-50 bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-2xl shadow-lg shadow-blue-600/20 border border-blue-500/10 transition-all duration-300 hover:scale-110 active:scale-95 focus:outline-none animate-in fade-in zoom-in-75 duration-200 cursor-pointer"
    >
      <ArrowUp size={18} className="stroke-[3]" />
    </button>
  );
}
