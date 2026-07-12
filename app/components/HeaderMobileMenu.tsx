"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

interface HeaderMobileMenuProps {
  cabinetUrl: string;
  userSession: { name: string; avatar: string | null } | null;
}

export default function HeaderMobileMenu({ cabinetUrl, userSession }: HeaderMobileMenuProps) {
  const [isOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <button 
        onClick={() => setIsMenuOpen(!isOpen)}
        className="lg:hidden p-2 -ml-2 text-gray-600 hover:text-blue-600 transition focus:outline-none"
        aria-label="Перемикач меню"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {isOpen && (
        <div className="lg:hidden fixed inset-0 top-[115px] bg-slate-900/40 backdrop-blur-xs z-40 transition-all duration-300">
          <div className="bg-white w-4/5 max-w-sm h-full border-r border-gray-100 p-5 flex flex-col gap-6 shadow-2xl animate-in slide-in-from-left duration-200">
            
            <Link 
              href="/catalog" 
              onClick={() => setIsMenuOpen(false)}
              className="bg-blue-600 text-white text-center font-bold py-3 rounded-xl block text-sm"
            >
              ☰ Весь каталог товарів
            </Link>

            <div className="flex flex-col gap-4 font-bold text-sm text-slate-800 border-t pt-4 border-gray-100">
              {/* Додаємо посилання на кабінет у мобільне меню */}
              {userSession && (
                <Link href={cabinetUrl} onClick={() => setIsMenuOpen(false)} className="p-1 text-blue-600 font-black">
                  👤 Мій кабінет ({userSession.name.split(" ")[0]})
                </Link>
              )}
              <Link href="/delivery" onClick={() => setIsMenuOpen(false)} className="p-1 hover:text-blue-600">Доставка і оплата</Link>
              <Link href="/returns" onClick={() => setIsMenuOpen(false)} className="p-1 hover:text-blue-600">Повернення</Link>
              <Link href="/support" onClick={() => setIsMenuOpen(false)} className="p-1 hover:text-blue-600">Служба підтримки</Link>
            </div>
            
            <div className="mt-auto pb-8 text-xs text-gray-400 text-center font-medium border-t pt-4">
              Гаряча лінія: <span className="text-slate-800 font-bold">0 800 00 00 00</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
