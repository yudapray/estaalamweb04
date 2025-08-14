
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { NEWS } from "@/lib/news";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Berita", description: "Kumpulan berita dan kabar terbaru dari Esta Alam." };

export default function BeritaPage() {
  return (
    <main>
      <Navbar />
      <section className="section-accent bg-white py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <header className="mb-8 text-center">
            <h1 className="font-display text-3xl font-bold text-brand md:text-4xl">Berita</h1>
            <p className="mt-2 text-gray-600">Kabar terbaru dari kebun kami.</p>
          </header>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {NEWS.map((post) => (
              <article key={post.slug} className="overflow-hidden rounded-lg border bg-white shadow-sm hover:shadow-md">
                <div className="relative aspect-[4/3] w-full"><Image src={post.cover} alt={post.title} fill className="object-cover" /></div>
                <div className="p-5">
                  <h2 className="font-semibold">{post.title}</h2>
                  <time className="text-xs uppercase tracking-wide text-brand">{new Date(post.date).toLocaleDateString("id-ID", { day: "2-digit", month: "long", year: "numeric" })}</time>
                  <p className="mt-2 text-sm text-gray-700">{post.summary}</p>
                  <Link className="mt-3 inline-block text-sm font-medium text-brand hover:underline" href={`/berita/${post.slug}`}>Baca selengkapnya</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
