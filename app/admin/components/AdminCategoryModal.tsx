"use client";

import { useState } from "react";
import { createCategoryAction } from "@/app/actions/category";
import { toast } from "react-hot-toast";

interface AdminCategoryModalProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

export default function AdminCategoryModal({ isOpen, setIsOpen }: AdminCategoryModalProps) {
  const [loading, setLoading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl max-w-md w-full space-y-5 shadow-2xl animate-in zoom-in-95 duration-200">
        
        <div className="flex justify-between items-center border-b border-slate-800 pb-3">
          <h3 className="text-base font-black text-white uppercase tracking-wider flex items-center gap-2">
            📂 Створити категорію
          </h3>
          <button 
            type="button"
            onClick={() => { if (!loading) { setIsOpen(false); setPreviewUrl(null); } }} 
            disabled={loading}
            className="text-slate-500 hover:text-slate-300 text-lg font-bold transition disabled:opacity-40"
          >
            ✕
          </button>
        </div>

        <form
          onSubmit={async (e) => {
            e.preventDefault();
            
            // 🛡️ АНТИ-ДУБЛЬ ЗАХИСТ: якщо запит вже виконується, миттєво блокуємо наступні
            if (loading) return; 
            setLoading(true);

            const formData = new FormData(e.currentTarget);
            const categoryToast = toast.loading("Створення категорії та завантаження іконки у Vercel Blob...");

            try {
              const result = await createCategoryAction(formData);

              if (result.success) {
                toast.success(result.message || "Категорію створено!", { id: categoryToast });
                setIsOpen(false);
                setPreviewUrl(null);
                window.location.reload(); 
              } else {
                setLoading(false); // Знімаємо блок тільки у разі помилки валідації
                toast.error(result.error || "Помилка створення", { id: categoryToast });
              }
            } catch (error) {
              setLoading(false); // Знімаємо блок у разі мережевого збою
              toast.error("Помилка з'єднання з сервером.", { id: categoryToast });
            }
          }}
          encType="multipart/form-data"
          className="space-y-4 text-xs font-bold text-slate-400"
        >
          {/* ЗОНА ОБКЛАДИНКИ / ІКОНКИ */}
          <div className="space-y-1.5">
            <label className="block uppercase tracking-wider text-slate-400">Обкладинка або іконка</label>
            <div className="flex items-center gap-4 p-4 bg-slate-950 border border-slate-800 rounded-2xl">
              <div className="w-14 h-14 rounded-xl bg-slate-900 border border-slate-800 text-white font-black flex items-center justify-center text-xl overflow-hidden flex-shrink-0 select-none">
                {previewUrl ? (
                  <img src={previewUrl} alt="Прев'ю" className="w-full h-full object-cover" />
                ) : (
                  <span>📁</span>
                )}
              </div>
              <div className="flex-1 w-full">
                <input 
                  name="imageFile"
                  type="file" 
                  accept="image/*"
                  disabled={loading} // Блокуємо інпут під час завантаження
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      if (file.size > 2 * 1024 * 1024) {
                        toast.error("Файл завеликий! Максимум 2 МБ.");
                        e.target.value = "";
                        setPreviewUrl(null);
                        return;
                      }
                      setPreviewUrl(URL.createObjectURL(file));
                    }
                  }}
                  className="w-full text-[11px] text-slate-500 file:mr-4 file:py-1.5 file:px-3 file:rounded-xl file:border-0 file:text-[11px] file:font-black file:bg-blue-600/10 file:text-blue-400 hover:file:bg-blue-600/20 transition cursor-pointer disabled:opacity-40"
                />
              </div>
            </div>
          </div>

          {/* НАЗВА КАТЕГОРІЇ */}
          <div className="space-y-1.5">
            <label className="block uppercase tracking-wider text-slate-400">Публічна назва</label>
            <input 
              name="name"
              type="text" 
              required 
              disabled={loading} // Блокуємо текстове поле під час завантаження
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white font-medium focus:outline-none focus:border-blue-500 transition disabled:opacity-50" 
              placeholder="Наприклад, Одяг та взуття" 
            />
          </div>

          {/* КНОПКА ЗАТВЕРДЖЕННЯ */}
          <button 
            type="submit" 
            disabled={loading} // 🛡️ Жорстке відключення кнопки від повторних кліків
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl shadow-md shadow-blue-600/10 transition active:scale-98 disabled:bg-slate-800 disabled:text-slate-600 disabled:shadow-none mt-2"
          >
            {loading ? "Завантаження медіа у Blob..." : "Затвердити та опублікувати"}
          </button>
        </form>
      </div>
    </div>
  );
}
