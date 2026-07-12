"use client";

import Link from "next/link";

interface AdminSidebarProps {
  activeMenu: string;
  setActiveMenu: (menu: string) => void;
  isSidebarOpen: boolean;
  setIsLogoutModalOpen: (open: boolean) => void;
}

export default function AdminSidebar({
  activeMenu,
  setActiveMenu,
  isSidebarOpen,
  setIsLogoutModalOpen,
}: AdminSidebarProps) {
 // 🔽 ПЕРЕВІРТЕ ЦЕЙ МАСИВ У ФАЙЛІ app/admin/components/AdminSidebar.tsx:
const menuItems = [
  { id: "dashboard", label: "Аналітика", icon: "📊" },
  { id: "shops", label: "Крамниці", icon: "🏬" },
  
  // 🔥 КРИТИЧНО: Тут має бути строго id: "categories" (з малої літери)
  { id: "categories", label: "Категорії", icon: "📂" }, 
  
  // 🔥 КРИТИЧНО: Тут має бути строго id: "products"
  { id: "products", label: "Товари", icon: "📦" }, 
  
  { id: "users", label: "Користувачі", icon: "👥" },
  { id: "orders", label: "Замовлення", icon: "🧾" },
];


  return (
    <aside
      className={`bg-slate-950 border-r border-slate-800 flex flex-col justify-between transition-all duration-300 ease-in-out z-30 ${
        isSidebarOpen ? "w-64" : "w-20"
      } fixed md:static inset-y-0 left-0 transform md:transform-none ${
        isSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
      }`}
    >
      <div className="p-5 space-y-8">
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 w-10 h-10 rounded-xl flex items-center justify-center font-black text-xl text-white shadow-lg shadow-blue-600/20 select-none">
            M
          </div>
          {isSidebarOpen && (
            <div>
              <h2 className="font-black text-base text-white tracking-tight leading-none">Marketo</h2>
              <p className="text-[10px] text-blue-400 font-bold mt-1">Панель адміна</p>
            </div>
          )}
        </div>

        <nav className="space-y-1.5">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveMenu(item.id)}
              className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl font-bold text-xs sm:text-sm transition-all duration-200 ${
                activeMenu === item.id
                  ? "bg-blue-600 text-white shadow-md shadow-blue-600/10 scale-102"
                  : "text-slate-400 hover:bg-slate-900 hover:text-slate-200"
              } ${!isSidebarOpen && "justify-center"}`}
            >
              <span className="text-lg leading-none">{item.icon}</span>
              {isSidebarOpen && <span className="animate-in fade-in duration-300">{item.label}</span>}
            </button>
          ))}
        </nav>
      </div>

      <div className="p-4 border-t border-slate-800 space-y-1">
        <Link
          href="/"
          className={`flex items-center gap-3 text-xs font-bold text-slate-400 hover:text-blue-400 p-3 rounded-xl hover:bg-slate-900 transition ${
            !isSidebarOpen && "justify-center"
          }`}
        >
          <span>🏠</span> {isSidebarOpen && <span>На головну</span>}
        </Link>
        <button
          onClick={() => setIsLogoutModalOpen(true)}
          className={`w-full flex items-center gap-3 text-xs font-bold text-red-400 hover:text-red-300 p-3 rounded-xl hover:bg-red-500/10 transition text-left ${
            !isSidebarOpen && "justify-center"
          }`}
        >
          <span>🚪</span> {isSidebarOpen && <span>Вийти</span>}
        </button>
      </div>
    </aside>
  );
}
