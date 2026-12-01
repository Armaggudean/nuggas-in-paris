import { photos } from "../data/siteContent";

export default function KitchenStory() {
  return (
    <section id="cerita-dapur">
      <div className="relative overflow-hidden rounded-2xl bg-stone-900 text-white shadow-md">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: `url("${photos.productTwo}")` }}
        />
        <div className="relative bg-gradient-to-r from-stone-950/90 via-stone-900/85 to-stone-900/75 p-6 sm:p-8">
          <span className="mb-2 inline-block text-xs font-bold uppercase tracking-wider text-kunyit-400">
            Catatan Pemilik Lapak
          </span>
          <h2 className="font-editorial mb-3 text-2xl font-bold sm:text-3xl">
            Mengapa Kami Menulis Blog Ini?
          </h2>
          <p className="mb-4 text-sm leading-relaxed text-stone-200 sm:text-base">
            Sebagai pelaku UMKM kecil di depan Poltekba, kami membuat halaman
            blog ini agar siapa saja yang ingin mengenal menu ayam geprek serta
            perbedaan <strong>Sambal Hijau</strong>,{" "}
            <strong>Sambal Ayam Kocak</strong>, dan{" "}
            <strong>Sambal Bawang</strong> kami dapat membaca informasinya
            dengan jelas sebelum mampir ke lapak.
          </p>
          <div className="space-y-1.5 rounded-xl border border-white/15 bg-white/10 p-4 text-xs text-amber-50 sm:text-sm">
            <p className="font-semibold text-kunyit-300">
              <i
                className="fa-solid fa-circle-info mr-1.5"
                aria-hidden="true"
              />
              Catatan Pengelolaan Situs:
            </p>
            <p>
              Konten halaman ini dikelola di komponen React dan data bertipe
              TypeScript. Ubah informasi produk, sambal, dan foto di berkas data
              agar pembaruan konten mudah dilakukan.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
