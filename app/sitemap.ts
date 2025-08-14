
import { NEWS } from "@/lib/news";
export default function sitemap() {
  const baseUrl = "https://www.estaalam.co.id";
  const now = new Date().toISOString().split("T")[0];
  const urls:any[] = [
    { url: `${baseUrl}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/berita`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
  ];
  NEWS.forEach((n) => urls.push({ url: `${baseUrl}/berita/${n.slug}`, lastModified: n.date, changeFrequency: "monthly", priority: 0.7 }));
  return urls;
}
