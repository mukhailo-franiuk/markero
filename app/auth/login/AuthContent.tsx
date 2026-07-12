"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { loginAction } from "@/app/actions/auth";
import Logo from "@/app/components/Logo";
// Імпортуємо утиліту тоастів
import { toast } from "react-hot-toast";

export default function AuthContent() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleAuthSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);

    // Створюємо анімований тоаст завантаження під час запиту до бази Neon
    const loginToast = toast.loading("Перевірка пароля та сесії...");

    try {
      const result = await loginAction(formData);
      setLoading(false);

      if (result.success) {
        toast.success("Раді бачити вас знову!", { id: loginToast });

        // Розумний редирект на основі ролі користувача з бази даних
        if (result.role === "ADMIN") {
          router.push("/admin");
        } else if (result.role === "SELLER") {
          router.push("/seller"); // ВИПРАВЛЕНО: Тепер продавця направляє строго в його кабінет
        } else {
          router.push("/cabinet"); // Звичайного покупця відправляємо в кабінет покупця
        }
        router.refresh();
      }

    } catch (error) {
      setLoading(false);
      toast.error("Сталася помилка підключення до сервера.", { id: loginToast });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center py-12 px-4 sm:px-6 lg:px-8 text-slate-800 antialiased">
      <div className="max-w-md w-full bg-white border border-gray-100 p-6 sm:p-8 rounded-3xl shadow-sm space-y-6 animate-in fade-in zoom-in-95 duration-200">

        {/* Логотип та заголовок сторінки */}
        <div className="flex flex-col items-center justify-center gap-4 text-center">
          <Logo />
          <div className="space-y-1">
            <h2 className="text-xl font-black text-slate-900 tracking-tight">
              Вхід до кабінету
            </h2>
            <p className="text-xs text-gray-400 font-bold">
              Введіть свої дані для безпечного входу в систему
            </p>
          </div>
        </div>

        {/* Форма авторизації */}
        <form onSubmit={handleAuthSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-black text-gray-400 mb-1.5 uppercase tracking-wider">Електронна пошта</label>
            <input
              name="email"
              type="email"
              required
              disabled={loading}
              className="w-full bg-gray-50/50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-blue-500 font-medium transition disabled:opacity-60"
              placeholder="admin@marketo.ua"
            />
          </div>

          <div>
            <label className="block text-xs font-black text-gray-400 mb-1.5 uppercase tracking-wider">Пароль</label>
            <input
              name="password"
              type="password"
              required
              disabled={loading}
              className="w-full bg-gray-50/50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-blue-500 font-medium transition disabled:opacity-60"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl shadow-md transition flex items-center justify-center gap-2 mt-2 disabled:bg-gray-300 disabled:shadow-none"
          >
            {loading ? "Перевірка..." : "Увійти"}
          </button>
        </form>

        {/* Навігаційне посилання на окрему сторінку реєстрації */}
        <div className="text-center pt-2 text-xs font-bold text-gray-400 border-t border-gray-150/60">
          <p>
            Немає акаунту на платформі?{" "}
            <Link
              href="/auth/register"
              className="text-blue-600 hover:underline transition-colors duration-200"
            >
              Створити зараз
            </Link>
          </p>
        </div>

      </div>
    </div>
  );
}
