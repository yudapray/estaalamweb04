
"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

const slides = [
  { src: "https://source.unsplash.com/1600x900/?avocado,orchard", alt: "Perkebunan Alpukat Hass" },
  { src: "https://source.unsplash.com/1600x900/?coffee,plantation", alt: "Perkebunan Kopi Arabika" },
  { src: "https://source.unsplash.com/1600x900/?hijab,woman,avocado,harvest", alt: "Petani perempuan berhijab panen alpukat Hass" },
  { src: "https://source.unsplash.com/1600x900/?male,farmer,coffee,harvesting", alt: "Petani laki-laki panen kopi Arabika" },
  { src: "https://source.unsplash.com/1600x900/?hass,avocado", alt: "Alpukat Hass" },
  { src: "https://source.unsplash.com/1600x900/?coffee,cherries,arabica", alt: "Ceri Kopi Arabika" },
];

export default function HeroCarousel() {
  const [index, setIndex] = useState(0);
  useEffect(() => { const id = setInterval(() => setIndex((p) => (p + 1) % slides.length), 4500); return () => clearInterval(id); }, []);
  const goTo = (i: number) => setIndex((i + slides.length) % slides.length);

  return (
    <section id="beranda" className="relative">
      <div className="relative h-[70vh] md:h-[80vh]">
        {slides.map((s, i) => (
          <div key={i} className={`absolute inset-0 transition-opacity duration-700 ${i === index ? "opacity-100" : "opacity-0"}`} aria-hidden={i !== index}>
            <Image src={s.src} alt={s.alt} fill sizes="100vw" className="object-cover" priority={i === 0} />
            <div className="absolute inset-0 bg-black/30" />
            <div className="absolute bottom-8 left-1/2 w-[92%] -translate-x-1/2 rounded bg-white/80 p-4 shadow-md backdrop-blur md:w-auto">
              <h1 className="text-lg font-semibold text-brand md:text-2xl">Esta Alam – Indonesian Farmer</h1>
              <p className="text-sm md:text-base">Perkebunan seluas <strong>5 Ha</strong> di ketinggian <strong>1300 mdpl</strong>. Produk utama: <strong>Alpukat Hass</strong> & <strong>Kopi Arabika</strong>.</p>
            </div>
          </div>
        ))}
        <div className="pointer-events-none absolute inset-x-0 bottom-3 flex items-center justify-center gap-2">
          {slides.map((_, i) => (
            <button key={i} className={`pointer-events-auto h-2 w-2 rounded-full border ${i === index ? "bg-brand border-brand" : "bg-white/60"}`} onClick={() => goTo(i)} aria-label={`Slide ${i + 1}`} />
          ))}
        </div>
        <button onClick={() => goTo(index - 1)} aria-label="Sebelumnya" className="absolute left-2 top-1/2 -translate-y-1/2 rounded bg-white/70 p-2 shadow">‹</button>
        <button onClick={() => goTo(index + 1)} aria-label="Berikutnya" className="absolute right-2 top-1/2 -translate-y-1/2 rounded bg-white/70 p-2 shadow">›</button>
      </div>
    </section>
  );
}
