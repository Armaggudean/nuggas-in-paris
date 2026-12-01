import { products, type Product } from "../data/siteContent";

function ProductCard({ product }: { product: Product }) {
  const tagClass =
    product.tagColor === "green"
      ? "bg-green-50 text-sambalijo-700"
      : "bg-chili-50 text-chili-700";

  return (
    <article className="post-card flex flex-col overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-sm">
      <div className="h-56 overflow-hidden bg-stone-100">
        <img
          alt={product.imageAlt}
          className="h-full w-full object-cover"
          loading="lazy"
          src={product.image}
        />
      </div>
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <span
            className={`mb-2.5 inline-block rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider ${tagClass}`}
          >
            {product.tag}
          </span>
          <h3 className="font-editorial mb-2 text-xl font-bold text-stone-900">
            {product.title}
          </h3>
          <p className="text-sm leading-relaxed text-stone-600">
            {product.description}
          </p>
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-stone-100 pt-3 text-xs text-stone-500">
          <span>
            <i
              className={`fa-solid ${product.noteIcon} mr-1 text-sambalijo-600`}
              aria-hidden="true"
            />
            {product.note}
          </span>
          <span>{product.photoLabel}</span>
        </div>
      </div>
    </article>
  );
}

export default function ProductSection() {
  return (
    <section id="pengenalan-produk">
      <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-chili-700">
        <i className="fa-solid fa-book-open" aria-hidden="true" />
        <span>Pengenalan Produk Utama</span>
      </div>
      <h2 className="font-editorial mb-3 text-2xl font-bold text-stone-900 sm:text-3xl">
        Ayam Geprek Segar Buatan Tangan untuk Warga & Mahasiswa Poltekba
      </h2>
      <p className="mb-6 leading-relaxed text-stone-600">
        Di lapak kami di depan Poltekba, setiap potong ayam kami bumbui dengan
        rempah pilihan agar gurihnya meresap sampai ke serat daging, lalu
        digoreng hingga kulitnya renyah keemasan. Berikut dua gaya penyajian ayam
        geprek yang biasa kami siapkan di lapak:
      </p>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {products.map((product) => (
          <ProductCard key={product.title} product={product} />
        ))}
      </div>
    </section>
  );
}
