import { useState } from "react";
import { navigationLinks } from "../data/siteContent";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/70 bg-[#faf6f0]/90 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between sm:h-20">
          <a className="group flex items-center gap-3" href="/">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-chili-700 to-chili-900 text-white shadow-md transition-transform group-hover:scale-105">
              <i
                className="fa-solid fa-drumstick-bite text-lg text-kunyit-400"
                aria-hidden="true"
              />
            </div>
            <div>
              <span className="font-editorial block text-lg font-bold leading-none tracking-tight text-stone-900 sm:text-xl">
                Geprek Poltekba
              </span>
              <span className="text-[11px] font-medium tracking-wide text-chili-700 sm:text-xs">
                Catatan Dapur & Sambal Penjual
              </span>
            </div>
          </a>

          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-6 text-sm font-semibold text-stone-700 md:flex"
          >
            {navigationLinks.map((link) => (
              <a
                className="nav-link transition-colors hover:text-chili-700"
                href={link.href}
                key={link.href}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            className="rounded-lg p-2.5 text-stone-700 hover:bg-orange-50 focus:outline-none md:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            type="button"
          >
            <i
              className={`fa-solid ${menuOpen ? "fa-xmark" : "fa-bars"} text-xl`}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label="Navigasi mobile"
          className="space-y-2 border-t border-orange-100 bg-white px-4 py-4 text-sm font-semibold text-stone-700 md:hidden"
        >
          {navigationLinks.map((link) => (
            <a
              className="block rounded-lg px-3 py-2 hover:bg-orange-50 hover:text-chili-700"
              href={link.href}
              key={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
