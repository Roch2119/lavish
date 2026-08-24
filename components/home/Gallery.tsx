"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { site } from "@/lib/site";
import { SectionHeader } from "@/components/ui/SectionHeader";

const slides = [
  {
    id: "lash-a",
    caption: "Mega volume",
    alt: "Close-up of a mega volume lash set.",
    src: "/images/work/lash-close-a.jpg",
    crop: "work-lash",
  },
  {
    id: "hybrid",
    caption: "Hybrid set",
    alt: "Hybrid full set on a client.",
    src: "/images/set-hybrid.png",
    crop: "work-set",
  },
  {
    id: "result-a",
    caption: "Volume result",
    alt: "Client wearing a volume lash set, looking toward the camera.",
    src: "/images/work/result-hoodie.png",
    crop: "work-face",
  },
  {
    id: "wet",
    caption: "Wet set",
    alt: "Wet full set on a client.",
    src: "/images/set-wet.png",
    crop: "work-set",
  },
  {
    id: "lash-b",
    caption: "Volume close",
    alt: "Close-up of a volume lash set from the side.",
    src: "/images/work/lash-close-b.jpg",
    crop: "work-lash",
  },
  {
    id: "volume",
    caption: "Volume set",
    alt: "Volume full set on a client.",
    src: "/images/set-volume.png",
    crop: "work-set",
  },
  {
    id: "result-b",
    caption: "Volume result",
    alt: "Client reclining after a volume lash set.",
    src: "/images/work/result-recline.jpg",
    crop: "work-face",
  },
  {
    id: "mega",
    caption: "Mega set",
    alt: "Mega full set on a client.",
    src: "/images/set-mega.png",
    crop: "work-set",
  },
] as const;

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

  const goTo = (index: number) => {
    const el = scrollerRef.current;
    const next = (index + slides.length) % slides.length;
    const card = el?.querySelectorAll<HTMLElement>("[data-work-card]")[next];
    if (!el || !card) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const left = card.offsetLeft - (el.clientWidth - card.offsetWidth) / 2;
    el.scrollTo({ left, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <section
      id="work"
      className="section max-w-full scroll-mt-16 overflow-x-clip bg-cream-deep"
    >
      <div className="section-inner">
        <SectionHeader title="Work" />
      </div>

      <div className="h-scroll-wrap">
        <ul
          ref={scrollerRef}
          className="h-scroll"
          aria-label="Lash work gallery"
        >
          {slides.map((slide) => (
            <li key={slide.id} data-work-card className="work-card">
              <figure className="m-0">
                <div className="work-photo">
                  <Image
                    src={slide.src}
                    alt={slide.alt}
                    width={900}
                    height={1200}
                    quality={90}
                    sizes="(min-width: 768px) 22rem, 17.5rem"
                    className={`h-full w-full object-cover ${slide.crop}`}
                  />
                </div>
                <figcaption className="mt-3 text-caption text-ink-soft">
                  {slide.caption}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>

      <div className="section-inner mt-6">
        <div className="work-controls" role="group" aria-label="Work slides">
          <button
            type="button"
            className="work-nav"
            aria-label="Previous photo"
            onClick={() => goTo(active - 1)}
          >
            <span aria-hidden="true">‹</span>
          </button>
          {slides.map((slide, i) => (
            <button
              key={slide.id}
              type="button"
              className="work-dot-hit"
              aria-label={`Show ${slide.caption}`}
              aria-current={i === active ? "true" : undefined}
              onClick={() => goTo(i)}
            >
              <span
                className={i === active ? "work-dot work-dot-active" : "work-dot"}
              />
            </button>
          ))}
          <button
            type="button"
            className="work-nav"
            aria-label="Next photo"
            onClick={() => goTo(active + 1)}
          >
            <span aria-hidden="true">›</span>
          </button>
        </div>
        <p className="sr-only" aria-live="polite">
          Photo {active + 1} of {slides.length}: {slides[active].caption}
        </p>
        <a
          href={site.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex min-h-tap items-center border-b border-line text-small text-ink no-underline"
        >
          More on {site.handle}
          <span className="sr-only"> (Instagram, opens in a new tab)</span>
        </a>
      </div>
    </section>
  );
}
