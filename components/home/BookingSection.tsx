import { Suspense } from "react";
import { BookingForm } from "@/components/booking/BookingForm";
import { SectionHeader } from "@/components/ui/SectionHeader";

const BOOKING_MODE: "form" | "platform" =
  process.env.NEXT_PUBLIC_BOOKING_MODE === "platform" ? "platform" : "form";

const BOOKING_PLATFORM_URL = process.env.NEXT_PUBLIC_BOOKING_PLATFORM_URL ?? "";

function BookingHeading() {
  return (
    <>
      <SectionHeader title="Request a time" />
      <p className="mb-8 max-w-prose text-body text-ink-soft">
        Send a request and I&apos;ll confirm on Instagram. This does not hold a
        slot.
      </p>
    </>
  );
}

export function BookingSection({
  sent = false,
}: {
  sent?: boolean;
}) {
  return (
    <section id="booking" className="section scroll-mt-16">
      <div className="section-inner">
        {BOOKING_MODE === "platform" ? (
          <>
            <BookingHeading />
            {BOOKING_PLATFORM_URL ? (
              <a
                className="btn"
                href={BOOKING_PLATFORM_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Continue to booking
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : (
              <p className="text-small text-ink-soft">
                [Awaiting client booking platform URL.]
              </p>
            )}
          </>
        ) : (
          <Suspense
            fallback={
              <>
                <BookingHeading />
                <p className="text-body text-ink-soft">Loading request form…</p>
              </>
            }
          >
            <BookingForm
              intent="appointment"
              initialStatus={sent ? "success" : undefined}
              heading={<BookingHeading />}
            />
          </Suspense>
        )}
      </div>
    </section>
  );
}
