"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function logoutAction() {
  const cookieStore = await cookies();

  // Видаляємо сесійні куки, встановлюючи їхній життєвий цикл на 0
  cookieStore.set("session_user_role", "", { path: "/", maxAge: 0 });
  cookieStore.set("session_user_id", "", { path: "/", maxAge: 0 });

  // Миттєво перенаправляємо користувача на сторінку авторизації
  redirect("/auth/login");
}
