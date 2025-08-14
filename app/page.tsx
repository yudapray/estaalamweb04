
import Navbar from "@/components/Navbar";
import HeroCarousel from "@/components/HeroCarousel";
import SectionTitle from "@/components/SectionTitle";
import ProductCard from "@/components/ProductCard";
import Testimonials from "@/components/Testimonials";
import ContactWhatsApp from "@/components/ContactWhatsApp";
import ContactEmail from "@/components/ContactEmail";
import Footer from "@/components/Footer";

export const dynamic = "force-static";

export default function Page() {
  return (
    <main>
      <Navbar />
      <HeroCarousel />

      <section id="produk" className="bg-white py-12 md:py-16">
        <SectionTitle title="Produk" subtitle="Alpukat Hass & Kopi Arabika" />
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 md:grid-cols-2 md:px-6">
          <ProductCard title="Alpukat Hass" desc="Dibudidayakan di lahan pegunungan yang sejuk. Tekstur creamy, kulit berwarna gelap saat matang." img="https://source.unsplash.com/800x600/?hass,avocado" specs={["Ketinggian: 1300 mdpl","Sumber: Kebun 5 Ha","Panen musiman dengan sortasi ketat"]} />
          <ProductCard title="Kopi Arabika" desc="Ditanam pada ketinggian ideal untuk karakter rasa cerah dan manis. Dipetik merah dan diproses rapi." img="https://source.unsplash.com/800x600/?arabica,coffee,beans" specs={["Varietas: Arabika","Ketinggian: 1300 mdpl","Petik merah, traceable"]} />
        </div>
      </section>

      <section id="tentang" className="bg-gray-50 py-12 md:py-16">
        <SectionTitle title="Tentang Kami" subtitle="Perkebunan berkelanjutan di pegunungan Jawa Barat" />
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 md:grid-cols-2 md:px-6">
          <div className="space-y-4 text-gray-700">
            <p>Esta Alam adalah perkebunan rakyat yang berfokus pada komoditas unggulan: Alpukat Hass dan Kopi Arabika. Kami mengelola <strong>lahan 5 Ha</strong> pada ketinggian <strong>1300 mdpl</strong>.</p>
            <p>Kami menerapkan praktik budidaya berkelanjutan, pemberdayaan petani, dan traceability dari kebun hingga konsumen.</p>
            <ul className="list-inside list-disc">
              <li>Luas lahan: 5 hektare</li>
              <li>Ketinggian: 1300 mdpl</li>
              <li>Komoditas: Alpukat Hass & Kopi Arabika</li>
            </ul>
          </div>
          <div className="overflow-hidden rounded-lg border shadow-sm">
            <iframe title="Lokasi Esta Alam Indonesian Farmer" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3005.003296187679!2d107.55443857354838!3d-7.176332470421326!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e689371c0f2574d%3A0xf4c1bf91d7452c89!2sEsta%20Alam%20Indonesian%20Farmer!5e1!3m2!1sid!2sid!4v1754891454950!5m2!1sid!2sid" width="100%" height="360" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
          </div>
        </div>
      </section>

      <Testimonials />

      <section id="kontak" className="bg-gray-50 py-12 md:py-16">
        <SectionTitle title="Kontak" subtitle="Kirim pesan cepat via WhatsApp atau Email" />
        <div className="mx-auto max-w-3xl space-y-6 px-4 md:px-6">
          <div className="rounded-lg border bg-white p-6 shadow-sm">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="space-y-2 text-sm text-gray-700">
                <p className="font-display text-lg font-semibold text-brand">Esta Alam – Indonesian Farmer</p>
                <p>Jawa Barat, Indonesia</p>
                <p>Ketinggian kebun: 1300 mdpl • Luas: 5 Ha</p>
                <p>Email: <a className="text-brand hover:underline" href="mailto:halo@estaalam.co.id">halo@estaalam.co.id</a></p>
                <p>Instagram: <a className="text-brand hover:underline" href="https://www.instagram.com/estaalam" target="_blank"> @estaalam</a></p>
                <p>TikTok: <a className="text-brand hover:underline" href="https://www.tiktok.com/@esta.alam" target="_blank"> @esta.alam</a></p>
              </div>
              <div className="space-y-6">
                <ContactWhatsApp phone="628996939588" />
                <ContactEmail />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
