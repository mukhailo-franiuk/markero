"use client";

import { useEffect, useState } from "react";
import { logoutAction } from "@/app/actions/logout";
import { verifyShopAction } from "@/app/actions/verify-shop";
import { toast } from "react-hot-toast";

import AdminSidebar from "./AdminSidebar";
import AdminDashboardTab from "./AdminDashboardTab";
import AdminTablesBlock from "./AdminTablesBlock";
import AdminCategoryModal from "./AdminCategoryModal";
import AdminProductModal from "./AdminProductModal";

export default function AdminCabinetContent({ data, categories }: any) {
  const [activeMenu, setActiveMenu] = useState<string>("dashboard");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const [isAdminCategoryModalOpen, setIsAdminCategoryModalOpen] = useState(false);
  const [users, setUsers] = useState(data.users);

  const [shops, setShops] = useState(data.shops);
  const [isAdminProductModalOpen, setIsAdminProductModalOpen] = useState(false);

  // Слухаємо клік кнопки з таблиці товарів
  useEffect(() => {
    const openModal = () => setIsAdminProductModalOpen(true);
    window.addEventListener("open-admin-product-modal", openModal);
    return () => window.removeEventListener("open-admin-product-modal", openModal);
  }, []);

  const toggleVerifyShop = async (id: string) => {
    const actionToast = toast.loading("Оновлення статусу в базі Neon...");

    try {
      const result = await verifyShopAction(id);

      if (result.success) {
        setShops(shops.map((shop: any) => shop.id === id ? { ...shop, isVerified: result.isVerified } : shop));

        if (result.isVerified) {
          toast.success(result.message || "Крамницю верифіковано!", { id: actionToast });
        } else {
          toast.error(result.message || "Крамницю заблоковано!", { id: actionToast });
        }
      } else {
        toast.error(result.error || "Помилка модерації", { id: actionToast });
      }
    } catch (error) {
      toast.error("Помилка з'єднання з базою.", { id: actionToast });
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex font-sans antialiased overflow-hidden">

      {/* ЛІВИЙ СИДБАР */}
      <AdminSidebar
        activeMenu={activeMenu}
        setActiveMenu={setActiveMenu}
        isSidebarOpen={isSidebarOpen}
        setIsLogoutModalOpen={setIsLogoutModalOpen}
      />

      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto h-screen">

        {/* Хедер панелі */}
        <header className="bg-slate-950 border-b border-slate-800 px-6 py-4 flex items-center justify-between sticky top-0 z-20">
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 rounded-xl transition"
          >
            {isSidebarOpen ? "◀" : "▶"}
          </button>
          <span className="text-xs font-bold bg-slate-900 px-3 py-1.5 border border-slate-800 rounded-lg text-slate-400">
            Адміністратор платформи
          </span>
        </header>

        {/* ГОЛОВНИЙ РОБОЧИЙ ПРОСТІР ВКЛАДОК */}
        <main className="p-6 max-w-7xl w-full mx-auto animate-in fade-in duration-200">

          {/* Вкладка 1: АНАЛІТИКА */}
          {activeMenu === "dashboard" && (
            <AdminDashboardTab
              totalRevenue={data.totalRevenue}
              recentOrders={data.recentOrders}
              shopsCount={data.shopsCount}
              productsCount={data.productsCount}
              usersCount={data.usersCount}
              monthlyData={data.monthlyData}
            />
          )}

          
          <AdminTablesBlock
            activeMenu={activeMenu}
            shops={shops}
            toggleVerifyShop={toggleVerifyShop}
            products={data.products}
            users={users} // 🔥 Змінено з data.users на локальний стейт users
            setUsers={setUsers} // 🔥 ДОДАНО ФУНКЦІЮ ОНОВЛЕННЯ СТEЙТУ ЮЗЕРІВ
            recentOrders={data.recentOrders}
            setIsAdminCategoryModalOpen={setIsAdminCategoryModalOpen}
            categories={categories}
          />


        </main>
      </div>

      {/* МОДАЛЬНЕ ВІКНО ВИХОДУ АДМІНА */}
      {isLogoutModalOpen && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl max-w-sm w-full space-y-6 shadow-2xl text-center">
            <div className="text-3xl select-none">🚪</div>
            <div className="space-y-2">
              <h3 className="text-base font-black text-white uppercase tracking-wider">Вихід з акаунту</h3>
              <p className="text-xs text-slate-400 font-semibold leading-relaxed">Ви дійсно хочете офіційно закрити сесію адміністратора?</p>
            </div>
            <div className="grid grid-cols-2 gap-3 pt-2">
              <button onClick={() => setIsLogoutModalOpen(false)} className="bg-slate-800 text-slate-300 font-bold text-xs py-3 rounded-xl border border-slate-700 transition">Скасувати</button>
              <button onClick={async () => { setIsLogoutModalOpen(false); toast.loading("Очищення сесії..."); await logoutAction(); }} className="bg-red-600 text-white font-bold text-xs py-3 rounded-xl transition shadow-md shadow-red-600/10">Вийти</button>
            </div>
          </div>
        </div>
      )}

      {/* МОДАЛЬНЕ ВІКНО СТВОРЕННЯ КАТЕГОРІЇ */}
      <AdminCategoryModal isOpen={isAdminCategoryModalOpen} setIsOpen={setIsAdminCategoryModalOpen} />
      <AdminProductModal
        isOpen={isAdminProductModalOpen}
        setIsOpen={setIsAdminProductModalOpen}
        categories={categories}
      />
    </div>
  );
}



