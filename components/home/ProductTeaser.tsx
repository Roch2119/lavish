import Link from "next/link";
import { formatPrice, formatVariantCount } from "@/lib/format";
import { productVariantLabel, teaserProducts } from "@/lib/products";
import { Placeholder } from "@/components/ui/Placeholder";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function ProductTeaser() {
  const [featured, ...sidekicks] = teaserProducts;
  const featuredHasDetail = Boolean(featured.image || featured.description);
  const featuredHref = featuredHasDetail
    ? `/products/${featured.id}`
    : "/products";
  const featuredLabel = productVariantLabel(featured);

  return (
    <section id="products" className="section scroll-mt-16">
      <div className="section-inner">
        <SectionHeader title="Pickup" />
        <p className="mb-8 text-body text-ink-soft">
          Reserve for studio pickup — pay in person. No shipping.
        </p>

        <div className="mb-8 grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-6 md:items-end">
          <Link
            href={featuredHref}
            className="flex flex-col gap-3 no-underline md:col-span-7"
          >
            <Placeholder
              label={`product — ${featured.name.toLowerCase()} — 4:5`}
              aspect={featured.imageAspect ?? "product"}
              src={featured.image}
              alt={featured.image ? featured.name : ""}
              sizes="(min-width: 768px) 640px, 100vw"
              fit={featured.image ? "contain" : "cover"}
            />
            <p className="font-display text-h3 font-semibold text-ink">
              {featured.name}
            </p>
            <p className="font-display text-lead text-ink">
              {formatPrice(featured.price)}
            </p>
            {featured.shades?.length ? (
              <p className="whitespace-nowrap text-small text-ink-soft">
                {formatVariantCount(featured.shades.length, featuredLabel)}
              </p>
            ) : null}
          </Link>

          <ul
            className={`m-0 grid list-none gap-4 p-0 md:col-span-5 md:grid-cols-1 md:gap-6 ${
              sidekicks.length > 1 ? "grid-cols-2" : "grid-cols-1"
            }`}
          >
            {sidekicks.map((product) => {
              const hasDetail = Boolean(product.image || product.description);
              const content = (
                <>
                  <Placeholder
                    label={`product — ${product.name.toLowerCase()} — 4:5`}
                    aspect={product.imageAspect ?? "product"}
                    src={product.image}
                    alt={product.image ? product.name : ""}
                    sizes="(min-width: 768px) 280px, 45vw"
                    fit={product.image ? "contain" : "cover"}
                  />
                  <p className="font-display text-lead text-ink">
                    {product.name}
                  </p>
                  <p className="font-display text-lead text-ink">
                    {formatPrice(product.price)}
                  </p>
                  {product.shades?.length ? (
                    <p className="whitespace-nowrap text-small text-ink-soft">
                      {formatVariantCount(
                        product.shades.length,
                        productVariantLabel(product),
                      )}
                    </p>
                  ) : null}
                </>
              );

              return (
                <li key={product.id} className="flex flex-col gap-2">
                  {hasDetail ? (
                    <Link
                      href={`/products/${product.id}`}
                      className="flex flex-col gap-2 no-underline"
                    >
                      {content}
                    </Link>
                  ) : (
                    content
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <Link href="/products" className="btn-secondary btn">
          View all products
        </Link>
      </div>
    </section>
  );
}
