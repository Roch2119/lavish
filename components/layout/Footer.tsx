import { studioHours } from "@/lib/hours";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-cream-deep">
      <div className="section">
        <div className="section-inner flex flex-col gap-12">
          <div>
            <p className="font-display text-h3 font-semibold tracking-wordmark text-ink">
              LAVISH
            </p>
            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-tap items-center text-lead text-ink"
            >
              {site.handle}
              <span className="sr-only"> (Instagram, opens in a new tab)</span>
            </a>
            <p className="mt-2 text-body text-ink-soft">{site.city}</p>
          </div>

          <div>
            <p className="text-small font-medium text-ink">Hours</p>
            <p className="mt-2 text-body text-ink">{studioHours.summary}</p>
            <p className="mt-1 text-body text-ink">{studioHours.closedSummary}</p>
            {studioHours.confirmed ? null : (
              <p className="mt-2 text-caption text-ink-soft">
                Hours awaiting confirmation.
              </p>
            )}
          </div>

          <div>
            <p className="text-small font-medium text-ink">Contact</p>
            <p className="mt-2 max-w-page text-body text-ink-soft">
              Questions before you request a time? Message {site.handle} on
              Instagram.
            </p>
            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex min-h-tap items-center text-body text-ink"
            >
              {site.handle}
              <span className="sr-only"> (Instagram, opens in a new tab)</span>
            </a>
          </div>

          <p className="text-caption text-ink-soft">
            © {new Date().getFullYear()} {site.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
