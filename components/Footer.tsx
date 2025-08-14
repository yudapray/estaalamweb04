
import Link from "next/link";
function IconInstagram(props: React.SVGProps<SVGSVGElement>) { return (<svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" {...props}><path fill="currentColor" d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 3.5A5.5 5.5 0 1 1 6.5 13 5.5 5.5 0 0 1 12 7.5zm0 2A3.5 3.5 0 1 0 15.5 13 3.5 3.5 0 0 0 12 9.5zM17.5 6a1.25 1.25 0 1 1-1.25 1.25A1.25 1.25 0 0 1 17.5 6z" /></svg>);}
function IconTikTok(props: React.SVGProps<SVGSVGElement>) { return (<svg viewBox="0 0 48 48" aria-hidden="true" className="h-5 w-5" {...props}><path fill="currentColor" d="M30 4c2.1 4 5.4 6.7 10 7v7.3c-3.4-.2-6.5-1.5-9-3.7v13.4c0 7-5.6 12.7-12.5 12.7S6 35 6 28s5.6-12.7 12.5-12.7c1.3 0 2.6.2 3.7.6v7.6a6 6 0 0 0-3.7-1.2c-3.3 0-6 2.8-6 6.2s2.7 6.2 6 6.2 6-2.8 6-6.2V4h5.5z"/></svg>);}
export default function Footer() {
  return (
    <footer className="mt-16 border-t bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-8 md:px-6">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-center text-sm text-gray-600">© {new Date().getFullYear()} Esta Alam – Indonesian Farmer. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="https://www.instagram.com/estaalam" aria-label="Instagram Esta Alam" className="text-brand hover:text-brand-dark"><IconInstagram /></Link>
            <Link href="https://www.tiktok.com/@esta.alam" aria-label="TikTok Esta Alam" className="text-brand hover:text-brand-dark"><IconTikTok /></Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
