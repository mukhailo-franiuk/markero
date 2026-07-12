"use client";

import { useState } from "react";
import { updateCategoryAction, deleteCategoryAction } from "@/app/actions/category";
import { toast } from "react-hot-toast";

interface AdminCategoriesTabProps {
  categories: Array<{ id: string; name: string; imageUrl: string | null }>;
  setIsAdminCategoryModalOpen: (open: boolean) => void;
}

export default function AdminCategoriesTab({ categories = [], setIsAdminCategoryModalOpen }: AdminCategoriesTabProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [loading, setLoading] = useState(false);

  // Стейт для кастомної модалки видалення категорії
  const [categoryToDelete, setCategoryToDelete] = useState<{ id: string; name: string } | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Функція підтвердження видалення категорії
  const handleConfirmDelete = async () => {
    if (!categoryToDelete) return;
    setIsDeleting(true);
    const t = toast.loading("Видалення категорії з бази Neon Postgres...");

    try {
      const res = await deleteCategoryAction(categoryToDelete.id);
      setIsDeleting(false);
      
      if (res.success) {
        toast.success(res.message || "Успішно видалено!", { id: t });
        setCategoryToDelete(null);
        window.location.reload();
      } else {
        toast.error(res.error || "Помилка видалення", { id: t });
      }
    } catch (error) {
      setIsDeleting(false);
      toast.error("Помилка з'єднання з сервером.", { id: t });
    }
  };

  return (
    <div className="bg-slate-950 border border-slate-800 p-6 rounded-3xl space-y-4 animate-in fade-in duration-150">
      <div className="flex flex-wrap justify-between items-center gap-4">
        <h3 className="font-extrabold text-base text-white uppercase tracking-wider">
          Керування категоріями товарів
        </h3>
        <button 
          onClick={() => setIsAdminCategoryModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-black text-xs px-4 py-2.5 rounded-xl shadow-md transition active:scale-95"
        >
          ➕ Створити категорію
        </button>
      </div>

      <div className="overflow-x-auto">
        {categories.length === 0 ? (
          <div className="text-center py-12 text-xs font-bold text-slate-500 border border-dashed border-slate-800 rounded-2xl">
            У базі даних Neon ще немає жодної категорії. Натисніть кнопку вище, щоб створити першу!
          </div>
        ) : (
          <table className="w-full text-left text-xs font-bold border-collapse">
            <thead>
              <tr className="text-slate-400 border-b border-slate-800 uppercase text-[10px]">
                <th className="pb-3 w-16">Іконка</th>
                <th className="pb-3">Назва категорії</th>
                <th className="pb-3 text-right">Дії адміна</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-900 text-slate-300">
              {categories.map((cat) => {
                const isEditing = editingId === cat.id;
                return (
                  <tr key={cat.id} className="hover:bg-slate-900/40 transition">
                    <td className="py-3">
                      <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center overflow-hidden flex-shrink-0">
                        {cat.imageUrl ? (
                          <img src={cat.imageUrl} alt="" className="w-full h-full object-cover" />
                        ) : (
                          <span className="text-sm">📁</span>
                        )}
                      </div>
                    </td>
                    
                    <td className="py-3">
                      {isEditing ? (
                        <input 
                          type="text" 
                          value={editName} 
                          onChange={(e) => setEditName(e.target.value)} 
                          disabled={loading}
                          className="bg-slate-900 border border-slate-700 text-white text-xs px-3 py-1.5 rounded-lg focus:outline-none focus:border-blue-500 w-full max-w-xs font-semibold disabled:opacity-50"
                        />
                      ) : (
                        <span className="text-white text-sm font-extrabold">{cat.name}</span>
                      )}
                    </td>

                    <td className="py-3 text-right space-x-2 whitespace-nowrap">
                      {isEditing ? (
                        <>
                          <button 
                            onClick={async () => {
                              if (!editName.trim()) {
                                toast.error("Назва не може бути порожньою!");
                                return;
                              }
                              setLoading(true);
                              const t = toast.loading("Збереження змін у Postgres...");
                              
                              const fd = new FormData();
                              fd.append("name", editName.trim());
                              
                              try {
                                const res = await updateCategoryAction(cat.id, fd);
                                setLoading(false);
                                if (res.success) {
                                  toast.success(res.message || "Оновлено!", { id: t });
                                  setEditingId(null);
                                  window.location.reload();
                                } else {
                                  toast.error(res.error || "Помилка", { id: t });
                                }
                              } catch (e) {
                                setLoading(false);
                                toast.error("Помилка з'єднання.", { id: t });
                              }
                            }}
                            disabled={loading}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-lg text-[11px] font-black transition disabled:opacity-40"
                          >
                            Зберегти
                          </button>
                          <button 
                            onClick={() => setEditingId(null)} 
                            disabled={loading}
                            className="bg-slate-800 text-slate-400 px-3 py-1.5 rounded-lg text-[11px] transition disabled:opacity-40"
                          >
                            Скасувати
                          </button>
                        </>
                      ) : (
                        <>
                          <button 
                            onClick={() => { setEditingId(cat.id); setEditName(cat.name); }} 
                            className="bg-slate-900 hover:bg-slate-800 border border-slate-800 text-blue-400 font-black text-[11px] px-3 py-1.5 rounded-lg transition"
                          >
                            ✏️ Редагувати
                          </button>
                          <button 
                            onClick={() => setCategoryToDelete({ id: cat.id, name: cat.name })} 
                            className="bg-slate-900 hover:bg-red-950/40 border border-slate-800 text-red-400 font-black text-[11px] px-3 py-1.5 rounded-lg transition"
                          >
                            🗑️ Видалити
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>

      {/* ======================================================== */}
      {/* 🔥 КАСTOМНА МОДЕРНОВА МОДАЛКА ВИДЛАЕННЯ КАТЕГОРІЇ */}
      {/* ======================================================== */}
      {categoryToDelete && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl max-w-sm w-full space-y-5 shadow-2xl text-center animate-in zoom-in-95 duration-200">
            <div className="text-3xl select-none">⚠️</div>
            <div className="space-y-2">
              <h3 className="text-base font-black text-white uppercase tracking-wider">Видалення категорії</h3>
              <p className="text-xs text-slate-400 font-semibold leading-relaxed">
                Ви дійсно хочете назавжди видалити категорію <span className="text-white font-extrabold">"{categoryToDelete.name}"</span>? 
                Її зображення-обкладинка буде стерто з Vercel Blob. Система заблокує видалення, якщо всередині є товари.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                disabled={isDeleting}
                onClick={() => setCategoryToDelete(null)}
                className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs py-3 rounded-xl border border-slate-700 transition active:scale-95 disabled:opacity-40"
              >
                Скасувати
              </button>
              <button
                type="button"
                disabled={isDeleting}
                onClick={handleConfirmDelete}
                className="bg-red-600 hover:bg-red-700 text-white font-bold text-xs py-3 rounded-xl transition shadow-md shadow-red-600/10 active:scale-95 disabled:bg-slate-800 disabled:text-slate-600"
              >
                {isDeleting ? "Видалення..." : "Видалити"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
