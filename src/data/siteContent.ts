const cdn = (id: string) =>
  `https://cdn.builder.io/api/v1/image/assets%2Fee8042874e7d45bea2d0ccea3886d77b%2F${id}?format=webp&width=800&height=1200`;

export const photos = {
  hero: cdn("08d6452433d44a0ea507769705ed4310"),
  locationBanner: "/phone-ui-cropped.png",
  productOne: cdn("e58e027a9dbf4bd69a78ab0f974cbce3"),
  productTwo: cdn("88005197974c47b09d44fbd0e8e24698"),
  sambalHijau: cdn("f605a743d1fc4f2cbf33f67b713245b4"),
  sambalKocak: cdn("424c67beb8db42079e13d84f92dddcfd"),
  sambalBawang: cdn("b8aea10d3fc04404aeedf3fdd3ea0ef7"),
} as const;

export const navigationLinks = [
  { label: "Beranda", href: "/" },
  { label: "Produk Kami", href: "/produk-kami" },
  { label: "3 Sambal Khas", href: "/tiga-sambal" },
  { label: "Cerita Dapur", href: "/#cerita-dapur" },
  { label: "Alamat Lapak", href: "/alamat-lapak" },
] as const;

export type Product = {
  image: string;
  imageAlt: string;
  tag: string;
  tagColor: "chili" | "green";
  title: string;
  description: string;
  noteIcon: string;
  note: string;
  photoLabel: string;
};

export const products: Product[] = [
  {
    image: photos.productOne,
    imageAlt: "Ayam geprek sajian piring lengkap dengan nasi dan timun",
    tag: "Sajian Piring Lapak",
    tagColor: "chili",
    title: "Ayam Geprek Krispi Piringan",
    description:
      "Potongan ayam goreng tepung renyah yang kami geprek langsung di atas cobek, disajikan bersama nasi hangat, irisan timun segar, dan sambal ulek yang menyatu dengan balutan tepung gurihnya.",
    noteIcon: "fa-check",
    note: "Digoreng saat jam ramai",
    photoLabel: "Foto Produk 1",
  },
  {
    image: photos.productTwo,
    imageAlt: "Ayam geprek nasi bungkus kemangi dan bawang goreng",
    tag: "Praktis Dibawa Pulang / Ke Kampus",
    tagColor: "green",
    title: "Ayam Geprek Kemangi & Bawang Goreng",
    description:
      "Sajian praktis beralas kertas nasi dengan nasi pulen bertabur bawang goreng renyah, daun kemangi segar, irisan timun, dan ayam geprek yang siap dinikmati di sela waktu kuliah atau istirahat kerja.",
    noteIcon: "fa-leaf",
    note: "Aroma kemangi & bawang",
    photoLabel: "Foto Produk 2",
  },
];

export type Sambal = {
  image: string;
  imageAlt: string;
  badge: string;
  title: string;
  paragraphs: [string, string];
  borderColor: string;
  badgeColor: string;
};

export const sambals: Sambal[] = [
  {
    image: photos.sambalHijau,
    imageAlt: "Sambal hijau cabai segar ulek kasar khas lapak Poltekba",
    badge: "Varian 01 • Sambal Hijau",
    title: "Pengenalan Sambal Hijau",
    paragraphs: [
      "Sambal Hijau kami racik dari cabai hijau pilihan yang diulek kasar bersama bawang dan bumbu gurih sederhana sehingga warna hijaunya tetap segar dan teksturnya berasa di setiap suapan.",
      "Rasanya cenderung segar, gurih, dan tidak terlalu menusuk di tenggorokan—cocok bagi Anda yang ingin menikmati pedas nikmat sekaligus merasakan kesegaran daun kemangi serta nasi hangat.",
    ],
    borderColor: "border-green-100",
    badgeColor: "bg-green-100 text-sambalijo-700",
  },
  {
    image: photos.sambalKocak,
    imageAlt: "Ayam goreng berbalut saus sambal merah kental melimpah",
    badge: "Varian 02 • Sambal Ayam Kocak",
    title: "Pengenalan Sambal Ayam Kocak",
    paragraphs: [
      "Sambal Ayam Kocak adalah racikan khas kami di mana ayam goreng dikocok bersama baluran sambal merah yang kental, berminyak gurih, dan merata ke seluruh permukaan daging serta kulitnya.",
      "Berbeda dari sambal kering, sambal ayam kocak memberikan sensasi basah, pedas-gurih yang menyelimuti daging ayam sehingga setiap gigitan terasa penuh bumbu sejak pertama kali disantap.",
    ],
    borderColor: "border-orange-200",
    badgeColor: "bg-orange-100 text-chili-800",
  },
  {
    image: photos.sambalBawang,
    imageAlt: "Sambal bawang cabai rawit dan bawang harum pedas",
    badge: "Varian 03 • Sambal Bawang",
    title: "Pengenalan Sambal Bawang",
    paragraphs: [
      "Sambal Bawang kami buat dari perpaduan cabai rawit dan bawang yang diulek lalu disiram minyak panas hingga mengeluarkan aroma harum bawang yang khas dan rasa pedas yang langsung terasa.",
      "Varian ini menjadi favorit para pencinta pedas lugas dan gurih bawang yang kuat, sangat pas dipadukan dengan ayam geprek hangat dan nasi putih pulen.",
    ],
    borderColor: "border-red-100",
    badgeColor: "bg-red-100 text-chili-700",
  },
];

export const sambalSummaries = [
  {
    color: "bg-sambalijo-600",
    name: "Sambal Hijau:",
    description:
      "Segar, cabai hijau ulek kasar, nyaman disantap dengan nasi hangat dan kemangi.",
  },
  {
    color: "bg-chili-600",
    name: "Sambal Ayam Kocak:",
    description: "Ayam goreng yang dikocok dengan sambal merah kental dan merata.",
  },
  {
    color: "bg-kunyit-600",
    name: "Sambal Bawang:",
    description: "Harum bawang dan pedas rawit yang terasa langsung di lidah.",
  },
] as const;
