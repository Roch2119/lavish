import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/format";
import { fullSets } from "@/lib/services";
import { site } from "@/lib/site";

const HERO_IMAGE = "/images/about/skye-full.png";

const lowestFullSet = Math.min(...fullSets.map((set) => set.price));

export function Hero() {
  return (
    <section
      id="home"
      className="hero-mobile md:mt-0 md:h-auto md:overflow-visible"
    >
      <div className="section-inner px-4 md:grid md:grid-cols-12 md:items-center md:gap-8 md:px-8 md:py-24">
        <div className="absolute inset-0 bg-cream md:relative md:inset-auto md:col-span-5 md:col-start-8 md:row-start-1 md:aspect-portrait">
          <Image
            src={HERO_IMAGE}
            alt="Skye, lash artist at Lavish x Beauty Co in Fresno, standing in a cream suit."
            fill
            preload
            quality={90}
            sizes="(min-width: 768px) 40vw, 100vw"
            className="hero-portrait object-cover"
          />
        </div>

        <div className="absolute inset-x-0 bottom-0 flex flex-col items-start bg-cream px-4 pb-8 pt-6 md:static md:col-span-6 md:col-start-1 md:row-start-1 md:bg-transparent md:p-0">
          <h1 className="hero-rise">
            <Image
              src="/brand/lavish-logo.png"
              alt=""
              width={823}
              height={248}
              loading="eager"
              quality={90}
              sizes="(min-width: 768px) 320px, 212px"
              className="h-16 w-auto md:h-24"
            />
            <span className="sr-only">{site.name}</span>
          </h1>

          <p className="hero-kicker hero-rise hero-rise-2 mt-6 text-caption font-medium uppercase text-ink-soft">
            Lash extensions · {site.city}
          </p>

          <p className="hero-rise hero-rise-3 mt-3 font-display text-h3 text-ink md:text-h2">
            Full sets from{" "}
            <span className="font-semibold">{formatPrice(lowestFullSet)}</span>
          </p>

          <Link
            href="/#booking"
            className="hero-rise hero-rise-4 btn mt-8 w-full md:w-auto"
          >
            Request a time
          </Link>
        </div>
      </div>
    </section>
  );
}
