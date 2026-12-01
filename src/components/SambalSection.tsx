import { sambals, type Sambal } from "../data/siteContent";

function SambalCard({ sambal }: { sambal: Sambal }) {
  return (
    <article
      className={`post-card grid grid-cols-1 overflow-hidden rounded-2xl border bg-white shadow-sm md:grid-cols-12 ${sambal.borderColor}`}
    >
      <div className="h-60 overflow-hidden bg-stone-100 md:col-span-5 md:h-auto">
        <img
          alt={sambal.imageAlt}
          className="h-full w-full object-cover"
          loading="lazy"
          src={sambal.image}
        />
      </div>
      <div className="flex flex-col justify-center p-6 md:col-span-7">
        <div className="mb-2 flex items-center gap-2">
          <span
            className={`rounded-full px-3 py-1 text-xs font-bold ${sambal.badgeColor}`}
          >
            {sambal.badge}
          </span>
        </div>
        <h3 className="font-editorial mb-2.5 text-2xl font-bold text-stone-900">
          {sambal.title}
        </h3>
        <p className="mb-3 text-sm leading-relaxed text-stone-600 sm:text-base">
          {sambal.paragraphs[0]}
        </p>
        <p className="text-sm leading-relaxed text-stone-600">
          {sambal.paragraphs[1]}
        </p>
      </div>
    </article>
  );
}

export default function SambalSection() {
  return (
    <section id="tiga-sambal">
      <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-chili-700">
        <i className="fa-solid fa-pepper-hot" aria-hidden="true" />
        <span>Karakter 3 Racikan Sambal Kami</span>
      </div>
      <h2 className="font-editorial mb-3 text-2xl font-bold text-stone-900 sm:text-3xl">
        Sambal Hijau, Sambal Ayam Kocak, dan Sambal Bawang
      </h2>
      <p className="mb-7 leading-relaxed text-stone-600">
        Bagi kami di lapak depan Poltekba, nyawa utama ayam geprek terletak pada
        sambalnya. Setiap jenis sambal kami olah dengan teknik dan bahan yang
        berbeda agar pembeli bisa memilih sensasi rasa sesuai selera hari itu.
      </p>
      <div className="space-y-8">
        {sambals.map((sambal) => (
          <SambalCard key={sambal.title} sambal={sambal} />
        ))}
      </div>
    </section>
  );
}
