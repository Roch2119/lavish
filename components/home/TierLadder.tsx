import Image from "next/image";
import { formatPrice } from "@/lib/format";
import { fullSets, type FullSet } from "@/lib/services";
import { Rule, type RuleWeight } from "@/components/ui/Rule";
import { SectionHeader } from "@/components/ui/SectionHeader";

const setPhotoSrc: Record<string, string> = {
  hybrid: "/images/set-hybrid.png",
  wet: "/images/set-wet.png",
  volume: "/images/set-volume.png",
  mega: "/images/set-mega.png",
};

/* Intensity drives both graduations: the rule thickens and the frame lengthens
   from most natural to most dramatic, so the ladder ranks before it is read. */
const ruleWeight: Record<FullSet["intensity"], RuleWeight> = {
  1: "hairline",
  2: "medium",
  3: "heavy",
  4: "bold",
};

const frameAspect: Record<FullSet["intensity"], string> = {
  1: "md:aspect-square",
  2: "md:aspect-set",
  3: "md:aspect-product",
  4: "md:aspect-portrait",
};

export function TierLadder() {
  return (
    <section id="full-sets" className="section scroll-mt-16">
      <div className="section-inner">
        <SectionHeader title="Full sets" />
        <ul className="ladder-grid m-0 list-none p-0">
          {fullSets.map((set) => (
            <li key={set.id} className="flex flex-col">
              <Rule tone="gold" weight={ruleWeight[set.intensity]} />
              <div className="flex items-center gap-4 py-4 md:flex-col md:items-stretch md:gap-3 md:pb-0">
                <div
                  className={`set-thumb relative overflow-hidden bg-cream md:h-auto md:w-full ${frameAspect[set.intensity]}`}
                >
                  <Image
                    src={setPhotoSrc[set.id]}
                    alt={`${set.name} lash result`}
                    fill
                    quality={90}
                    sizes="(min-width: 768px) 33vw, 84px"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-1 md:flex-none">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <p className="font-display text-lead text-ink">
                      {set.name.replace(" Full Set", "")}
                    </p>
                    <p className="font-display text-h3 font-semibold text-ink">
                      {formatPrice(set.price)}
                    </p>
                  </div>
                  <p className="text-small text-ink-soft">{set.whoItsFor}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
