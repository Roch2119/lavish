import Link from "next/link";
import { formatPrice, formatVariantCount } from "@/lib/format";
import {
  professionalProducts,
  productVariantLabel,
  retailProducts,
  type Product,
} from "@/lib/products";
import { Placeholder } from "@/components/ui/Placeholder";

function ProductList({ items }: { items: Product[] }) {
  return (
    <ul className="m-0 flex list-none flex-col gap-8 p-0">
      {items.map((product) => {
        const hasShades = Boolean(product.shades?.length);
        const hasDetail = Boolean(product.image || product.description);
        const label = productVariantLabel(product);
        const href = hasDetail
          ? `/products/${product.id}`
          : `/products?reserve=${product.id}#reserve`;
        const cta = hasShades
          ? `View ${label.toLowerCase()}s`
          : hasDetail
            ? "View product"
            : "Reserve for pickup";

        return (
          <li
            key={product.id}
            className="flex flex-col gap-4 border-b border-line pb-8"
          >
            <div className="w-full md:max-w-md">
              <Placeholder
                label={`product — ${product.name.toLowerCase()} — 4:5`}
                aspect={product.imageAspect ?? "product"}
                src={product.image}
                alt={product.image ? product.name : ""}
                sizes="(min-width: 768px) 420px, 60vw"
                fit={product.image ? "contain" : "cover"}
                bordered={product.imageAspect !== "wide"}
              />
            </div>
            <p className="font-display text-lead text-ink">{product.name}</p>
            <p className="font-display text-lead text-ink">
              {formatPrice(product.price)}
            </p>
            {hasShades ? (
              <p className="whitespace-nowrap text-small text-ink-soft">
                {formatVariantCount(product.shades!.length, label)}
              </p>
            ) : product.size ? (
              <p className="text-small text-ink-soft">{product.size}</p>
            ) : null}
            <Link href={href} className="btn w-fit">
              {cta}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function ProductGrid() {
  return (
    <div className="flex flex-col gap-16">
      <div>
        <h2 className="mb-8 font-display text-h3 font-semibold text-ink">
          For clients
        </h2>
        <ProductList items={retailProducts} />
      </div>
      <div>
        <h2 className="mb-8 font-display text-h3 font-semibold text-ink">
          For lash techs
        </h2>
        <ProductList items={professionalProducts} />
      </div>
    </div>
  );
}
