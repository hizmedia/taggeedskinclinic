import type { Price } from "@/lib/tagged";

export default function PriceList({ title, items }: { title: string; items: Price[] }) {
  return (
    <div className="rounded-[10px] bg-white p-7 shadow-[0_30px_60px_-45px_rgba(31,46,41,0.5)] ring-1 ring-line transition-shadow duration-500 hover:shadow-[0_40px_70px_-40px_rgba(31,46,41,0.55)] sm:p-9">
      <h3 className="font-serif text-[26px] font-medium italic text-sage">{title}</h3>
      <ul className="mt-4 divide-y divide-line">
        {items.map((p) => (
          <li key={p.name} className="flex flex-wrap items-center gap-x-4 gap-y-2 py-4">
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-ink">{p.name}</p>
              <p className="mt-0.5 text-[13.5px] leading-snug text-ink/70">{p.detail}</p>
            </div>
            <p className="font-serif text-[30px] font-medium leading-none text-ink">{p.price}</p>
            <a
              href={p.book}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-[10px] border border-sage px-4 py-2.5 font-display text-[11.5px] font-bold uppercase tracking-[0.1em] text-sage transition-colors hover:bg-sage hover:text-white"
              aria-label={`Book ${p.name} on Fresha`}
            >
              Book
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
