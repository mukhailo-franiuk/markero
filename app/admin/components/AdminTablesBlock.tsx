"use client";

import { useState } from "react";
import AdminCategoriesTab from "./AdminCategoriesTab";
import AdminProductEditRow from "./AdminProductEditRow";
import { deleteProductFromAdminAction } from "@/app/actions/product";
// 🔥 ІМПОРТУЄМО НАШІ СЕРВЕРНІ ДІЇ ДЛЯ КОРИСТУВАЧІВ
import { toggleBanUserAction, deleteUserAction } from "@/app/actions/manage-users";
import { toast } from "react-hot-toast";

interface AdminTablesBlockProps {
  activeMenu: string;
  shops: any[];
  toggleVerifyShop: (id: string) => void;
  products: any[];
  users: any[]; // Посилається на наш новий локальний стейт
  setUsers: (users: any[]) => void; // 🔥 Додано в інтерфейс типів
  recentOrders: any[];
  setIsAdminCategoryModalOpen: (open: boolean) => void;
  categories: Array<{ id: string; name: string; imageUrl: string | null }>;
}

export default function AdminTablesBlock({
  activeMenu,
  shops,
  toggleVerifyShop,
  products,
  users,
  setUsers,
  recentOrders,
  setIsAdminCategoryModalOpen,
  categories,
}: AdminTablesBlockProps) {

  const [productToDelete, setProductToDelete] = useState<{ id: string; title: string } | null>(null);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // 🔥 СТEЙТИ ДЛЯ МОДEРАЦІЇ КОРИСТУВАЧІВ
  const [userToDelete, setUserToDelete] = useState<{ id: string; name: string; email: string } | null>(null);
  const [actionLoadingId, setActionLoadingId] = useState<string | null>(null);

  // 1. АСИНХРОННА ФУНКЦІЯ БАНУ / РОЗБАНУ КОРИСТУВАЧА
  const handleToggleBan = async (id: string) => {
    setActionLoadingId(id);
    const bToast = toast.loading("Синхронізація статусу блокування в Neon...");

    try {
      const res = await toggleBanUserAction(id);
      setActionLoadingId(null);

      if (res.success) {
        // Миттєво міняємо прапорець isBanned у нашому локальному стейті
        setUsers(users.map((u) => u.id === id ? { ...u, isBanned: res.isBanned } : u));

        if (res.isBanned) {
          toast.error(res.message || "Користувача забанено!", { id: bToast });
        } else {
          toast.success(res.message || "Користувача розблоковано!", { id: bToast });
        }
      } else {
        toast.error(res.error || "Помилка блокування", { id: bToast });
      }
    } catch {
      setActionLoadingId(null);
      toast.error("Помилка з'єднання з базою.", { id: bToast });
    }
  };

  // 2. АСИНХРОННА ФУНКЦІЯ ПІДТРИМКИ КАСТОМНОЇ МОДАЛКИ ВИДАЛЕННЯ
  const handleConfirmDeleteUser = async () => {
    if (!userToDelete) return;
    setIsDeleting(true);
    const dToast = toast.loading("Видалення акаунту та підчищення зв'язків з Postgres...");

    try {
      const res = await deleteUserAction(userToDelete.id);
      setIsDeleting(false);

      if (res.success) {
        toast.success(res.message || "Користувача успішно видалено!", { id: dToast });
        // Вирізаємо видаленого користувача зі стейту
        setUsers(users.filter((u) => u.id !== userToDelete.id));
        setUserToDelete(null);
      } else {
        toast.error(res.error || "Не вдалося видалити", { id: dToast });
      }
    } catch {
      setIsDeleting(false);
      toast.error("Помилка з'єднання.", { id: dToast });
    }
  };

  const handleConfirmDeleteProduct = async () => {
    if (!productToDelete) return;
    setIsDeleting(true);
    const dToast = toast.loading("Очищення хмари Blob та видалення товару з Neon...");
    try {
      const res = await deleteProductFromAdminAction(productToDelete.id);
      setIsDeleting(false);
      if (res.success) {
        toast.success(res.message || "Товар успішно видалено!", { id: dToast });
        setProductToDelete(null);
        window.location.reload();
      } else {
        toast.error(res.error || "Не вдалося видалити товар.", { id: dToast });
      }
    } catch {
      setIsDeleting(false);
      toast.error("Сталася помилка з'єднання з сервером.", { id: dToast });
    }
  };

  return (
    <>
      {/* 📂 ВКЛАДКА КАТЕГОРІЙ */}
      {activeMenu === "categories" && (
        <AdminCategoriesTab categories={categories} setIsAdminCategoryModalOpen={setIsAdminCategoryModalOpen} />
      )}

      {/* 🏬 ВКЛАДКА 2: МОДЕРАЦІЯ КРАМНИЦЬ */}
      {activeMenu === "shops" && (
        <div className="bg-slate-950 border border-slate-800 p-6 rounded-3xl space-y-4 animate-in fade-in duration-150">
          <h3 className="font-extrabold text-base text-white uppercase tracking-wider">Заявки та модерація крамниць</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-bold">
              <thead>
                <tr className="text-slate-400 border-b border-slate-800 uppercase text-[10px]">
                  <th className="pb-3">Назва бренду</th>
                  <th className="pb-3">Власник</th>
                  <th className="pb-3">Оплачений тариф</th>
                  <th className="pb-3">Статус модерації</th>
                  <th className="pb-3 text-right">Дія</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-900 text-slate-300">
                {shops.map((shop) => (
                  <tr key={shop.id} className="hover:bg-slate-900/50 transition">
                    <td className="py-4 text-white font-extrabold">{shop.name}</td>
                    <td className="py-4">{shop.seller}</td>
                    <td className="py-4">
                      <span className={`px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-wider border ${shop.plan === "PRO" ? "bg-purple-500/10 text-purple-400 border-purple-500/20" :
                        shop.plan === "MINI" ? "bg-blue-500/10 text-blue-400 border-blue-500/20" :
                          "bg-slate-800 text-slate-400 border-slate-700"
                        }`}>
                        {shop.plan === "PRO" ? "🚀 PRO (Безліміт)" : shop.plan === "MINI" ? "📦 MINI (До 5)" : "🆓 FREE"}
                      </span>
                    </td>
                    <td className="py-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${shop.isVerified ? "bg-emerald-500/10 text-emerald-400" : "bg-red-500/10 text-red-400"}`}>
                        {shop.isVerified ? "Перевірено" : "Очікує"}
                      </span>
                    </td>
                    <td className="py-4 text-right">
                      <button
                        onClick={() => toggleVerifyShop(shop.id)}
                        className={`font-black text-[11px] px-3 py-1.5 rounded-lg border transition active:scale-95 ${shop.isVerified
                          ? "bg-slate-900 text-red-400 border-slate-800 hover:bg-red-600 hover:text-white hover:border-red-600"
                          : "bg-blue-600 text-white border-blue-600 hover:bg-blue-700"
                          }`}
                      >
                        {shop.isVerified ? "Заблокувати" : "Підтвердити і верифікувати"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 📦 ВКЛАДКА 3: ГЛОБАЛЬНИЙ КАТАЛОГ ТОВАРІВ */}
      {activeMenu === "products" && (
        <div className="bg-slate-950 border border-slate-800 p-6 rounded-3xl space-y-4 animate-in fade-in duration-150">
          <div className="flex flex-wrap justify-between items-center gap-4">
            <h3 className="font-extrabold text-base text-white uppercase tracking-wider">Глобальний каталог товарів платформи</h3>
            <button
              onClick={() => window.dispatchEvent(new CustomEvent("open-admin-product-modal"))}
              className="bg-blue-600 hover:bg-blue-700 text-white font-black text-xs px-4 py-2.5 rounded-xl shadow-md transition active:scale-95 flex items-center gap-1.5"
            >
              <span>➕</span> Створити продукт
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-bold">
              <thead>
                <tr className="text-slate-400 border-b border-slate-800 uppercase text-[10px]">
                  <th className="pb-3">Назва товару</th>
                  <th className="pb-3">Категорія</th>
                  <th className="pb-3">Крамниця</th>
                  <th className="pb-3">Ціна</th>
                  <th className="pb-3 text-right">Дії адміна</th>
                </tr>
              </thead>
                           <tbody className="divide-y divide-slate-900 text-slate-300">
                {products.map((p) => {
                  const isEditingProduct = editingProductId === p.id;

                  // 🔥 АБСОЛЮТНО ВАЛІДНО: Кожен елемент масиву повертає строго один <tr> на верхньому рівні!
                  return (
                    <tr 
                      key={p.id} 
                      className={`transition duration-150 ${
                        isEditingProduct ? "bg-slate-900/40" : "hover:bg-slate-900/50"
                      }`}
                    >
                      {isEditingProduct ? (
                        // 🔥 ВАРІАНТ А: Форма редагування. Передаємо керування їй всередині рядка
                        <td colSpan={5} className="p-5">
                          <AdminProductEditRow
                            p={p}
                            categories={categories}
                            onCancel={() => setEditingProductId(null)}
                          />
                        </td>
                      ) : (
                        // 🔥 ВАРІАНТ Б: Звичайне відображення товару (рівно 5 комірок <td>)
                        <>
                          <td className="py-4 text-white font-extrabold">{p.title}</td>
                          <td className="py-4 text-slate-400">{p.category}</td>
                          <td className="py-4">
                            {p.shop ? (
                              <span className="text-blue-400">{p.shop}</span>
                            ) : (
                              <span className="text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-wider select-none">
                                🛡️ Платформа Marketo
                              </span>
                            )}
                          </td>
                          <td className="py-4 font-black text-white">{p.price.toLocaleString("uk-UA")} ₴</td>
                          <td className="py-4 text-right space-x-2 whitespace-nowrap">
                            <button
                              onClick={() => setEditingProductId(p.id)}
                              className="bg-slate-900 hover:bg-slate-800 border border-slate-800 text-blue-400 font-black text-[11px] px-3 py-1.5 rounded-lg transition active:scale-95"
                            >
                              ✏️ Редагувати
                            </button>
                            <button
                              onClick={() => setProductToDelete({ id: p.id, title: p.title })}
                              className="bg-slate-900 hover:bg-red-950/40 border border-slate-800 text-red-400 font-black text-[11px] px-3 py-1.5 rounded-lg transition active:scale-95"
                            >
                              🗑️ Видалити
                            </button>
                          </td>
                        </>
                      )}
                    </tr>
                  );
                })}
              </tbody>



            </table>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 👥 ВКЛАДКА 4: РЕЄСТР КОРИСТУВАЧІВ ПЛАТФОРМИ */}
      {/* ======================================================== */}
      {activeMenu === "users" && (
        <div className="bg-slate-950 border border-slate-800 p-6 rounded-3xl space-y-4 animate-in fade-in duration-150">
          <h3 className="font-extrabold text-base text-white uppercase tracking-wider">Реєстр користувачів Neon</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-bold">
              <thead>
                <tr className="text-slate-400 border-b border-slate-800 uppercase text-[10px]">
                  <th className="pb-3">Ім'я</th>
                  <th className="pb-3">Електронна пошта</th>
                  <th className="pb-3">Статус акаунту</th>
                  <th className="pb-3">Роль</th>
                  <th className="pb-3 text-right">Дії адміна</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-900 text-slate-300">
                {users.map((u: any) => (
                  <tr key={u.id} className="hover:bg-slate-900/50 transition">
                    <td className="py-4 text-white font-extrabold">{u.name}</td>
                    <td className="py-4 font-mono text-slate-400">{u.email}</td>
                    <td className="py-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider ${u.isBanned ? "bg-red-500/10 text-red-400 border border-red-500/20" : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/10"
                        }`}>
                        {u.isBanned ? "⛔ ЗАБАНЕНИЙ" : "● Активний"}
                      </span>
                    </td>
                    <td className="py-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider ${u.role === "ADMIN" ? "bg-red-500/10 text-red-400" :
                        u.role === "SELLER" ? "bg-purple-500/10 text-purple-400" :
                          "bg-blue-500/10 text-blue-400"
                        }`}>{u.role}</span>
                    </td>
                    <td className="py-4 text-right space-x-2 whitespace-nowrap">
                      <button
                        disabled={actionLoadingId === u.id || u.role === "ADMIN"}
                        onClick={() => handleToggleBan(u.id)}
                        className={`font-black text-[11px] px-3 py-1.5 rounded-lg border transition active:scale-95 disabled:opacity-30 ${u.isBanned
                          ? "bg-slate-900 text-emerald-400 border-slate-800 hover:bg-emerald-600 hover:text-white"
                          : "bg-slate-900 text-amber-500 border-slate-800 hover:bg-amber-600 hover:text-white"
                          }`}
                      >
                        {u.isBanned ? "🔓 Розбанити" : "⛔ Забанити"}
                      </button>
                      <button
                        disabled={u.role === "ADMIN"}
                        onClick={() => setUserToDelete({ id: u.id, name: u.name, email: u.email })}
                        className="bg-slate-900 hover:bg-red-950/40 border border-slate-800 text-red-400 font-black text-[11px] px-3 py-1.5 rounded-lg transition active:scale-95 disabled:opacity-30"
                      >
                        🗑️ Видалити
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 🧾 ВКЛАДКА 5: ЖУРНАЛ ЧЕКІВ */}
      {/* ======================================================== */}
      {activeMenu === "orders" && (
        <div className="bg-slate-950 border border-slate-800 p-6 rounded-3xl space-y-4 animate-in fade-in duration-150">
          <h3 className="font-extrabold text-base text-white uppercase tracking-wider">Журнал усіх фінансових чеків</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-bold border-collapse">
              <thead>
                <tr className="text-slate-400 border-b border-slate-800 uppercase text-[10px]">
                  <th className="pb-3">Чек</th>
                  <th className="pb-3">Дата</th>
                  <th className="pb-3">Клієнт</th>
                  <th className="pb-3">Сума</th>
                  <th className="pb-3 text-right">Статус</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-900 text-slate-300">
                {recentOrders.map((o) => (
                  <tr key={o.id} className="hover:bg-slate-900/50 transition">
                    <td className="py-4 font-mono text-slate-400">#{o.number}</td>
                    <td className="py-4 text-slate-400">{o.date}</td>
                    <td className="py-4 text-white font-extrabold">{o.customer}</td>
                    <td className="py-4 font-black text-white">{o.amount.toLocaleString("uk-UA")} ₴</td>
                    <td className="py-4 text-right">
                      <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 text-[10px] font-black uppercase tracking-wider">
                        {o.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 🔥 КАСТОМНА МОДЕРНОВА МОДАЛКА ВИДЛАЕННЯ ТОВАРУ */}
      {/* ======================================================== */}
      {productToDelete && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl max-w-sm w-full space-y-5 shadow-2xl text-center animate-in zoom-in-95 duration-200">
            <div className="text-3xl select-none">⚠️</div>
            <div className="space-y-2">
              <h3 className="text-base font-black text-white uppercase tracking-wider">Видалення позиції</h3>
              <p className="text-xs text-slate-400 font-semibold leading-relaxed">
                Ви дійсно хочете назавжди видалити товар <span className="text-white font-extrabold">"{productToDelete.title}"</span>?
                Уся медіагалерея фотографій буде безповоротно стерта з хмари Vercel Blob.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 pt-2">
              <button type="button" disabled={isDeleting} onClick={() => setProductToDelete(null)} className="bg-slate-800 text-slate-300 font-bold text-xs py-3 rounded-xl border border-slate-700 transition active:scale-95 disabled:opacity-40">Скасувати</button>
              <button type="button" disabled={isDeleting} onClick={handleConfirmDeleteProduct} className="bg-red-600 text-white font-bold text-xs py-3 rounded-xl transition shadow-md shadow-red-600/10 active:scale-95 disabled:bg-slate-800">
                {isDeleting ? "Очищення..." : "Видалити"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 🔥 КАСТОМНА МОДЕРНОВА МОДАЛКА ВИДЛАЕННЯ КОРИСТУВАЧА */}
      {/* ======================================================== */}
      {userToDelete && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl max-w-sm w-full space-y-5 shadow-2xl text-center animate-in zoom-in-95 duration-200">
            <div className="text-3xl select-none">⚠️</div>
            <div className="space-y-2">
              <h3 className="text-base font-black text-white uppercase tracking-wider">
                Видалення Користувача
              </h3>
              <p className="text-xs text-slate-400 font-semibold leading-relaxed">
                Ви дійсно хочете назавжди видалити акаунт користувача <span className="text-white font-extrabold">"{userToDelete.name || userToDelete.email}"</span>?
                Усі його зв'язані заявки, магазини чи товари будуть безповоротно стерті з бази Neon Postgres.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                disabled={isDeleting}
                onClick={() => setUserToDelete(null)}
                className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs py-3 rounded-xl border border-slate-700 transition active:scale-95 disabled:opacity-40 cursor-pointer"
              >
                Скасувати
              </button>
              <button
                type="button"
                disabled={isDeleting}
                onClick={handleConfirmDeleteUser}
                className="bg-red-600 hover:bg-red-700 text-white font-bold text-xs py-3 rounded-xl transition shadow-md shadow-red-600/10 active:scale-95 disabled:bg-slate-800 cursor-pointer"
              >
                {isDeleting ? "Видалення..." : "Видалити акаунт"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}


