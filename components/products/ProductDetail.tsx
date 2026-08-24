"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { formatPrice } from "@/lib/format";
import {
  resolveShade,
  productVariantLabel,
  type Product,
  type ProductShade,
} from "@/lib/products";
import { BookingForm } from "@/components/booking/BookingForm";
import { Placeholder } from "@/components/ui/Placeholder";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function ProductDetail({
  product,
  initialShadeId,
}: {
  product: Product;
  initialShadeId?: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const shades = product.shades ?? [];
  const variantLabel = productVariantLabel(product);

  const shadeParam = searchParams.get("shade") ?? initialShadeId;
  const shade = resolveShade(product, shadeParam);

  const selectShade = useCallback(
    (next: ProductShade) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set("shade", next.id);
      router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [pathname, router, searchParams],
  );

  // Match listing/teaser imagery until the visitor picks a duo/shade.
  const heroSrc =
    shadeParam && shade?.image
      ? shade.image
      : (product.image ?? shade?.image);
  const heroAlt =
    shadeParam && shade
      ? `${product.name}, ${variantLabel.toLowerCase()} ${shade.code}`
      : product.name;

  const gallery = product.gallery?.filter((image) => image.src !== heroSrc);

  const productCopy = (
    <>
      {product.headline ? (
        <p className="text-small font-medium uppercase tracking-[0.08em] text-ink-soft">
          {product.headline}
        </p>
      ) : null}

      <h1 className="font-display text-h2 font-semibold text-ink">
        {product.name}
      </h1>

      <div className="flex flex-col gap-1">
        <p className="font-display text-lead text-ink">
          {formatPrice(product.price)}
        </p>
        {product.size ? (
          <p className="text-small text-ink-soft">{product.size}</p>
        ) : null}
      </div>

      {product.description ? (
        <p className="text-body text-ink-soft">{product.description}</p>
      ) : null}

      {shades.length > 0 ? (
        <div>
          <p className="mb-4 text-small font-medium text-ink">
            {shadeParam && shade
              ? `${variantLabel} ${shade.code}`
              : `Choose a ${variantLabel.toLowerCase()}`}
          </p>
          <ul
            className="m-0 flex list-none flex-wrap gap-3 p-0"
            role="listbox"
            aria-label={`Choose a ${variantLabel.toLowerCase()}`}
          >
            {shades.map((option) => {
              const selected = Boolean(
                shadeParam && shade && option.id === shade.id,
              );
              return (
                <li key={option.id}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={selected}
                    aria-label={`${variantLabel} ${option.code}`}
                    onClick={() => selectShade(option)}
                    className={`flex min-h-tap min-w-tap flex-col items-center justify-center gap-2 border bg-transparent px-2 py-2 transition-colors duration-200 ${
                      selected ? "border-gold" : "border-transparent"
                    }`}
                  >
                    <span
                      className={`block size-8 rounded-full border ${
                        selected ? "border-gold" : "border-line"
                      }`}
                      style={{ backgroundColor: option.swatch }}
                      aria-hidden
                    />
                    <span className="text-center font-display text-caption text-ink">
                      {option.code}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          {shadeParam && shade?.description ? (
            <p className="mt-4 text-body text-ink-soft">{shade.description}</p>
          ) : null}
        </div>
      ) : null}

      {product.highlights?.length ? (
        <ul className="m-0 flex list-none flex-col gap-2 border-t border-line p-0 pt-6">
          {product.highlights.map((highlight) => (
            <li key={highlight} className="text-small text-ink">
              {highlight}
            </li>
          ))}
        </ul>
      ) : null}

      <a href="#reserve" className="btn w-fit">
        {shadeParam && shade
          ? `Reserve ${shade.code} for pickup`
          : "Reserve for pickup"}
      </a>
    </>
  );

  return (
    <>
      <section className="section">
        <div className="section-inner">
          <p className="mb-8">
            <Link
              href="/products"
              className="inline-flex min-h-tap items-center text-small font-medium text-ink"
            >
              Back to products
            </Link>
          </p>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-8 md:items-start">
            <div className="order-1 flex flex-col gap-6 md:order-2 md:col-span-5">
              {productCopy}
            </div>

            <div className="order-2 md:order-1 md:col-span-7">
              <Placeholder
                label={`product — ${product.name.toLowerCase()} — 4:5`}
                aspect={product.imageAspect ?? "product"}
                src={heroSrc}
                alt={heroSrc ? heroAlt : ""}
                sizes="(min-width: 768px) 640px, 100vw"
                fit={heroSrc ? "contain" : "cover"}
                priority
                bordered={product.imageAspect !== "wide"}
                className={
                  product.imageAspect === "wide"
                    ? ""
                    : "aspect-square md:aspect-product"
                }
              />
            </div>
          </div>

          {gallery?.length ? (
            <div className="mt-16 flex flex-col gap-8">
              {gallery.map((image) => (
                <div
                  key={image.src}
                  className={`relative overflow-hidden bg-cream ${
                    product.imageAspect === "wide"
                      ? "aspect-wide"
                      : "aspect-product border border-line"
                  }`}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(min-width: 768px) 1152px, 100vw"
                    quality={90}
                    unoptimized={image.src.endsWith(".avif")}
                    className="object-contain"
                  />
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </section>

      <section id="reserve" className="section scroll-mt-16">
        <div className="section-inner">
          <SectionHeader title="Reserve for pickup" />
          <p className="mb-8 text-body text-ink-soft">
            Send a request and I&apos;ll confirm on Instagram. Pay when you
            collect.
          </p>
          <BookingForm
            intent="product"
            initialProduct={product.id}
            initialShade={shade?.id}
            shade={shade?.id}
            shadeLabel={shade?.code}
            variantLabel={variantLabel}
          />
        </div>
      </section>
    </>
  );
}
