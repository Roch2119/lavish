import Image from "next/image";
import { site } from "@/lib/site";
import { SectionHeader } from "@/components/ui/SectionHeader";

const tiles = [
  { id: "hybrid", alt: "Hybrid lash set", src: "/images/set-hybrid.png" },
  { id: "wet", alt: "Wet lash set", src: "/images/set-wet.png" },
  { id: "volume", alt: "Volume lash set", src: "/images/set-volume.png" },
  { id: "mega", alt: "Mega lash set", src: "/images/set-mega.png" },
];

export function Gallery() {
  return (
    <section id="work" className="section scroll-mt-16">
      <div className="section-inner">
        <SectionHeader title="Work" />
      </div>

      <ul className="-mx-4 grid list-none grid-cols-4 gap-1 p-0 md:-mx-8">
        {tiles.map((tile) => (
          <li key={tile.id} className="relative aspect-square overflow-hidden">
            <Image
              src={tile.src}
              alt={tile.alt}
              fill
              quality={90}
              sizes="25vw"
              className="object-cover"
            />
          </li>
        ))}
      </ul>

      <div className="section-inner mt-6">
        <a
          href={site.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-tap items-center border-b border-line text-small text-ink no-underline"
        >
          More on {site.handle}
          <span className="sr-only"> (Instagram, opens in a new tab)</span>
        </a>
      </div>
    </section>
  );
}
