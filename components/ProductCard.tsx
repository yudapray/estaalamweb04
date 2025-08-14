
import Image from "next/image";
export default function ProductCard({ title, desc, img, specs = [] }: { title: string; desc: string; img: string; specs?: string[]; }) {
  return (
    <div className="rounded-lg border bg-white shadow-sm transition hover:shadow-md">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-t-lg">
        <Image src={img} alt={title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
      </div>
      <div className="space-y-3 p-4">
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="text-sm text-gray-600">{desc}</p>
        {specs.length > 0 && (
          <ul className="list-inside list-disc text-sm text-gray-700">
            {specs.map((s, i) => <li key={i}>{s}</li>)}
          </ul>
        )}
      </div>
    </div>
  );
}
