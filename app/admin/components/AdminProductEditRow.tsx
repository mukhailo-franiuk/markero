"use client";

import { useState } from "react";
import { updateProductFromAdminAction } from "@/app/actions/product";
import { toast } from "react-hot-toast";

export default function AdminProductEditRow({ p, categories, onCancel }: any) {
  const [loading, setLoading] = useState(false);

  return (
    // 🔥 ВИПРАВЛЕНО: Жодних <tr> чи <td> тут більше немає, повертається чиста форма
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        setLoading(true);
        const t = toast.loading("Оновлення параметрів та акційного статусу...");

        try {
          const res = await updateProductFromAdminAction(p.id, new FormData(e.currentTarget));
          setLoading(false);
          if (res.success) {
            toast.success(res.message || "Оновлено!", { id: t });
            window.location.reload();
          } else {
            toast.error(res.error || "Помилка", { id: t });
          }
        } catch {
          setLoading(false);
          toast.error("Помилка з'єднання.", { id: t });
        }
      }}
      className="space-y-4 text-left"
    >
      {/* СІТКА ІНПУТІВ */}
      <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 text-xs font-bold text-slate-400">
        <div className="sm:col-span-2">
          <label className="block mb-1 uppercase tracking-wide">Назва товару</label>
          <input name="title" type="text" required defaultValue={p.title} disabled={loading} className="w-full bg-slate-950 border border-slate-700 text-white rounded-xl px-3 py-2 focus:outline-none font-semibold" />
        </div>
        
        <div>
          <label className="block mb-1 uppercase tracking-wide text-emerald-400">Ціна зі знижкою (₴)</label>
          <input name="price" type="number" required defaultValue={p.price} disabled={loading} className="w-full bg-slate-950 border border-emerald-800 text-white rounded-xl px-3 py-2 focus:outline-none font-black text-emerald-400" />
        </div>

        <div>
          <label className="block mb-1 uppercase tracking-wide text-amber-500">Стара ціна / Акція (₴)</label>
          <input name="oldPrice" type="number" defaultValue={p.oldPrice || ""} disabled={loading} className="w-full bg-slate-950 border border-amber-800 text-white rounded-xl px-3 py-2 focus:outline-none font-semibold text-amber-500" placeholder="Без акції" />
        </div>

        <div>
          <label className="block mb-1 uppercase tracking-wide">Категорія</label>
          <select name="categoryId" defaultValue={p.categoryId} disabled={loading} className="w-full bg-slate-950 border border-slate-700 text-white rounded-xl px-3 py-2 focus:outline-none cursor-pointer">
            {categories.map((c: any) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold text-slate-400 mb-1 uppercase tracking-wide">Опис товару</label>
        <textarea name="description" rows={2} required defaultValue={p.description} disabled={loading} className="w-full bg-slate-950 border border-slate-700 text-white text-xs rounded-xl px-3 py-2 focus:outline-none resize-none leading-relaxed" />
      </div>

      <div className="flex justify-end gap-2">
        <button type="button" onClick={onCancel} disabled={loading} className="bg-slate-800 text-slate-400 font-bold text-[11px] px-4 py-2 rounded-xl transition">Скасувати</button>
        <button type="submit" disabled={loading} className="bg-blue-600 hover:bg-blue-700 text-white font-black text-[11px] px-5 py-2 rounded-xl transition shadow-md shadow-blue-600/10">Зберегти зміни</button>
      </div>
    </form>
  );
}

