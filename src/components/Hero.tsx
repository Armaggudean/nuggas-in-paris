import { photos } from "../data/siteContent";

export default function Hero() {
  return (
    <section
      className="relative overflow-hidden bg-stone-900 text-white"
      id="beranda"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 scale-105 bg-cover bg-center opacity-70"
        style={{ backgroundImage: `url("${photos.hero}")` }}
      />
      <div className="hero-overlay absolute inset-0" />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="max-w-3xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-chili-500/40 bg-chili-800/90 px-3.5 py-1.5 text-xs font-semibold text-amber-100">
            <i
              className="fa-solid fa-location-dot text-kunyit-400"
              aria-hidden="true"
            />
            <span>Lapak UMKM Persis di Depan Kampus Poltekba</span>
          </div>

          <h1 className="font-editorial mb-5 text-3xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Ayam Geprek Renyah Racikan Kami di{" "}
            <span className="text-kunyit-400">Depan Poltekba</span>
          </h1>

          <p className="mb-7 text-base leading-relaxed text-stone-200 sm:text-lg">
            Halo, saya pemilik lapak UMKM Ayam Geprek di depan Politeknik Negeri
            Balikpapan (Poltekba). Melalui blog ini, kami ingin memperkenalkan
            langsung sajian ayam geprek yang kami goreng segar setiap hari serta
            tiga sambal andalan kami: <strong>Sambal Hijau</strong>,{" "}
            <strong>Sambal Ayam Kocak</strong>, dan{" "}
            <strong>Sambal Bawang</strong>.
          </p>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <a
              className="inline-flex items-center gap-2 rounded-full bg-chili-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-chili-900/30 transition-all hover:-translate-y-0.5 hover:bg-chili-700"
              href="#pengenalan-produk"
            >
              <i className="fa-solid fa-utensils" aria-hidden="true" />
              <span>Kenali Produk Kami</span>
            </a>
            <a
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20"
              href="#alamat-lapak"
            >
              <i
                className="fa-solid fa-map-location-dot text-kunyit-400"
                aria-hidden="true"
              />
              <span>Lihat Alamat Lapak</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
