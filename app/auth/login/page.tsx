import { Metadata } from "next";
import AuthContent from "./AuthContent";

export const metadata: Metadata = {
  title: "Вхід та реєстрація",
  description: "Увійдіть до свого особистого кабінету або зареєструйтеся як покупець чи продавець на маркетплейсі Marketo.",
  robots: "index, follow",
  openGraph: {
    title: "Авторизація | Marketo",
    description: "Купуйте товари або керуйте власною крамницею в один клік.",
    url: "https://marketo.ua",
    type: "website",
  },
};

export default function LoginPage() {
  return <AuthContent />;
}
