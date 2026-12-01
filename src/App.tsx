import { useEffect, useState } from "react";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import InfoBar from "./components/InfoBar";
import KitchenStory from "./components/KitchenStory";
import ProductSection from "./components/ProductSection";
import SambalSection from "./components/SambalSection";
import StoreSidebar from "./components/StoreSidebar";

type PagePath = "/" | "/produk-kami" | "/tiga-sambal" | "/alamat-lapak";

function getCurrentPage(): PagePath {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";

  if (
    path === "/produk-kami" ||
    path === "/tiga-sambal" ||
    path === "/alamat-lapak"
  ) {
    return path;
  }

  return "/";
}

function PageTitle({ children }: { children: React.ReactNode }) {
  return (
    <header className="mb-8">
      <p className="mb-2 text-xs font-bold uppercase tracking-wider text-chili-700">
        Ayam Geprek Depan Poltekba
      </p>
      <h1 className="font-editorial text-3xl font-bold text-stone-900 sm:text-4xl">
        {children}
      </h1>
    </header>
  );
}

export default function App() {
  const [page, setPage] = useState<PagePath>(getCurrentPage);

  useEffect(() => {
    const handleNavigation = () => setPage(getCurrentPage());
    window.addEventListener("popstate", handleNavigation);
    return () => window.removeEventListener("popstate", handleNavigation);
  }, []);

  const isHome = page === "/";

  return (
    <>
      <InfoBar />
      <Header />
      {isHome && <Hero />}

      {isHome ? (
        <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-16 lg:col-span-8">
              <ProductSection />
              <SambalSection />
              <KitchenStory />
            </div>
            <StoreSidebar />
          </div>
        </main>
      ) : (
        <main className="mx-auto min-h-[60vh] max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          {page === "/produk-kami" && (
            <>
              <PageTitle>Produk Kami</PageTitle>
              <ProductSection />
            </>
          )}
          {page === "/tiga-sambal" && (
            <>
              <PageTitle>3 Sambal Khas</PageTitle>
              <SambalSection />
            </>
          )}
          {page === "/alamat-lapak" && (
            <>
              <PageTitle>Alamat Lapak</PageTitle>
              <div className="max-w-2xl">
                <StoreSidebar />
              </div>
            </>
          )}
        </main>
      )}

      <Footer />
    </>
  );
}
