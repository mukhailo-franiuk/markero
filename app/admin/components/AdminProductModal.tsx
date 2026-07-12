"use client";

import { useState } from "react";
import { createProductAction } from "@/app/actions/product";
import { toast } from "react-hot-toast";

interface AdminProductModalProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  categories: Array<{ id: string; name: string }>;
}

export default function AdminProductModal({ isOpen, setIsOpen, categories }: AdminProductModalProps) {
  const [loading, setLoading] = useState(false);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl max-w-md w-full space-y-4 shadow-2xl max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-200">
        
        <div className="flex justify-between items-center border-b border-slate-800 pb-2">
          <h3 className="text-base font-black text-white uppercase tracking-wider flex items-center gap-2">
            📦 Розмістити продукт
          </h3>
          <button 
            type="button"
            onClick={() => { if (!loading) { setIsOpen(false); setImagePreviews([]); } }}
            className="text-slate-500 hover:text-slate-300 text-lg font-bold"
          >
            ✕
          </button>
        </div>

        <form
          onSubmit={async (e) => {
            e.preventDefault();
            if (loading) return;
            setLoading(true);

            const uploadToast = toast.loading("Завантаження галереї у Vercel Blob та публікація продукту...");

            try {
              const result = await createProductAction(new FormData(e.currentTarget));
              if (result.success) {
                toast.success(result.message || "Продукт успішно створено!", { id: uploadToast });
                setIsOpen(false);
                setImagePreviews([]);
                window.location.reload();
              } else {
                setLoading(false);
                toast.error(result.error || "Помилка публікації", { id: uploadToast });
              }
            } catch {
              setLoading(false);
              toast.error("Помилка з'єднання з сервером.", { id: uploadToast });
            }
          }}
          encType="multipart/form-data"
          className="space-y-4 text-xs font-bold text-slate-400"
        >
          {/* ФОТО ГАЛЕРЕЯ */}
          <div className="space-y-1.5">
            <label className="block uppercase tracking-wider">Галерея зображень продукту</label>
            <input 
              name="images" 
              type="file" 
              accept="image/*" 
              multiple 
              required
              disabled={loading}
              onChange={(e) => {
                const files = e.target.files;
                if (files) {
                  const previews: string[] = [];
                  for (let i = 0; i < files.length; i++) {
                    if (files[i].size > 3 * 1024 * 1024) {
                      toast.error(`Файл ${files[i].name} завеликий! Макс 3 МБ.`);
                      e.target.value = "";
                      setImagePreviews([]);
                      return;
                    }
                    previews.push(URL.createObjectURL(files[i]));
                  }
                  setImagePreviews(previews);
                }
              }}
              className="w-full text-xs text-slate-500 file:mr-4 file:py-1.5 file:px-3 file:rounded-xl file:border-0 file:bg-blue-600/10 file:text-blue-400 hover:file:bg-blue-600/20 transition cursor-pointer"
            />
            
            {imagePreviews.length > 0 && (
              <div className="flex gap-2 flex-wrap pt-2 p-3 bg-slate-950 border border-slate-800 rounded-2xl">
                {imagePreviews.map((url, idx) => (
                  <div key={idx} className="w-14 h-14 rounded-xl border border-slate-800 bg-slate-900 relative overflow-hidden flex-shrink-0">
                    <img src={url} alt="" className="w-full h-full object-cover" />
                    {idx === 0 && <span className="absolute bottom-0 inset-x-0 bg-blue-600 text-white text-[7px] font-black text-center py-0.5 uppercase">Головна</span>}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* ТЕКСТОВІ ПОЛЯ */}
          <div>
            <label className="block mb-1 uppercase">Назва продукту</label>
            <input name="title" type="text" required disabled={loading} className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl px-4 py-2.5 text-sm focus:outline-none" placeholder="Наприклад, Худі Marketo Fleece" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block mb-1 uppercase">Ціна (₴)</label>
              <input name="price" type="number" required disabled={loading} className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl px-4 py-2.5 text-sm focus:outline-none" placeholder="1850" />
            </div>
            <div>
              <label className="block mb-1 uppercase">Категорія</label>
              <select name="categoryId" disabled={loading} className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl px-4 py-2.5 text-sm focus:outline-none cursor-pointer">
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block mb-1 uppercase">Опис параметрів</label>
            <textarea name="description" rows={3} required disabled={loading} className="w-full bg-slate-950 border border-slate-800 text-white text-sm rounded-xl px-4 py-2.5 focus:outline-none resize-none leading-relaxed" placeholder="Характеристики продукту..." />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl shadow-md transition active:scale-98 disabled:bg-slate-800 disabled:text-slate-600"
          >
            {loading ? "Завантаження медіа..." : "Опублікувати на Marketo"}
          </button>
        </form>
      </div>
    </div>
  );
}
