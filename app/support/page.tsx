import { Metadata } from "next";
import SupportContent from "./SupportContent";

export const metadata: Metadata = {
  title: "Служба підтримки 24/7",
  description: "Цілодобова служба підтримки інтернет-магазину Marketo. Зв'яжіться з нами через онлайн-форму, Telegram, Viber або телефоном. Ми завжди поруч, щоб допомогти вам.",
  keywords: ["підтримка", "гаряча лінія", "зв'язатися з нами", "допомога покупцям", "чат підтримки", "marketo"],
  
  openGraph: {
    title: "Служба підтримки 24/7 | Marketo",
    description: "Виникли запитання? Наша команда підтримки працює цілодобово, щоб допомогти вам із замовленнями.",
    url: "https://marketo.ua",
    type: "article",
  },
};

export default function SupportPage() {
  return <SupportContent />;
}
