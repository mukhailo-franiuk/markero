import { Metadata } from "next";
import WarrantyContent from "./WarrantyContent";

export const metadata: Metadata = {
  title: "Гарантія якості та повернення",
  description: "Інформація про гарантію якості товарів в інтернет-магазині Marketo. Умови обміну та повернення товарів протягом 14 днів відповідно до Закону України «Про захист прав споживачів».",
  keywords: ["гарантія якості", "повернення 14 днів", "обмін товару", "захист прав споживачів", "гарантійний термін", "marketo"],
  
  openGraph: {
    title: "Гарантія якості та повернення товарів | Marketo",
    description: "Купуйте впевнено! 100% оригінальні товари, офіційна гарантія та легке повернення або обмін протягом 14 днів.",
    url: "https://marketo.ua",
    type: "article",
  },
};

export default function WarrantyPage() {
  return <WarrantyContent />;
}
