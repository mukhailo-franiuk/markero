"use client";

import { useState } from "react";
import { logoutAction } from "@/app/actions/logout";
import { createProductAction } from "@/app/actions/product";
import { toast } from "react-hot-toast";

interface SellerModalsBlockProps {
  isLogoutModalOpen: boolean;
  setIsLogoutModalOpen: (open: boolean) => void;
  isAddProductModalOpen: boolean;
  setIsAddProductModalOpen: (open: boolean) => void;
  loading: boolean;
  setLoading: (loading: boolean) => void;
  categories: Array<{ id: string; name: string }>;
}

export default function SellerModalsBlock({
  isLogoutModalOpen,
  setIsLogoutModalOpen,
  isAddProductModalOpen,
  setIsAddProductModalOpen,
  loading,
  setLoading,
  categories,
}: SellerModalsBlockProps) {
  // Локальний стейт для керування живими прев'ю карток картинок
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);

  return (
    <>
      {/* 1. СУЧАСНЕ МОДАЛЬНЕ ВІКНО ДОДАННЯ ТОВАРУ (З МУЛЬТИ-ГАЛЕРЕЄЮ) */}
      {isAddProductModalOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
          <div className="bg-white border border-gray-100 p-6 rounded-3xl max-w-md w-full space-y-4 shadow-2xl max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center border-b pb-2 border-gray-100">
              <h3 className="text-base font-black text-slate-900 uppercase tracking-wider">➕ Розмістити товар</h3>
              <button 
                onClick={() => {
                  if (!loading) {
                    setIsAddProductModalOpen(false);
                    setImagePreviews([]); // Очищаємо прев'ю при закритті
                  }
                }} 
                disabled={loading}
                className="text-gray-400 hover:text-slate-600 text-lg font-bold disabled:opacity-50"
              >
                ✕
              </button>
            </div>
            
            <form 
              onSubmit={async (e) => {
                e.preventDefault();
                setLoading(true);

                const formData = new FormData(e.currentTarget);
                const uploadToast = toast.loading("Завантаження галереї фото у Vercel Blob та створення товару...");

                try {
                  const result = await createProductAction(formData);
                  setLoading(false);

                  if (result.success) {
                    toast.success(result.message || "Товар успішно додано!", { id: uploadToast });
                    setIsAddProductModalOpen(false);
                    setImagePreviews([]);
                    window.location.reload(); // Перезавантажуємо сторінку для відображення товару з бази Neon
                  } else {
                    toast.error(result.error || "Помилка публікації", { id: uploadToast });
                  }
                } catch (error) {
                  setLoading(false);
                  toast.error("Помилка з'єднання з сервером.", { id: uploadToast });
                }
              }} 
              encType="multipart/form-data"
              className="space-y-3.5 text-xs font-bold text-gray-400"
            >
              {/* ІНПУТ ДЛЯ ЗАВАНТАЖЕННЯ БАГАТЬОХ ФОТО ОДНОЧАСНО */}
              <div className="space-y-1.5">
                <label className="block uppercase tracking-wider text-slate-700">Фотографії товару (Галерея)</label>
                <input 
                  name="images"
                  type="file" 
                  accept="image/*"
                  multiple // Дозволяє вибирати масив фотографій
                  required
                  disabled={loading}
                  onChange={(e) => {
                    const files = e.target.files;
                    if (files) {
                      const previews: string[] = [];
                      for (let i = 0; i < files.length; i++) {
                        if (files[i].size > 3 * 1024 * 1024) {
                          toast.error(`Файл ${files[i].name} завеликий! Максимум 3 МБ.`);
                          e.target.value = "";
                          setImagePreviews([]);
                          return;
                        }
                        previews.push(URL.createObjectURL(files[i]));
                      }
                      setImagePreviews(previews);
                    }
                  }}
                  className="w-full text-xs text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-black file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 transition cursor-pointer disabled:opacity-50"
                />
                <p className="text-[10px] text-gray-400 font-semibold leading-tight">Перше обране фото автоматично стане головним для картки в каталозі.</p>
                
                {/* СТРИП ЖИВОГО ПРЕВ'Ю ГАЛЕРЕЇ КАРТИНОК */}
                {imagePreviews.length > 0 && (
                  <div className="flex gap-2 flex-wrap pt-2 p-3 bg-gray-50 rounded-2xl border border-gray-100">
                    {imagePreviews.map((url, idx) => (
                      <div key={idx} className="w-16 h-16 rounded-xl border-2 bg-white relative overflow-hidden flex-shrink-0 shadow-xs border-white">
                        <img src={url} alt="Прев'ю" className="w-full h-full object-cover" />
                        {idx === 0 && (
                          <span className="absolute bottom-0 inset-x-0 bg-blue-600 text-white text-[7px] font-black text-center uppercase tracking-tight py-0.5 select-none">
                            Головна
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Текстові поля введення */}
              <div>
                <label className="block mb-1 uppercase tracking-wider text-slate-700">Назва товару</label>
                <input name="title" type="text" required disabled={loading} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 font-medium focus:outline-none focus:border-blue-500 disabled:opacity-60" placeholder="Наприклад, Кросівки шкіряні New Balance" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block mb-1 uppercase tracking-wider text-slate-700">Ціна (₴)</label>
                  <input name="price" type="number" required disabled={loading} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 font-medium focus:outline-none focus:border-blue-500 disabled:opacity-60" placeholder="3200" />
                </div>
                <div>
                  <label className="block mb-1 uppercase tracking-wider text-slate-700">Категорія</label>
                  <select name="categoryId" disabled={loading} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 font-medium focus:outline-none focus:border-blue-500 disabled:opacity-60 bg-none cursor-pointer">
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block mb-1 uppercase tracking-wider text-slate-700">Опис товару</label>
                <textarea name="description" rows={3} required disabled={loading} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 font-medium resize-none focus:outline-none focus:border-blue-500 disabled:opacity-60 leading-relaxed" placeholder="Детальні характеристики продукту, розміри, колір..." />
              </div>

              <button 
                type="submit" 
                disabled={loading} 
                className="w-full bg-blue-600 text-white font-bold py-3.5 rounded-xl shadow-md shadow-blue-600/10 transition hover:bg-blue-700 active:scale-98 mt-2 disabled:bg-gray-300 disabled:shadow-none"
              >
                {loading ? "Публікація товару..." : "Опублікувати на Marketo"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* 2. СУЧАСНЕ МОДАЛЬНЕ ВІКНО ВИХОДУ */}
      {isLogoutModalOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
          <div className="bg-white border border-gray-100 p-6 rounded-3xl max-w-sm w-full space-y-5 shadow-2xl text-center animate-in zoom-in-95 duration-200">
            <div className="text-3xl select-none">🚪</div>
            <div className="space-y-1.5">
              <h3 className="text-lg font-black text-slate-900 tracking-tight">Вихід з кабінету</h3>
              <p className="text-xs text-gray-400 font-semibold leading-relaxed">Ви дійсно хочете завершити сесію вашої крамниці?</p>
            </div>
            <div className="grid grid-cols-2 gap-3 pt-1">
              <button onClick={() => setIsLogoutModalOpen(false)} className="bg-gray-100 text-gray-600 font-bold text-xs py-3 rounded-xl transition active:scale-95">Скасувати</button>
              <button onClick={async () => { setIsLogoutModalOpen(false); toast.loading("Очищення сесії..."); await logoutAction(); }} className="bg-red-500 text-white font-bold text-xs py-3 rounded-xl shadow-md transition active:scale-95 shadow-red-500/10">Вийти</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
