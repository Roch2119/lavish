import { studioHours } from "@/lib/hours";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-line bg-cream-deep">
      <div className="section">
        <div className="section-inner flex flex-col gap-8">
          <div>
            <p className="font-display text-h3 font-semibold tracking-wordmark text-ink">
              LAVISH
            </p>
            <div className="mt-4 flex flex-col gap-4 md:flex-row md:gap-6">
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
              <p className="text-body text-ink-soft md:border-l md:border-line md:pl-6">
                {site.city}
              </p>
              <div className="md:border-l md:border-line md:pl-6">
                <p className="text-body text-ink">{studioHours.summary}</p>
                <p className="text-body text-ink">
                  {studioHours.closedSummary}
                </p>
                {studioHours.confirmed ? null : (
                  <p className="mt-2 text-caption text-ink-soft">
                    Hours awaiting confirmation.
                  </p>
                )}
              </div>
            </div>
          </div>

          <div>
            <p className="text-small font-medium text-ink">Contact</p>
            <p className="mt-2 max-w-prose text-body text-ink-soft">
              Questions before you request a time? Message{" "}
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 text-ink no-underline"
              >
                <span className="border-b border-line">{site.handle}</span>
                <span className="sr-only">
                  {" "}
                  (Instagram, opens in a new tab)
                </span>
              </a>{" "}
              on Instagram.
            </p>
          </div>

          <p className="text-caption text-ink-soft">
            © {new Date().getFullYear()} {site.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
