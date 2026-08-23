import { Suspense } from "react";
import { BookingForm } from "@/components/booking/BookingForm";
import { ProductGrid } from "@/components/products/ProductGrid";
import { SectionHeader } from "@/components/ui/SectionHeader";
import Link from "next/link";

export const metadata = {
  title: "Products",
  description:
    "Retail makeup and professional lash supplies for studio pickup in Fresno. Pay in person. No shipping.",
};

export default function ProductsPage() {
  return (
    <main id="main">
      <section className="section">
        <div className="section-inner">
          <p className="mb-8">
            <Link
              href="/#full-sets"
              className="inline-flex min-h-tap items-center text-small font-medium text-ink"
            >
              Back to lash services
            </Link>
          </p>
          <h1 className="mb-4 font-display text-h2 font-semibold text-ink">
            Products
          </h1>
          <p className="mb-4 text-body text-ink-soft">
            Reserve for studio pickup — pay in person. No shipping.
          </p>
          <p className="mb-16 text-caption text-ink-soft">
            [Awaiting client copy — pickup hours and rules.]
          </p>
          <ProductGrid />
        </div>
      </section>
      <section id="reserve" className="section scroll-mt-16">
        <div className="section-inner">
          <SectionHeader title="Reserve for pickup" />
          <p className="mb-8 text-body text-ink-soft">
            Send a request and I&apos;ll confirm on Instagram. Pay when you
            collect.
          </p>
          <Suspense
            fallback={<p className="text-body text-ink-soft">Loading request form…</p>}
          >
            <BookingForm intent="product" />
          </Suspense>
        </div>
      </section>
    </main>
  );
}
