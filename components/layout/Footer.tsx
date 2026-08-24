import Image from "next/image";
import Link from "next/link";
import { Rule } from "@/components/ui/Rule";
import { studioHours } from "@/lib/hours";
import { site } from "@/lib/site";

const footerLinks = [
  { href: "/products", label: "Products" },
  { href: "/#policies", label: "Policies" },
] as const;

export function Footer() {
  return (
    <footer className="bg-cream-deep">
      <Rule tone="gold" weight="hairline" />
      <div className="section">
        <div className="section-inner flex flex-col gap-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start md:gap-8">
            <div className="flex flex-col gap-4 md:col-span-5">
              <Link
                href="/"
                className="inline-flex min-h-tap items-center self-start no-underline"
              >
                <Image
                  src="/brand/lavish-logo.png"
                  alt="Lavish x Beauty Co"
                  width={823}
                  height={248}
                  className="h-9 w-auto md:h-10"
                />
              </Link>
              <p className="text-body text-ink-soft">{site.tagline}</p>
              <p className="text-small text-ink-soft">
                Lash studio · Retail pickup · {site.city}
              </p>
              <p className="text-caption text-ink-soft">
                Pay in person at pickup — no shipping.
              </p>
            </div>

            <div className="flex flex-col gap-6 md:col-span-7">
              <nav aria-label="Footer">
                <ul className="m-0 flex list-none flex-wrap gap-x-6 gap-y-2 p-0">
                  {footerLinks.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="inline-flex min-h-tap items-center text-small font-medium text-ink no-underline"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <div>
                <p className="text-body text-ink">{studioHours.summary}</p>
                <p className="text-body text-ink">{studioHours.closedSummary}</p>
                {studioHours.confirmed ? null : (
                  <p className="mt-2 text-caption text-ink-soft">
                    Hours awaiting confirmation.
                  </p>
                )}
              </div>

              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-tap items-center self-start border-b border-line text-lead text-ink no-underline"
              >
                {site.handle}
                <span className="sr-only">
                  {" "}
                  (Instagram, opens in a new tab)
                </span>
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-4 border-t border-line pt-8 md:flex-row md:items-center md:justify-between">
            <p className="text-caption text-ink-soft">
              © {new Date().getFullYear()} {site.name}
            </p>
            <Link href="/#booking" className="btn w-fit">
              Book
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
