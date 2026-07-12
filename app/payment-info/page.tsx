import { Metadata } from "next";
import PaymentContent from "./PaymentContent";

export const metadata: Metadata = {
  title: "Безпечна оплата замовлень",
  description: "Дізнайтеся про безпечні способи оплати в інтернет-магазині Marketo. Ми підтримуємо захищені онлайн-платежі Visa, Mastercard, LiqPay та оплату при отриманні (накладений платіж).",
  keywords: ["безпечна оплата", "liqpay", "visa", "mastercard", "накладений платіж", "оплата онлайн", "захист платежів", "marketo"],
  
  openGraph: {
    title: "Безпечна оплата замовлень | Marketo",
    description: "100% захист ваших персональних даних та коштів. Сплачуйте онлайн карткою або після огляду товару у відділенні.",
    url: "https://marketo.ua",
    type: "article",
  },
};

export default function PaymentInfoPage() {
  return <PaymentContent />;
}
