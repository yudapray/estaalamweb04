
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { NEWS } from "@/lib/news";
import type { Metadata } from "next";

type Params = { params: { slug: string } };
export function generateStaticParams() { return NEWS.map((n) => ({ slug: n.slug })); }
export function generateMetadata({ params }: Params): Metadata {
  const post = NEWS.find((n) => n.slug === params.slug);
  if (!post) return { title: "Berita" };
  return { title: post.title, description: post.summary, openGraph: { images: [post.cover] }, alternates: { canonical: `/berita/${post.slug}` } };
}

export default function NewsDetail({ params }: Params) {
  const post = NEWS.find((n) => n.slug === params.slug);
  if (!post) return <div>Not found</div>;

  return (
    <main>
      <Navbar />
      <article className="bg-white py-10 md:py-14">
        <div className="mx-auto max-w-3xl px-4 md:px-6">
          <h1 className="font-display text-3xl font-bold text-brand md:text-4xl">{post.title}</h1>
          <time className="mt-2 block text-sm uppercase tracking-wide text-brand">{new Date(post.date).toLocaleDateString("id-ID", { day: "2-digit", month: "long", year: "numeric" })}</time>
          <div className="relative mt-6 aspect-[16/9] w-full overflow-hidden rounded-lg border">
            <Image src={post.cover} alt={post.title} fill className="object-cover" />
          </div>
          <div className="prose prose-sm md:prose-base mt-6 max-w-none prose-headings:font-display prose-a:text-brand" dangerouslySetInnerHTML={{ __html: post.content }} />
        </div>
      </article>
      <Footer />
    </main>
  );
}
