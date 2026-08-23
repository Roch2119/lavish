import { formatPrice } from "@/lib/format";
import { fills, removal } from "@/lib/services";
import { SectionHeader } from "@/components/ui/SectionHeader";

const rows = [...fills, removal];

export function FillsTable() {
  return (
    <section id="fills" className="section scroll-mt-16">
      <div className="section-inner">
        <SectionHeader title="Fills and removal" />
        <ul className="m-0 list-none p-0">
          {rows.map((row) => (
            <li
              key={row.id}
              className="flex items-baseline justify-between gap-4 border-b border-line py-4"
            >
              <p className="text-body text-ink">{row.name}</p>
              <p className="font-display text-lead text-ink">
                {formatPrice(row.price)}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
