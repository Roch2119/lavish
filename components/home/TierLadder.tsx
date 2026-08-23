import { formatPrice } from "@/lib/format";
import { fullSets } from "@/lib/services";
import { Placeholder } from "@/components/ui/Placeholder";
import { SectionHeader } from "@/components/ui/SectionHeader";

const setPhotoSrc: Record<string, string> = {
  hybrid: "/images/set-hybrid.png",
  wet: "/images/set-wet.png",
  volume: "/images/set-volume.png",
  mega: "/images/set-mega.png",
};

export function TierLadder() {
  return (
    <section id="full-sets" className="section scroll-mt-16">
      <div className="section-inner">
        <SectionHeader title="Full sets" />
        <ul className="m-0 grid list-none grid-cols-2 gap-x-4 gap-y-8 p-0 md:gap-x-8 md:gap-y-10">
          {fullSets.map((set) => (
            <li key={set.id} className="flex flex-col gap-3">
              <Placeholder
                label={`full set — ${set.name.toLowerCase()} — 1:1`}
                aspect="square"
                src={setPhotoSrc[set.id]}
                alt={`${set.name} lash result`}
                sizes="(min-width: 768px) 560px, 50vw"
              />
              <div className="flex flex-col gap-1">
                <p className="font-display text-lead font-semibold text-ink md:text-h3">
                  {set.name.replace(" Full Set", "")}
                </p>
                <p className="font-display text-lead text-ink">
                  {formatPrice(set.price)}
                </p>
                <p className="text-small text-ink-soft md:text-body">
                  {set.whoItsFor}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
