"use client";

import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import Logo from "./Logo";

const footerLinks = {
  about: [
    { title: "Про компанію", href: "/about" },
    { title: "Контакти", href: "/contacts" },
    { title: "Вакансії", href: "/careers" },
    { title: "Блог", href: "/blog" },
  ],
  support: [
    { title: "Доставка та оплата", href: "/delivery" },
    { title: "Повернення товару", href: "/returns" },
    { title: "Гарантія", href: "/warranty" },
    { title: "Питання та відповіді (FAQ)", href: "/faq" },
  ],
  categories: [
    { title: "Електроніка", href: "/catalog/electronics" },
    { title: "Одяг та взуття", href: "/catalog/clothes-shoes" },
    { title: "Дім і сад", href: "/catalog/home-garden" },
    { title: "Акційні товари", href: "/catalog/promo" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 mt-20 pt-16 pb-8 text-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ВЕРХНЯ ЧАСТИНА: 4 логічні стовпчики */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 pb-12 border-b border-gray-100">
          
          {/* Стовпчик 1: Логотип, контакти, соціальні мережі */}
          <div className="flex flex-col gap-5">
            <div className="opacity-95 transform scale-95 origin-left">
              <Logo />
            </div>
            
            <div className="flex flex-col gap-3 text-sm text-gray-500 font-medium mt-2">
              <Link href="tel:0800000000" className="flex items-center gap-2 hover:text-blue-600 transition">
                <Phone size={16} className="text-gray-400" />
                <span>0 800 00 00 00</span>
              </Link>
              <Link href="mailto:support@marketo.ua" className="flex items-center gap-2 hover:text-blue-600 transition">
                <Mail size={16} className="text-gray-400" />
                <span>support@marketo.ua</span>
              </Link>
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-gray-400 flex-shrink-0" />
                <span>Київ, Україна</span>
              </div>
            </div>

            {/* Блок соцмереж: Тільки чистий <Link> + Кастомні SVG */}
            <div className="flex items-center gap-3 mt-1">
              
              {/* Instagram */}
              <Link 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-8 h-8 rounded-xl bg-gray-50 hover:bg-pink-50 hover:text-pink-600 flex items-center justify-center text-gray-400 transition duration-200" 
                aria-label="Наш Instagram"
              >
                <svg className="w-[18px] h-[18px] stroke-current fill-none stroke-2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </Link>
              
              {/* Facebook */}
              <Link 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-8 h-8 rounded-xl bg-gray-50 hover:bg-blue-50 hover:text-blue-600 flex items-center justify-center text-gray-400 transition duration-200" 
                aria-label="Наш Facebook"
              >
                <svg className="w-[18px] h-[18px] fill-current" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
              </Link>

              {/* YouTube */}
              <Link 
                href="https://youtube.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-8 h-8 rounded-xl bg-gray-50 hover:bg-red-50 hover:text-red-600 flex items-center justify-center text-gray-400 transition duration-200" 
                aria-label="Наш YouTube"
              >
                <svg className="w-[18px] h-[18px] fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </Link>

              {/* Telegram */}
              <Link 
                href="https://t.me" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-8 h-8 rounded-xl bg-gray-50 hover:bg-sky-50 hover:text-sky-600 flex items-center justify-center text-gray-400 transition duration-200" 
                aria-label="Наш Telegram"
              >
                <svg className="w-[16px] h-[16px] fill-current mr-0.5" viewBox="0 0 24 24">
                  <path d="M11.944 0C5.344 0 0 5.344 0 11.944c0 5.622 3.88 10.33 9.122 11.637.111.022.23-.022.28-.122l1.22-3.834 3.738 2.766c.078.056.178.067.267.022.089-.044.144-.133.155-.233l2.25-18.064c.011-.1-.033-.2-.111-.256a.274.274 0 0 0-.278-.011L.744 8.744a.279.279 0 0 0-.022.489l4.57 2.856 9.774-6.134c.056-.033.122-.033.167.011.044.044.044.122 0 .167l-7.9 7.155 1.056 4.334 2.856-2.222 3.967 2.934c.067.05.156.056.222.022.078-.033.133-.1.144-.189l3.41-17.067c.022-.1-.01-.2-.078-.267a.286.286 0 0 0-.256-.078L11.944 0z"/>
                </svg>
              </Link>

            </div>
          </div>

          {/* Стовпчик 2: Інформація про компанію */}
          <div>
            <h5 className="font-extrabold text-sm uppercase tracking-wider text-slate-900 mb-4">Компанія</h5>
            <ul className="flex flex-col gap-2.5 text-sm text-gray-500 font-semibold">
              {footerLinks.about.map((link, idx) => (
                <li key={idx}>
                  <Link href={link.href} className="hover:text-blue-600 transition">{link.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Стовпчик 3: Допомога користувачеві */}
          <div>
            <h5 className="font-extrabold text-sm uppercase tracking-wider text-slate-900 mb-4">Допомога</h5>
            <ul className="flex flex-col gap-2.5 text-sm text-gray-500 font-semibold">
              {footerLinks.support.map((link, idx) => (
                <li key={idx}>
                  <Link href={link.href} className="hover:text-blue-600 transition">{link.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Стовпчик 4: Розсилка (Newsletter) */}
          <div className="flex flex-col gap-4">
            <div>
              <h5 className="font-extrabold text-sm uppercase tracking-wider text-slate-900 mb-1">Будьте в курсі</h5>
              <p className="text-xs text-gray-400 font-medium">Дізнавайтеся першими про знижки та акції від українських брендів</p>
            </div>
            <form onSubmit={(e) => e.preventDefault()} className="relative flex items-center">
              <input 
                type="email" 
                placeholder="Ваш Email" 
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-blue-500 font-medium transition"
                required
              />
              <button 
                type="submit" 
                className="absolute right-1 top-1 bottom-1 bg-blue-600 hover:bg-blue-700 text-white px-3 rounded-lg flex items-center justify-center transition active:scale-95"
                aria-label="Підписатися"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
                </svg>
              </button>
            </form>
          </div>

        </div>

        {/* НИЖНЯ ЧАСТИНА: Копірайт, Юридичні посилання, Платіжні значки */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-400 font-semibold">
          
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-6 text-center md:text-left">
            <span>© {new Date().getFullYear()} Marketo. Всі права захищені.</span>
            <div className="flex gap-4">
              <Link href="/privacy" className="hover:text-gray-600 transition">Політика конфіденційності</Link>
              <Link href="/terms" className="hover:text-gray-600 transition">Публічна оферта</Link>
            </div>
          </div>

          {/* Платіжні логотипи */}
          <div className="flex items-center gap-2 opacity-60">
            <div className="px-2 py-1 bg-gray-50 border rounded font-black tracking-tighter text-[10px] text-slate-700 select-none">VISA</div>
            <div className="px-2 py-1 bg-gray-50 border rounded font-black italic tracking-tight text-[10px] text-slate-700 select-none">mastercard</div>
            <div className="px-2 py-1 bg-gray-50 border rounded font-bold text-[9px] text-blue-800 select-none">LiqPay</div>
          </div>

        </div>

      </div>
    </footer>
  );
}
