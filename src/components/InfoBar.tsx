export default function InfoBar() {
  return (
    <div className="border-b border-stone-800 bg-stone-900 px-4 py-2 text-xs text-amber-100">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 text-center sm:flex-row sm:text-left">
        <div className="flex items-center gap-2">
          <i className="fa-solid fa-store text-kunyit-400" aria-hidden="true" />
          <span>
            Blog Resmi Penjual UMKM: <strong>Ayam Geprek Depan Poltekba</strong>{" "}
            (Jl. Soekarno Hatta Km. 8, Balikpapan)
          </span>
        </div>
        <div className="flex items-center gap-3 text-stone-300">
          <span>
            <i
              className="fa-regular fa-clock mr-1 text-chili-400"
              aria-hidden="true"
            />
            Buka Setiap Hari: 09.30 – 21.00 WITA
          </span>
        </div>
      </div>
    </div>
  );
}
