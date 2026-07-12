"use client";

import { updateSellerProfileAction } from "@/app/actions/update-seller-profile";
import { toast } from "react-hot-toast";

interface SellerProfileFormProps {
  loading: boolean;
  setLoading: (loading: boolean) => void;
  shop: any;
  previewAvatar: string | null;
  setPreviewAvatar: (url: string | null) => void;
  sellerName: string;
  setSellerName: (name: string) => void;
  sellerEmail: string;
  setSellerEmail: (email: string) => void;
  sellerPhone: string;
  setSellerPhone: (phone: string) => void;
}

export default function SellerProfileForm({
  loading,
  setLoading,
  shop,
  previewAvatar,
  setPreviewAvatar,
  sellerName,
  setSellerName,
  sellerEmail,
  setSellerEmail,
  sellerPhone,
  setSellerPhone,
}: SellerProfileFormProps) {
  return (
    <div className="bg-white border border-gray-100 p-6 sm:p-8 rounded-3xl shadow-sm">
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          setLoading(true);
          const profileToast = toast.loading("Завантаження аватара у Vercel Blob та оновлення профілю...");

          try {
            const result = await updateSellerProfileAction(new FormData(e.currentTarget));
            setLoading(false);

            if (result.success) {
              toast.success(result.message || "Особисті дані оновлено!", { id: profileToast });
              window.location.reload();
            } else {
              toast.error(result.error || "Помилка оновлення", { id: profileToast });
            }
          } catch (error) {
            setLoading(false);
            toast.error("Помилка сервера.", { id: profileToast });
          }
        }}
        encType="multipart/form-data"
        className="space-y-6"
      >
        <h3 className="text-lg font-extrabold text-slate-900 tracking-tight">Мій профіль продавця</h3>

        <div className="flex flex-col sm:flex-row items-center gap-5 p-5 bg-gray-50 rounded-2xl border border-gray-100">
          <div className="w-16 h-16 rounded-full bg-blue-600 text-white font-black flex items-center justify-center text-xl shadow-md overflow-hidden flex-shrink-0 border-2 border-white select-none">
            {previewAvatar ? (
              <img src={previewAvatar} alt="Аватар продавця" className="w-full h-full object-cover" />
            ) : (
              shop.profile.name.substring(0, 2).toUpperCase()
            )}
          </div>

          <div className="flex-1 w-full space-y-1">
            <label className="block text-xs font-black text-gray-400 uppercase tracking-wider">Завантажити фото профілю</label>
            <input
              name="avatarFile"
              type="file"
              accept="image/*"
              disabled={loading}
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  if (file.size > 2 * 1024 * 1024) {
                    toast.error("Файл занадто великий! Максимум 2 МБ.");
                    e.target.value = "";
                    return;
                  }
                  setPreviewAvatar(URL.createObjectURL(file));
                }
              }}
              className="w-full text-xs text-gray-500 file:mr-4 file:py-1.5 file:px-3 file:rounded-xl file:border-0 file:text-xs file:font-black file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 transition cursor-pointer"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 font-semibold text-sm">
          <div>
            <label className="block text-xs font-bold text-gray-400 mb-1.5 uppercase tracking-wider">Моє Ім'я</label>
            <input name="name" type="text" required disabled={loading} value={sellerName} onChange={(e) => setSellerName(e.target.value)} className="w-full bg-gray-50/50 border border-gray-200 rounded-xl px-4 py-2.5 text-slate-800 font-medium focus:outline-none focus:border-blue-500 transition" />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-400 mb-1.5 uppercase tracking-wider">Електронна пошта</label>
            <input name="email" type="email" required disabled={loading} value={sellerEmail} onChange={(e) => setSellerEmail(e.target.value)} className="w-full bg-gray-50/50 border border-gray-200 rounded-xl px-4 py-2.5 text-slate-800 font-medium focus:outline-none focus:border-blue-500 transition font-mono" />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-gray-400 mb-1.5 uppercase tracking-wider">Контактний телефон</label>
            <input name="phone" type="text" disabled={loading} value={sellerPhone === "Не вказано" ? "" : sellerPhone} onChange={(e) => setSellerPhone(e.target.value)} className="w-full bg-gray-50/50 border border-gray-200 rounded-xl px-4 py-2.5 text-slate-800 font-medium focus:outline-none focus:border-blue-500 transition" />
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-gray-100">
          <label className="block text-xs font-black text-slate-900 uppercase tracking-wider mb-3">Зміна пароля акаунту (Тільки для оновлення)</label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-semibold text-xs text-gray-400">
            <div><label className="block mb-1.5 uppercase">Поточний пароль</label><input name="currentPassword" type="password" disabled={loading} className="w-full bg-gray-50/50 border border-gray-200 rounded-xl px-3 py-2.5 text-slate-800 font-medium focus:outline-none" placeholder="••••••••" /></div>
            <div><label className="block mb-1.5 uppercase">Новий пароль</label><input name="newPassword" type="password" disabled={loading} className="w-full bg-gray-50/50 border border-gray-200 rounded-xl px-3 py-2.5 text-slate-800 font-medium focus:outline-none" placeholder="Мін. 6 знаків" /></div>
            <div><label className="block mb-1.5 uppercase">Підтвердження</label><input name="confirmPassword" type="password" disabled={loading} className="w-full bg-gray-50/50 border border-gray-200 rounded-xl px-3 py-2.5 text-slate-800 font-medium focus:outline-none" placeholder="Повторіть новий" /></div>
          </div>
        </div>

        <div className="pt-4 border-t border-gray-100 flex justify-end">
          <button type="submit" disabled={loading || (sellerName === shop.profile.name && sellerEmail === shop.profile.email && sellerPhone === shop.profile.phone && previewAvatar === shop.profile.avatar)} className="bg-blue-600 text-white font-bold text-xs sm:text-sm px-6 py-2.5 rounded-xl transition active:scale-95 disabled:bg-gray-100 disabled:text-gray-400 shadow-md">
            {loading ? "Збереження..." : "Зберегти мій профіль"}
          </button>
        </div>
      </form>
    </div>
  );
}
