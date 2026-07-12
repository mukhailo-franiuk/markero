import type { Metadata } from "next";
import { Comfortaa } from "next/font/google";
import "./globals.css";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import { Toaster } from "react-hot-toast";
import { CartProvider } from "@/context/CartContext";

const comfortaa = Comfortaa({
  variable: "--font-comfortaa",
  subsets: ["cyrillic", "latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://marketo.ua"),
  title: {
    default: "Marketo — Інтернет-магазин | Підтримуй українське",
    template: "%s | Marketo",
  },
  description: "Купуйте товари від перевірених продавців з доставкою по всій Україні. Підтримуйте українських виробників — покупки з користю для тебе та країни.",
  keywords: [
    "Marketo", "маркето", "інтернет магазин", "купити онлайн", "товари з доставкою",
    "українські виробники", "підтримуй українське", "електроніка", "одяг", "взуття"
  ],
  authors: [{ name: "Marketo Team", url: "https://marketo.ua" }],
  creator: "Marketo Inc.",
  publisher: "Marketo Inc.",
  robots: {
    index: true,
    follow: true,
    nocache: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "/",
    languages: {
      "uk-UA": "/uk",
    },
  },
  openGraph: {
    title: "Marketo — Інтернет-магазин | Підтримуй українське",
    description: "Товари від перевірених продавців з доставкою по всій Україні. Покупки з користю для тебе та країни.",
    url: "https://marketo.ua",
    siteName: "Marketo",
    locale: "uk_UA",
    type: "website",
    images: [
      {
        url: "/og-main-image.jpg",
        width: 1200,
        height: 630,
        alt: "Marketo — Підтримуй українське",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Marketo — Інтернет-магазин | Підтримуй українське",
    description: "Купуйте товари від перевірених продавців з доставкою по всій Україні.",
    images: ["/og-main-image.jpg"],
    creator: "@marketo_ua",
  },
  verification: {
    google: "google-site-verification-code-here",
    yahoo: "yahoo-site-verification-code-here",
  },

  // Увесь застарілий та конфліктний блок "icons:" повністю видалено!
  // Next.js тепер автоматично згенерує іконку з файлу app/icon.tsx

  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Marketo",
  },
  other: {
    "format-detection": "telephone=no, date=no, address=no, email=no",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="uk"
      className={`${comfortaa.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-gray-50 selection:bg-blue-500 selection:text-white">
        <CartProvider>
          <Toaster
            position="top-center"
            toastOptions={{
              className: "font-sans font-bold text-sm text-slate-900 rounded-xl border border-gray-100 shadow-xl",
              duration: 3000,
            }}
          />
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
