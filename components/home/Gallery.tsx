"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";
import { Placeholder } from "@/components/ui/Placeholder";
import { SectionHeader } from "@/components/ui/SectionHeader";

const tiles = [
  {
    id: "hybrid",
    caption: "Hybrid set",
    label: "gallery — hybrid set — 1:1",
    src: "/images/set-hybrid.png",
  },
  {
    id: "wet",
    caption: "Wet set",
    label: "gallery — wet set — 1:1",
    src: "/images/set-wet.png",
  },
  {
    id: "volume",
    caption: "Volume set",
    label: "gallery — volume set — 1:1",
    src: "/images/set-volume.png",
  },
  {
    id: "mega",
    caption: "Mega set",
    label: "gallery — mega set — 1:1",
    src: "/images/set-mega.png",
  },
];

export function Gallery() {
  const scrollerRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);

  const syncActive = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const cards = [...el.querySelectorAll<HTMLElement>("[data-work-card]")];
    if (cards.length === 0) return;
    const mid = el.scrollLeft + el.clientWidth / 2;
    let best = 0;
    let bestDist = Infinity;
    cards.forEach((card, i) => {
      const center = card.offsetLeft + card.offsetWidth / 2;
      const dist = Math.abs(center - mid);
      if (dist < bestDist) {
        bestDist = dist;
        best = i;
      }
    });
    setActive(best);
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    syncActive();
    el.addEventListener("scroll", syncActive, { passive: true });
    window.addEventListener("resize", syncActive);
    return () => {
      el.removeEventListener("scroll", syncActive);
      window.removeEventListener("resize", syncActive);
    };
  }, [syncActive]);

  const goTo = (i: number) => {
    const el = scrollerRef.current;
    const card = el?.querySelectorAll<HTMLElement>("[data-work-card]")[i];
    if (!el || !card) return;
    const left = card.offsetLeft - (el.clientWidth - card.offsetWidth) / 2;
    el.scrollTo({ left, behavior: "smooth" });
  };

  return (
    <section
      id="work"
      className="section max-w-full scroll-mt-16 overflow-x-clip"
    >
      <div className="section-inner">
        <SectionHeader title="Work" />
      </div>

      <div className="h-scroll-wrap">
        <ul
          ref={scrollerRef}
          className="h-scroll gap-4 snap-x snap-mandatory px-4 pb-2 md:gap-6 md:px-8"
          aria-label="Lash work gallery"
        >
          {tiles.map((tile) => (
            <li
              key={tile.id}
              data-work-card
              className="w-[min(78%,20rem)] shrink-0 snap-center md:w-[min(28rem,42%)]"
            >
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-tap flex-col gap-3 text-ink no-underline"
              >
                <Placeholder
                  label={tile.label}
                  aspect="square"
                  src={tile.src}
                  alt=""
                  sizes="(min-width: 768px) 448px, 78vw"
                  positioned={false}
                />
                <span className="text-caption text-ink-soft">
                  {tile.caption}
                  <span className="sr-only">
                    {" "}
                    (Instagram, opens in a new tab)
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="section-inner mt-6">
        <div
          className="flex items-center justify-center gap-2"
          role="group"
          aria-label="Work slides"
        >
          {tiles.map((tile, i) => (
            <button
              key={tile.id}
              type="button"
              className={`min-h-tap min-w-tap inline-flex items-center justify-center transition-opacity duration-200 ${
                i === active ? "opacity-100" : "opacity-40"
              }`}
              aria-label={`Show ${tile.caption}`}
              aria-current={i === active ? "true" : undefined}
              onClick={() => goTo(i)}
            >
              <span
                className={`block h-2 w-2 rounded-full bg-ink transition-transform duration-200 ${
                  i === active ? "scale-125" : "scale-100"
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
