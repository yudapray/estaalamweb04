
export default function ContactEmail({ action = "https://formspree.io/f/mayvlqdl" }: { action?: string }) {
  return (
    <form className="space-y-3" method="POST" action={action}>
      <input name="nama" required placeholder="Nama" className="w-full rounded border px-3 py-2" />
      <input name="email" type="email" required placeholder="Email" className="w-full rounded border px-3 py-2" />
      <textarea name="pesan" required placeholder="Pesan" rows={4} className="w-full rounded border px-3 py-2" />
      <button className="w-full rounded bg-accent px-4 py-2 font-medium text-white hover:bg-accent-dark">Kirim Email</button>
    </form>
  );
}
