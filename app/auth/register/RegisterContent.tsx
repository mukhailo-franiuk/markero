"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { registerAction } from "@/app/actions/register";
import Logo from "@/app/components/Logo";
// 1. Імпортуємо утиліту тоастів
import { toast } from "react-hot-toast";

export default function RegisterContent() {
  const router = useRouter();
  const [role, setRole] = useState<"CUSTOMER" | "SELLER">("CUSTOMER");
  const [loading, setLoading] = useState(false);

    const handleRegisterSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    
    // Створюємо анімований тоаст завантаження під час створення акаунту
    const registerToast = toast.loading("Створення вашого профілю в системі...");

    try {
      const result = await registerAction(formData, role);
      setLoading(false);

      if (result.success) {
        toast.success("Акаунт успішно створено!", { id: registerToast });

        // Розумний редирект після реєстрації
        if (role === "SELLER") {
          router.push("/seller"); // Нового продавця відправляємо на сторінку /seller
        } else {
          router.push("/cabinet"); // Нового покупця — в кабінет покупця
        }
        router.refresh();
      } else {
        // Оновлюємо тоаст повідомленням про помилку з бази даних Neon
        toast.error(result.error || "Помилка під час реєстрації.", { id: registerToast });
      }
    } catch (error) {
      setLoading(false);
      // Перехоплюємо непередбачувані помилки сервера або мережі
      toast.error("Сталася помилка з'єднання з сервером.", { id: registerToast });
    }
  };


    return (
      <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center py-12 px-4 sm:px-6 lg:px-8 text-slate-800 antialiased">
        <div className="max-w-md w-full bg-white border border-gray-100 p-6 sm:p-8 rounded-3xl shadow-sm space-y-6 animate-in fade-in zoom-in-95 duration-200">

          {/* Шапка форми з фірмовим логотипом */}
          <div className="flex flex-col items-center justify-center gap-4 text-center">
            <Logo />
            <div className="space-y-1">
              <h2 className="text-xl font-black text-slate-900 tracking-tight">
                Створення акаунту
              </h2>
              <p className="text-xs text-gray-400 font-bold">
                Приєднуйтесь до спільноти Marketo та підтримуйте українське
              </p>
            </div>
          </div>

          {/* Форма реєстрації */}
          <form onSubmit={handleRegisterSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-black text-gray-400 mb-1.5 uppercase tracking-wider">Ваше Ім'я</label>
              <input
                name="name"
                type="text"
                required
                disabled={loading}
                className="w-full bg-gray-50/50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-blue-500 font-medium transition disabled:opacity-60"
                placeholder="Олександр В."
              />
            </div>

            <div>
              <label className="block text-xs font-black text-gray-400 mb-1.5 uppercase tracking-wider">Електронна пошта</label>
              <input
                name="email"
                type="email"
                required
                disabled={loading}
                className="w-full bg-gray-50/50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-blue-500 font-medium transition disabled:opacity-60"
                placeholder="user@marketo.ua"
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

            {/* Інтерактивний вибір ролей платформи */}
            <div className="space-y-1.5">
              <label className="block text-xs font-black text-gray-400 uppercase tracking-wider">Хто ви на платформі?</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => !loading && setRole("CUSTOMER")}
                  className={`p-2.5 rounded-xl border text-xs font-bold transition flex items-center justify-center gap-2 ${role === "CUSTOMER"
                      ? "border-blue-600 bg-blue-50/50 text-blue-600 font-black shadow-xs"
                      : "border-gray-200 bg-white text-gray-500 hover:bg-gray-50"
                    }`}
                >
                  <span>🛍️</span> Покупець
                </button>
                <button
                  type="button"
                  onClick={() => !loading && setRole("SELLER")}
                  className={`p-2.5 rounded-xl border text-xs font-bold transition flex items-center justify-center gap-2 ${role === "SELLER"
                      ? "border-blue-600 bg-blue-50/50 text-blue-600 font-black shadow-xs"
                      : "border-gray-200 bg-white text-gray-500 hover:bg-gray-50"
                    }`}
                >
                  <span>🏬</span> Продавець
                </button>
              </div>
            </div>

            {/* Кнопка відправки форми */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl shadow-md shadow-blue-600/10 transition active:scale-98 disabled:bg-gray-300 disabled:shadow-none flex items-center justify-center gap-2 mt-2"
            >
              {loading ? "Створення акаунту..." : "Зареєструватися"}
            </button>
          </form>

          {/* Посилання на сторінку входу */}
          <div className="text-center pt-2 text-xs font-bold text-gray-400 border-t border-gray-150/60">
            <p>
              Вже маєте акаунт?{" "}
              <Link href="/auth/login" className="text-blue-600 hover:underline transition-colors">
                Увійти до кабінету
              </Link>
            </p>
          </div>

        </div>
      </div>
    );
  }
