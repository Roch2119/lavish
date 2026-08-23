import { formatPrice } from "@/lib/format";
import { fills, removal } from "@/lib/services";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function FillsTable() {
  return (
    <section id="fills" className="section scroll-mt-16">
      <div className="section-inner">
        <SectionHeader title="Fills" />
        <ul className="m-0 list-none p-0">
          {fills.map((fill) => (
            <li
              key={fill.id}
              className="flex items-baseline gap-4 border-b border-line py-4"
            >
              <p className="flex-1 text-body text-ink">{fill.name}</p>
              <p className="fill-price font-display text-lead text-ink">
                {formatPrice(fill.price)}
              </p>
            </li>
          ))}
        </ul>

        <p className="mt-8 text-caption uppercase tracking-wordmark text-ink-soft">
          Removal
        </p>
        <div className="flex items-baseline gap-4 border-b border-line py-4">
          <p className="flex-1 text-body text-ink">{removal.name}</p>
          <p className="fill-price font-display text-lead text-ink">
            {formatPrice(removal.price)}
          </p>
        </div>
      </div>
    </section>
  );
}
