import { Metadata } from "next";
import DeliveryContent from "./DeliveryContent";

// Супер-метадані для сторінки доставки та оплати
export const metadata: Metadata = {
  title: "Доставка та оплата",
  description: "Інформація про умови доставки та способи оплати в інтернет-магазині Marketo. Швидка доставка по всій Україні через Нову Пошту та Укрпошту, безпечна оплата онлайн.",
  keywords: ["доставка", "оплата", "нова пошта", "укрпошта", "накладений платіж", "оплата онлайн", "marketo"],
  
  // Налаштування для соціальних мереж (Open Graph)
  openGraph: {
    title: "Доставка та оплата | Marketo",
    description: "Дізнайтеся про швидку доставку по всій Україні та зручні способи безпечної оплати.",
    url: "https://marketo.ua",
    type: "article",
  },
};

export default function DeliveryPage() {
  return <DeliveryContent />;
}
