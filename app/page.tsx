
import Navigation from "@/app/components/Navigation";
import HeroBanner from "@/app/components/HeroBanner";
import Features from "@/app/components/Features";
import Categories from "@/app/components/Categories";
import PromoProducts from "./components/PromoProducts";
import NewProducts from "./components/NewProducts";
import ScrollToTop from "./components/ScrollToTop";


export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Marketo",
    "url": "https://marketo.ua",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://marketo.ua{search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };
  return (
    <div className="min-h-screen bg-gray-50 text-slate-800 antialiased">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navigation />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-12">
        <HeroBanner />
        <Features />
        <Categories />
        <PromoProducts />
        <NewProducts />
      </main>
      <ScrollToTop />
    </div>
  );
}
