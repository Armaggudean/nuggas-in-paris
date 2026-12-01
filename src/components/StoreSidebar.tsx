import { photos, sambalSummaries } from "../data/siteContent";

function StoreLocationCard() {
  return (
    <section className="overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-sm">
      <div
        className="relative h-32 bg-cover bg-center"
        style={{ backgroundImage: `url("${photos.productTwo}")` }}
      >
        <div className="absolute inset-0 flex items-end bg-gradient-to-t from-stone-950/85 via-stone-950/45 to-transparent p-4">
          <span className="text-xs font-bold uppercase tracking-wider text-kunyit-400">
            <i
              className="fa-solid fa-location-dot mr-1"
              aria-hidden="true"
            />
            Lokasi Lapak Penjual
          </span>
        </div>
      </div>
      <div className="space-y-4 p-6">
        <h3 className="font-editorial text-xl font-bold text-stone-900">
          Depan Kampus Poltekba
        </h3>
        <p className="text-sm leading-relaxed text-stone-600">
          Lapak UMKM kami berada persis di area seberang/depan{" "}
          <strong>Politeknik Negeri Balikpapan (Poltekba)</strong>, sehingga
          mudah dijangkau oleh mahasiswa, dosen, maupun warga sekitar yang
          melintas.
        </p>

        <div className="space-y-2.5 rounded-xl border border-orange-100 bg-krem p-4 text-sm text-stone-700">
          <div className="flex items-start gap-2.5">
            <i
              className="fa-solid fa-road mt-1 text-chili-600"
              aria-hidden="true"
            />
            <div>
              <span className="block font-semibold text-stone-900">
                Alamat Lengkap:
              </span>
              <span>
                Area Depan Poltekba, Jl. Soekarno Hatta Km. 8, Kelurahan Karang
                Joang, Kecamatan Balikpapan Utara, Kota Balikpapan, Kalimantan
                Timur
              </span>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <i
              className="fa-solid fa-clock mt-1 text-chili-600"
              aria-hidden="true"
            />
            <div>
              <span className="block font-semibold text-stone-900">
                Jam Operasional Lapak:
              </span>
              <span>Senin – Minggu, 09.30 – 21.00 WITA</span>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <i
              className="fa-solid fa-mortar-pestle mt-1 text-sambalijo-600"
              aria-hidden="true"
            />
            <div>
              <span className="block font-semibold text-stone-900">
                Pilihan Sambal Tersedia:
              </span>
              <span>Sambal Hijau, Sambal Ayam Kocak, & Sambal Bawang</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SambalSummary() {
  return (
    <section className="rounded-2xl border border-orange-100 bg-white p-6 shadow-sm">
      <h3 className="font-editorial mb-3 text-lg font-bold text-stone-900">
        Ringkasan 3 Sambal Kami
      </h3>
      <ul className="space-y-3 text-sm text-stone-600">
        {sambalSummaries.map((sambal) => (
          <li className="flex items-start gap-2.5" key={sambal.name}>
            <span
              aria-hidden="true"
              className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${sambal.color}`}
            />
            <div>
              <strong className="text-stone-900">{sambal.name}</strong>{" "}
              {sambal.description}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function StoreSidebar() {
  return (
    <aside className="space-y-6 lg:col-span-4" id="alamat-lapak">
      <StoreLocationCard />
      <SambalSummary />
    </aside>
  );
}
