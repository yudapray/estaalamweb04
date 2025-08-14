
export default function SectionTitle({ id, title, subtitle }: { id?: string; title: string; subtitle?: string; }) {
  return (
    <div id={id} className="mx-auto max-w-7xl px-4 md:px-6">
      <div className="py-10 text-center md:py-12">
        <h2 className="font-display text-2xl font-bold text-brand md:text-3xl">{title}</h2>
        {subtitle && <p className="mt-2 text-gray-600">{subtitle}</p>}
      </div>
    </div>
  );
}
