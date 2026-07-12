import Link from "next/link";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";
import { Heart, Search } from "lucide-react";
import Logo from "./Logo";
import HeaderMobileMenu from "./HeaderMobileMenu";
// 🔥 ДОДАНО: Імпортуємо живі індикатори лічильників кошика
import HeaderCartIcon from "./HeaderCartIcon";
import HeaderMobileCartIcon from "./HeaderMobileCartIcon";

export default async function Header() {
  // 1. Отримуємо дані сесії з кукі прямо на сервері маркетплейсу
  const cookieStore = await cookies();
  const userId = cookieStore.get("session_user_id")?.value;
  const userRole = cookieStore.get("session_user_role")?.value;

  let userSession = null;

  if (userId) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { name: true, avatarBlob: true }
    });

    if (user) {
      const avatarUrl = user.avatarBlob ? Buffer.from(user.avatarBlob).toString() : null;
      userSession = {
        name: user.name || "Користувач",
        avatar: avatarUrl,
      };
    }
  }

  const cabinetUrl = userRole === "ADMIN" ? "/admin" : userRole === "SELLER" ? "/seller" : "/cabinet";

  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50 text-slate-800 antialiased font-sans">
      
      {/* 1. ВЕРХНІЙ БАР */}
      <div className="bg-gray-50 border-b border-gray-100 text-xs text-gray-500 py-2 hidden lg:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex gap-5 font-medium">
            <Link href="/delivery" className="hover:text-blue-600 transition">Доставка і оплата</Link>
            <Link href="/returns" className="hover:text-blue-600 transition">Повернення</Link>
          </div>
          <div className="flex gap-1 items-center font-medium hover:text-blue-600 cursor-pointer transition">
            <Link href="/support">Підтримка</Link>
            <span className="text-[9px] text-gray-400">▼</span>
          </div>
        </div>
      </div>

      {/* 2. ОСНОВНА ПАНЕЛЬ */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between lg:gap-4">
        
        {/* Ряд для логотипу та мобільних іконок */}
        <div className="flex items-center justify-between w-full lg:w-auto gap-2">
          
          <HeaderMobileMenu cabinetUrl={cabinetUrl} userSession={userSession} />

          <div className="flex-shrink-0 transform scale-90 sm:scale-100 origin-left">
            <Logo />
          </div>

          {/* Мобільна навігація: ТЕПЕР З ЖИВИМ ЛІЧИЛЬНИКОМ */}
          <div className="flex items-center gap-2.5 sm:gap-4 text-gray-600 lg:hidden">
            {userSession ? (
              <Link 
                href={cabinetUrl} 
                className="w-8 h-8 rounded-full bg-blue-600 text-white font-black flex items-center justify-center text-[10px] overflow-hidden border border-gray-100 select-none shadow-xs"
              >
                {userSession.avatar ? (
                  <img src={userSession.avatar} alt="Кабінет" className="w-full h-full object-cover" />
                ) : (
                  (userSession.name || "Користувач").substring(0, 2).toUpperCase()
                )}
              </Link>
            ) : (
              <Link href="/auth/login" className="p-2 hover:text-blue-600 transition flex items-center justify-center">
                <span className="text-xl leading-none select-none">👤</span>
              </Link>
            )}
            <Link href="/favorites" className="p-2 hover:text-blue-600 transition relative"><Heart size={22} /></Link>
            
            {/* 🔥 ВИПРАВЛЕНО НА МОБІЛЬНОМУ: Кількість товарів змінюється автоматично */}
            <HeaderMobileCartIcon />
          </div>
        </div>

        {/* 3. ПОШУКОВА ЗОНА ТА КАТАЛОГ */}
        <div className="flex w-full lg:flex-1 lg:max-w-2xl items-center gap-2">
          <Link href="/catalog" className="hidden sm:flex bg-blue-600 text-white px-5 py-2.5 rounded-xl font-bold text-sm items-center gap-2 hover:bg-blue-700 active:scale-98 transition shadow-sm shadow-blue-600/10 whitespace-nowrap">
            ☰ Каталог товарів
          </Link>
          <div className="relative flex-1 flex">
            <input 
              type="text" 
              placeholder="Я шукаю..." 
              className="w-full pl-4 pr-12 sm:pr-36 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 font-medium transition" 
            />
            <div className="absolute right-20 top-1/2 -translate-y-1/2 text-xs font-bold text-gray-400 border-l pl-3 border-gray-200 hidden sm:flex items-center gap-1 cursor-pointer hover:text-gray-600">
              Усі категорії <span className="text-[9px]">▼</span>
            </div>
            <button className="absolute right-0 top-0 bottom-0 bg-blue-600 text-white px-4 sm:px-5 rounded-r-xl font-bold text-sm hover:bg-blue-700 transition flex items-center justify-center">
              <span className="hidden sm:inline">Знайти</span><Search size={18} className="sm:hidden" />
            </button>
          </div>
        </div>

        {/* 4. ДЕСКТОПНА НАВІГАЦІЯ */}
        <div className="hidden lg:flex items-center gap-5 text-gray-600">
          {userSession ? (
            <Link href={cabinetUrl} className="flex flex-col items-center gap-1 hover:text-blue-600 transition group max-w-[70px] focus:outline-none">
              <div className="w-6 h-6 rounded-full bg-blue-600 text-white font-black flex items-center justify-center text-[9px] overflow-hidden border border-gray-100 group-hover:scale-105 transition select-none shadow-xs">
                {userSession.avatar ? (
                  <img src={userSession.avatar} alt="Мій профіль" className="w-full h-full object-cover" />
                ) : (
                  (userSession.name || "Користувач").substring(0, 2).toUpperCase()
                )}
              </div>
              <span className="text-[11px] font-extrabold text-slate-800 tracking-tight text-center truncate w-full group-hover:text-blue-600 transition-colors">
                {userSession.name.split(" ")[0]}
              </span>
            </Link>
          ) : (
            <Link href="/auth/login" className="flex flex-col items-center gap-1 hover:text-blue-600 transition group focus:outline-none">
              <span className="text-xl group-hover:scale-105 transition leading-none select-none">👤</span>
              <span className="text-xs font-bold">Увійти</span>
            </Link>
          )}

          <Link href="/favorites" className="flex flex-col items-center gap-1 hover:text-blue-600 transition group relative focus:outline-none">
            <Heart size={20} className="group-hover:scale-105 transition" />
            <span className="text-xs font-bold">Обране</span>
          </Link>

          {/* 🔥 ВИПРАВЛЕНО НА ДЕСКТОПІ: Кількість товарів змінюється автоматично */}
          <HeaderCartIcon />
        </div>

      </div>
    </header>
  );
}
