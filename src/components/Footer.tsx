export default function Footer() {
  return (
    <footer className="border-t border-stone-800 bg-stone-900 px-4 py-10 text-stone-300">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center text-xs sm:flex-row sm:text-left sm:text-sm">
        <div>
          <p className="font-editorial text-base font-bold text-white">
            UMKM Ayam Geprek Depan Poltekba
          </p>
          <p className="mt-0.5 text-stone-400">
            Jl. Soekarno Hatta Km. 8 (Depan Poltekba), Balikpapan Utara • Sambal
            Hijau, Sambal Ayam Kocak & Sambal Bawang
          </p>
        </div>
        <p className="text-stone-400">
          © {new Date().getFullYear()} Blog Penjual Ayam Geprek Depan Poltekba.
        </p>
      </div>
    </footer>
  );
}
