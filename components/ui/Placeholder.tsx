import Image from "next/image";

type Aspect = "portrait" | "square" | "product" | "set" | "wide";

const aspectClass: Record<Aspect, string> = {
  portrait: "aspect-portrait",
  square: "aspect-square",
  product: "aspect-product",
  set: "aspect-set",
  wide: "aspect-wide",
};

const aspectSize: Record<Aspect, { width: number; height: number }> = {
  portrait: { width: 900, height: 1200 },
  square: { width: 800, height: 800 },
  product: { width: 800, height: 1000 },
  set: { width: 833, height: 1000 },
  wide: { width: 1320, height: 1056 },
};

export function Placeholder({
  label,
  aspect,
  src,
  alt,
  priority = false,
  sizes = "100vw",
  bordered = true,
  fit = "cover",
  /** When false, avoid absolute `fill` (needed inside horizontal carousels). */
  positioned = true,
  className = "",
}: {
  label: string;
  aspect: Aspect;
  src?: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
  bordered?: boolean;
  fit?: "cover" | "contain";
  positioned?: boolean;
  className?: string;
}) {
  const border = bordered ? "border border-line" : "";
  const objectFit = fit === "contain" ? "object-contain" : "object-cover";
  const unoptimized = Boolean(src?.endsWith(".avif"));

  if (src) {
    if (!positioned) {
      const dim = aspectSize[aspect];
      return (
        <div
          className={`overflow-hidden bg-cream ${aspectClass[aspect]} ${border} ${className}`}
        >
          <Image
            src={src}
            alt={alt}
            width={dim.width}
            height={dim.height}
            sizes={sizes}
            quality={90}
            unoptimized={unoptimized}
            className={`h-full w-full ${objectFit}`}
            priority={priority}
          />
        </div>
      );
    }

    return (
      <div
        className={`relative overflow-hidden bg-cream ${aspectClass[aspect]} ${border} ${className}`}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          quality={90}
          unoptimized={unoptimized}
          className={objectFit}
          priority={priority}
        />
      </div>
    );
  }

  return (
    <div
      className={`flex items-center justify-center bg-cream-deep px-4 text-center text-caption text-ink-soft ${aspectClass[aspect]} ${border} ${className}`}
    >
      {label}
    </div>
  );
}
