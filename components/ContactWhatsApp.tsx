
"use client";
import { useState } from "react";
export default function ContactWhatsApp({ phone = "628996939588" }: { phone?: string }) {
  const [nama, setNama] = useState(""); const [email, setEmail] = useState(""); const [pesan, setPesan] = useState("");
  const onSubmit = (e: React.FormEvent) => { e.preventDefault();
    const text = `Halo Esta Alam,%0A%0ANama: ${encodeURIComponent(nama)}%0AEmail: ${encodeURIComponent(email)}%0APesan: ${encodeURIComponent(pesan)}`;
    const url = `https://wa.me/${phone}?text=${text}`; window.open(url, "_blank"); };
  return (
    <form className="space-y-3" onSubmit={onSubmit}>
      <input name="nama" required placeholder="Nama" className="w-full rounded border px-3 py-2" value={nama} onChange={(e) => setNama(e.target.value)} />
      <input name="email" type="email" required placeholder="Email" className="w-full rounded border px-3 py-2" value={email} onChange={(e) => setEmail(e.target.value)} />
      <textarea name="pesan" required placeholder="Pesan" rows={4} className="w-full rounded border px-3 py-2" value={pesan} onChange={(e) => setPesan(e.target.value)} />
      <button className="w-full rounded bg-brand px-4 py-2 font-medium text-white hover:bg-brand-dark">Kirim via WhatsApp</button>
      <p className="text-xs text-gray-500">Anda akan diarahkan ke WhatsApp dengan pesan yang sudah terisi.</p>
    </form>
  );
}
