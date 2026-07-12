import { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import AdminCabinetContent from "./components/AdminCabinetContent";

export const metadata: Metadata = {
  title: "Панель адміністратора | Marketo",
  robots: "noindex, nofollow",
};

export default async function AdminPage() {
  const cookieStore = await cookies();
  const userRole = cookieStore.get("session_user_role")?.value;
  const userId = cookieStore.get("session_user_id")?.value;

  // Строгий захист ролі
  if (!userId || userRole !== "ADMIN") {
    redirect("/auth/login?callbackUrl=/admin");
  }

  // 1. ЗБІР ГЛОБАЛЬНИХ ЛІЧИЛЬНИКІВ МАРКЕТПЛЕЙСА В РЕАЛЬНОМУ ЧАСІ
  const [shopsCount, productsCount, usersCount, totalOrdersCount] = await prisma.$transaction([
    prisma.shop.count(),
    prisma.product.count(),
    prisma.user.count(),
    prisma.order.count(),
  ]);

  // 2. РАХУЄМО РЕАЛЬНИЙ ОБОРOT (Сума всіх чеків зі статусом DELIVERED)
  const aggregateRevenue = await prisma.order.aggregate({
    where: { status: "DELIVERED" },
    _sum: { totalAmount: true },
  });
  const totalRevenue = Number(aggregateRevenue._sum.totalAmount || 0);

  // 3. ВИ ТЯГУЄМО 5 ОСТАННІХ ТРАНЗАКЦІЙ ДЛЯ ТАБЛИЦІ ХЕДЕРА
  const lastOrders = await prisma.order.findMany({
    take: 5,
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      orderNumber: true,
      customerName: true,
      totalAmount: true,
      status: true,
      createdAt: true,
    },
  });

  const formattedRecentOrders = lastOrders.map((o) => ({
    id: o.id,
    number: o.orderNumber,
    customer: o.customerName,
    amount: Number(o.totalAmount),
    status: o.status,
    date: o.createdAt.toLocaleDateString("uk-UA"),
  }));

  // 4. ДИНАМІЧНИЙ ПІДРАХУНОК ДИНАМІКИ ДОХОДІВ ЗА ОСТАННІ 6 МІСЯЦІВ (ГРАФІК)
  const now = new Date();
  const monthlyData = [];

  // Цикл генерації масиву останніх 6 місяців
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const monthStart = new Date(d.getFullYear(), d.getMonth(), 1);
    const monthEnd = new Date(d.getFullYear(), d.getMonth() + 1, 0, 23, 59, 59);

    const monthRevenue = await prisma.order.aggregate({
      where: {
        status: "DELIVERED",
        createdAt: { gte: monthStart, lte: monthEnd },
      },
      _sum: { totalAmount: true },
    });

    const monthNames = ["Січ", "Лют", "Бер", "Кві", "Тра", "Чер", "Лип", "Сер", "Вер", "Жов", "Лис", "Гру"];
    monthlyData.push({
      month: monthNames[monthStart.getMonth()],
      rawTotal: Number(monthRevenue._sum.totalAmount || 0),
      value: 0,
    });
  }

  // Знаходимо максимальний дохід серед місяців, щоб виставити висоту стовпчиків графіка у % (макс 100%)
  const maxMonthValue = Math.max(...monthlyData.map((m) => m.rawTotal), 1);
  monthlyData.forEach((m) => {
    m.value = Math.round((m.rawTotal / maxMonthValue) * 100);
  });

  // 5. ВИТЯГУЄМО ПОВНІ РЕЄСТРИ ДЛЯ ТАБЛИЦЬ МЕНЕДЖМЕНТУ (SHOPS, PRODUCTS, USERS)
  const dbShops = await prisma.shop.findMany({
    orderBy: { createdAt: "desc" },
    // 🔥 ВИПРАВЛЕНО: Додано зчитування поля plan
    select: { id: true, name: true, isVerified: true, plan: true, user: { select: { name: true } } }
  });

  const dbProducts = await prisma.product.findMany({
    take: 50,
    orderBy: { createdAt: "desc" },
    include: { category: { select: { name: true } }, shop: { select: { name: true } } },
  });

  const dbUsers = await prisma.user.findMany({
  orderBy: { createdAt: "desc" },
  select: { id: true, name: true, email: true, role: true, isBanned: true }, // 🔥 ДОДАНО isBanned
});

  const dbCategories = await prisma.category.findMany({
    select: { id: true, name: true, imageUrl: true }
  });

  const staticData = {
    totalRevenue,
    shopsCount,
    productsCount,
    usersCount,
    recentOrders: formattedRecentOrders,
    monthlyData,
    // 🔥 ВИПРАВЛЕНО: Передаємо тарифний план plan у об'єкт shops для адмін-панелі
    shops: dbShops.map((s) => ({
      id: s.id,
      name: s.name,
      seller: s.user.name || "Не вказано",
      isVerified: s.isVerified,
      plan: s.plan,
    })),
    products: dbProducts.map((p) => ({
      id: p.id,
      title: p.title,
      category: p.category?.name || "Без категорії",
      categoryId: p.categoryId,
      description: p.description,
      // 🌟 ВИПРАВЛЕНО: Безпечно зчитуємо назву крамниці. Якщо її немає, повертаємо null
      shop: p.shop ? p.shop.name : null,
      price: Number(p.price),
      oldPrice: p.oldPrice ? Number(p.oldPrice) : null,
    })),
    users: dbUsers.map((u) => ({
  id: u.id,
  name: u.name || "Користувач Marketo",
  email: u.email,
  role: u.role,
  isBanned: u.isBanned, // 🔥 ДОДАНО СЮДИ
})),
  };

  return <AdminCabinetContent data={staticData} categories={dbCategories} />;
}

