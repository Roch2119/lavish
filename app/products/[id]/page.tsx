import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProductDetail } from "@/components/products/ProductDetail";
import { getProduct, products } from "@/lib/products";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) {
    return { title: "Product" };
  }

  return {
    title: product.name,
    description: product.description
      ? `${product.description} Studio pickup in ${site.city}. Pay in person.`
      : `${product.name} — studio pickup in ${site.city}. Pay in person.`,
  };
}

export default async function ProductPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ shade?: string }>;
}) {
  const { id } = await params;
  const { shade } = await searchParams;
  const product = getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <main id="main">
      <Suspense
        fallback={
          <section className="section">
            <div className="section-inner">
              <p className="text-body text-ink-soft">Loading product…</p>
            </div>
          </section>
        }
      >
        <ProductDetail product={product} initialShadeId={shade} />
      </Suspense>
    </main>
  );
}
