
import Image from "next/image";
const TESTIMONIALS = [
  { name: "Ayu, Buyer Horeka", quote: "Kualitas Alpukat Hass konsisten dan dagingnya tebal. Pelayanan tepat waktu.", avatar: "https://source.unsplash.com/96x96/?woman,portrait" },
  { name: "Budi, Roaster Bandung", quote: "Ceri kopi merah bersih. Profil arabika dari 1300 mdpl ini manis dengan acidity rapi.", avatar: "https://source.unsplash.com/96x96/?man,portrait" },
  { name: "Sari, Retailer Buah", quote: "Packaging rapi dan ukuran seragam. Pelanggan kami suka karena matang sempurna.", avatar: "https://source.unsplash.com/96x96/?smile,portrait" },
];
export default function Testimonials() {
  return (
    <section id="testimoni" className="section-accent bg-white py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="py-2 text-center">
          <h2 className="font-display text-2xl font-bold text-brand md:text-3xl">Testimoni</h2>
          <p className="mt-2 text-gray-600">Cerita singkat dari mitra dan pelanggan kami.</p>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <figure key={i} className="relative rounded-xl border bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center gap-3">
                <div className="relative h-12 w-12 overflow-hidden rounded-full border">
                  <Image src={t.avatar} alt={t.name} fill className="object-cover" />
                </div>
                <figcaption className="font-medium">{t.name}</figcaption>
              </div>
              <blockquote className="text-sm text-gray-700">“{t.quote}”</blockquote>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
