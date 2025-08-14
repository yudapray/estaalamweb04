
"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

type NavItem = { href: string; label: string; anchor?: boolean };
const navItems: NavItem[] = [
  { href: "#beranda", label: "Beranda", anchor: true },
  { href: "#produk", label: "Produk", anchor: true },
  { href: "#tentang", label: "Tentang Kami", anchor: true },
  { href: "#testimoni", label: "Testimoni", anchor: true },
  { href: "/berita", label: "Berita" },
  { href: "#kontak", label: "Kontak", anchor: true },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const NavLink = ({ item }: { item: NavItem }) =>
    item.anchor ? <a href={item.href} className="text-sm font-medium hover:text-brand-dark transition-colors">{item.label}</a>
                : <Link href={item.href} className="text-sm font-medium hover:text-brand-dark transition-colors">{item.label}</Link>;
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-6" aria-label="Primary">
        <a href="#beranda" className="flex items-center gap-3">
          <Image src="/images/logo.webp" width={44} height={44} alt="Logo Esta Alam" priority />
          <span className="font-semibold text-brand font-display">Esta Alam</span>
        </a>
        <button aria-label="Buka menu" onClick={() => setOpen(!open)} className="md:hidden inline-flex items-center justify-center rounded border px-3 py-2">
          <span className="sr-only">Toggle</span>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M3 5h14v2H3V5zm0 4h14v2H3V9zm0 4h14v2H3v-2z" clipRule="evenodd" /></svg>
        </button>
        <ul className="hidden md:flex items-center gap-6">
          {navItems.map((item) => <li key={item.href}><NavLink item={item} /></li>)}
        </ul>
      </nav>
      {open && (
        <div className="md:hidden border-t bg-white">
          <ul className="mx-auto max-w-7xl px-4 py-3 space-y-2">
            {navItems.map((item) => (
              <li key={item.href}>
                {item.anchor ? <a href={item.href} onClick={() => setOpen(false)} className="block rounded px-3 py-2 hover:bg-gray-50">{item.label}</a>
                             : <Link href={item.href} onClick={() => setOpen(false)} className="block rounded px-3 py-2 hover:bg-gray-50">{item.label}</Link>}
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
