import { Metadata } from "next";
import RegisterContent from "./RegisterContent";

export const metadata: Metadata = {
  title: "Реєстрація нового користувача",
  description: "Створіть свій особистий кабінет на маркетплейсі Marketo. Реєструйтеся як покупець або відкрийте власну крамницю та підтримуйте українське разом з нами.",
  keywords: ["реєстрація", "створити акаунт", "відкрити магазин", "купуй українське", "маркетплейс", "marketo"],
  
  openGraph: {
    title: "Реєстрація на платформі | Marketo",
    description: "Приєднуйтесь до Marketo! Купуйте товари від найкращих українських брендів або продавайте власну продукцію.",
    url: "https://marketo.ua",
    type: "website",
  },
};

export default function RegisterPage() {
  return <RegisterContent />;
}
