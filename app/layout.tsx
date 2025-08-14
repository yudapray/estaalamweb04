
import "./globals.css";
import { Poppins, Inter } from "next/font/google";
import type { Metadata } from "next";

const poppins = Poppins({ subsets: ["latin"], weight: ["400","600","700"], variable: "--font-display" });
const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.estaalam.co.id"),
  title: { default: "Esta Alam – Indonesian Farmer", template: "%s | Esta Alam" },
  description: "Perkebunan Esta Alam (5 Ha, 1300 mdpl) memproduksi Alpukat Hass dan Kopi Arabika dari pegunungan Jawa Barat.",
  openGraph: { images: [{ url: "/images/logo.webp", width: 1024, height: 1024 }] },
  twitter: { card: "summary", images: ["/images/logo.webp"] },
  icons: { icon: "/images/logo.webp" }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {"@context":"https://schema.org","@type":"LocalBusiness","name":"Esta Alam – Indonesian Farmer","url":"https://www.estaalam.co.id","logo":"https://www.estaalam.co.id/images/logo.webp","image":"https://www.estaalam.co.id/images/logo.webp","description":"Perkebunan seluas 5 Ha pada ketinggian 1300 mdpl. Produk: Alpukat Hass & Kopi Arabika.","geo":{"@type":"GeoCoordinates","latitude":-7.176332470421326,"longitude":107.55443857354838},"sameAs":["https://www.instagram.com/estaalam","https://www.tiktok.com/@esta.alam"]};
  return (
    <html lang="id" className={`${inter.variable} ${poppins.variable}`}>
      <body className="min-h-screen bg-white text-gray-800 font-sans">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
