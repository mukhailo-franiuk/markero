import { Metadata } from "next";
import SupportUkraineContent from "./SupportUkraineContent";

export const metadata: Metadata = {
  title: "Підтримуй українське — Товари вітчизняних виробників",
  description: "Купуйте товари від українських брендів та крафтових виробників на Marketo. Купуючи українське — ви інвестуєте в економіку нашої країни та підтримуєте локальний бізнес.",
  keywords: ["підтримуй українське", "купуй українське", "українські бренди", "крафтові виробники", "локальний бізнес", "зроблено в україні", "marketo"],
  
  openGraph: {
    title: "Підтримуй українське | Інтернет-магазин Marketo",
    description: "Купуйте з користю для себе та країни. Найкращі товари від українських виробників з доставкою по всій Україні.",
    url: "https://marketo.ua",
    type: "website",
  },
};

export default function SupportUkrainePage() {
  return <SupportUkraineContent />;
}
