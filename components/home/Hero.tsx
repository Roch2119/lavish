import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

const HERO_IMAGE = "/images/about/skye-full.png";

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-svh overflow-hidden"
    >
      <div className="absolute inset-0 bg-cream">
        <Image
          src={HERO_IMAGE}
          alt="Skye, lash artist at Lavish x Beauty Co in Fresno, standing in a cream suit."
          fill
          priority
          loading="eager"
          quality={90}
          sizes="100vw"
          className="object-cover object-bottom md:object-[center_88%]"
        />
      </div>

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[42%] bg-gradient-to-t from-cream from-50% via-cream/80 to-transparent md:h-[48%]"
        aria-hidden="true"
      />

      <div className="relative z-10 flex min-h-svh flex-col items-center justify-end px-4 pb-[clamp(3rem,12vh,6rem)] pt-24 text-center md:px-8 md:pb-[clamp(3.5rem,14vh,7rem)]">
        <div className="hero-rise flex w-full max-w-md flex-col items-center">
          <h1 className="flex flex-col items-center text-ink">
            <span className="font-display text-[clamp(3rem,14vw,5rem)] font-semibold tracking-wordmark">
              LAVISH
            </span>
            <span className="mt-3 flex items-center gap-3" aria-hidden="true">
              <span className="block h-px w-8 bg-ink md:w-10" />
              <span className="font-display text-lead font-normal italic">
                x beauty co.
              </span>
              <span className="block h-px w-8 bg-ink md:w-10" />
            </span>
            <span className="sr-only"> x Beauty Co</span>
          </h1>
          <p className="hero-rise hero-rise-2 mt-5 text-lead text-ink">
            {site.tagline}
          </p>
          <div className="hero-rise hero-rise-3 mt-8 flex w-full max-w-xs flex-col items-center gap-4">
            <p className="text-small text-ink-soft">{site.city}</p>
            <Link href="/#booking" className="btn btn-gold w-full">
              Request a time
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
