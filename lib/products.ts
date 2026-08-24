export type ProductAudience = "retail" | "professional";

export type ProductShade = {
  id: string;
  code: string;
  swatch: string;
  image: string;
  description?: string;
};

export type ProductGalleryImage = {
  src: string;
  alt: string;
};

export type Product = {
  id: string;
  name: string;
  price: number;
  audience: ProductAudience;
  headline?: string;
  description?: string;
  size?: string;
  highlights?: readonly string[];
  image?: string;
  /** Defaults to product (4:5). Use wide for landscape lineups. */
  imageAspect?: "product" | "wide";
  gallery?: readonly ProductGalleryImage[];
  /** Label for selectable options — default "Shade" (e.g. "Duo"). */
  variantLabel?: string;
  shades?: readonly ProductShade[];
};

const BRONZER_MASTER = "/images/products/bronzer-duo/master.png";

export const products: Product[] = [
  {
    id: "lip-liner",
    name: "Lip liner",
    price: 7,
    audience: "retail",
    image: "/images/products/lip-liner/lineup.avif",
    imageAspect: "wide",
    gallery: [
      {
        src: "/images/products/lip-liner/lineup.avif",
        alt: "Lavish Beauty Co lip liner pencils in a row, showing the shade at each tip.",
      },
    ],
  },
  {
    id: "lip-butter-balm",
    name: "Lip butter balm",
    price: 15,
    audience: "retail",
    variantLabel: "Shade",
    image: "/images/products/lip-butter-balm/palm.avif",
    gallery: [
      {
        src: "/images/products/lip-butter-balm/palm.avif",
        alt: "Six Lavish Beauty Co lip butter balm shades held in hand.",
      },
    ],
    shades: [
      {
        id: "silk-truffle",
        code: "Silk Truffle",
        swatch: "#b8846f",
        image: "/images/products/lip-butter-balm/silk-truffle.avif",
      },
      {
        id: "honey-veil",
        code: "Honey Veil",
        swatch: "#d4a574",
        image: "/images/products/lip-butter-balm/honey-veil.avif",
      },
      {
        id: "rose-whisper",
        code: "Rose Whisper",
        swatch: "#d9958f",
        image: "/images/products/lip-butter-balm/rose-whisper.avif",
      },
      {
        id: "mocha-melt",
        code: "Mocha Melt",
        swatch: "#9a6b62",
        image: "/images/products/lip-butter-balm/mocha-melt.avif",
      },
      {
        id: "berry-obsession",
        code: "Berry Obsession",
        swatch: "#b05f78",
        image: "/images/products/lip-butter-balm/berry-obsession.avif",
      },
      {
        id: "velvet-temptation",
        code: "Velvet Temptation",
        swatch: "#a85565",
        image: "/images/products/lip-butter-balm/velvet-temptation.avif",
      },
    ],
  },
  {
    id: "bronzer-duo",
    name: "Duo Bronzer Set",
    price: 20,
    audience: "retail",
    headline: "Sculpt · Bronze · Glow",
    description: "3 beautiful duos. Endless ways to glow.",
    variantLabel: "Duo",
    highlights: [
      "Sculpts & defines",
      "Warms & bronzes",
      "Adds a natural glow",
      "Blendable & buildable",
    ],
    image: BRONZER_MASTER,
    gallery: [
      {
        src: BRONZER_MASTER,
        alt: "All three Duo Bronzer Set finishes: Matte Sculpt, Bronze & Glow, and Luminous Bronze",
      },
    ],
    shades: [
      {
        id: "matte-sculpt",
        code: "Matte Sculpt",
        swatch: "#ae6240",
        image: "/images/products/bronzer-duo/matte-sculpt.png",
        description:
          "Perfect for definition and everyday warmth. Build, blend, and sculpt with ease.",
      },
      {
        id: "bronze-glow",
        code: "Bronze & Glow",
        swatch: "#d38b63",
        image: "/images/products/bronzer-duo/bronze-glow.png",
        description:
          "A bronzed base with a radiant glow to highlight your best features. Sun-kissed perfection.",
      },
      {
        id: "luminous-bronze",
        code: "Luminous Bronze",
        swatch: "#c2835a",
        image: "/images/products/bronzer-duo/luminous-bronze.png",
        description:
          "A soft bronze with a luminous glow for a healthy, radiant finish.",
      },
    ],
  },
  {
    id: "concealer",
    name: "High Coverage Liquid Concealer",
    price: 15,
    audience: "retail",
    headline: "Meet Your Match",
    description: "Blends seamlessly. Covers effortlessly. Made to match you.",
    size: "30ml / 1.01 fl oz",
    variantLabel: "Shade",
    highlights: [
      "Full coverage",
      "Long wear",
      "Crease resistant",
      "Lightweight feel",
    ],
    image: "/images/products/concealer/b03.jpg",
    gallery: [
      {
        src: "/images/products/concealer/arm.jpg",
        alt: "Five concealer shades swatched on a forearm, labeled B05 through B03",
      },
      {
        src: "/images/products/concealer/smears.jpg",
        alt: "High Coverage Liquid Concealer texture smears for shades B01 through B05",
      },
    ],
    shades: [
      {
        id: "b01",
        code: "B01",
        swatch: "#f1d4b5",
        image: "/images/products/concealer/b01.jpg",
      },
      {
        id: "b02",
        code: "B02",
        swatch: "#eec9a6",
        image: "/images/products/concealer/b02.jpg",
      },
      {
        id: "b03",
        code: "B03",
        swatch: "#edcaa7",
        image: "/images/products/concealer/b03.jpg",
      },
      {
        id: "b04",
        code: "B04",
        swatch: "#e4b081",
        image: "/images/products/concealer/b04.jpg",
      },
      {
        id: "b05",
        code: "B05",
        swatch: "#d39b68",
        image: "/images/products/concealer/b05.jpg",
      },
    ],
  },
  {
    id: "lash-trays",
    name: "Premium Lash Trays",
    price: 13,
    audience: "professional",
    headline: "Quality you can trust. Results you'll love.",
    description: "Lashes that love you back.",
    size: "13mm",
    highlights: [
      "Soft & lightweight",
      "Easy to fan",
      "Strong retention",
      "Premium quality — high-grade PBT fiber",
    ],
    image: "/images/products/lash-trays/tray.jpg",
  },
  {
    id: "snatched-rapid",
    name: "Snatched Rapid Lash Adhesive",
    price: 45,
    audience: "professional",
    headline: "Lightning fast. Built to last.",
    description: "Stronger retention through every season.",
    size: "5ml",
    highlights: [
      "0.1–0.3 second dry time",
      "Best for summer — heat and humidity",
      "Strong retention",
      "Stable through weather changes",
    ],
    image: "/images/products/snatched-rapid/bottle.avif",
    gallery: [
      {
        src: "/images/products/snatched-rapid/bottle.avif",
        alt: "Snatched Rapid Lash Adhesive bottle with a gold diamond-textured cap.",
      },
    ],
  },
  {
    id: "locked-in",
    name: "Locked In Lash Adhesive",
    price: 35,
    audience: "professional",
    headline: "Lock it in. Lash with confidence.",
    description: "Consistent hold — not affected by temperature or humidity.",
    size: "5ml",
    highlights: [
      "0.5 second dry time",
      "Not affected by temperature or humidity",
      "Fast drying",
      "Low fume levels",
    ],
    image: "/images/products/locked-in/bottle.avif",
    gallery: [
      {
        src: "/images/products/locked-in/bottle.avif",
        alt: "Locked In Lash Adhesive bottle with a black diamond-textured cap.",
      },
    ],
  },
];

export const retailProducts = products.filter(
  (product) => product.audience === "retail",
);

export const professionalProducts = products.filter(
  (product) => product.audience === "professional",
);

const concealer = products.find((product) => product.id === "concealer")!;
const bronzer = products.find((product) => product.id === "bronzer-duo")!;

export const teaserProducts = [concealer, bronzer];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

export function productVariantLabel(product: Product): string {
  return product.variantLabel ?? "Shade";
}

export function getProductShade(
  productId: string,
  shadeId: string,
): ProductShade | undefined {
  const product = getProduct(productId);
  if (!product?.shades) return undefined;
  return product.shades.find(
    (shade) =>
      shade.id === shadeId ||
      shade.code.toLowerCase() === shadeId.toLowerCase(),
  );
}

export function resolveShade(
  product: Product,
  shadeParam?: string | null,
): ProductShade | undefined {
  if (!product.shades?.length) return undefined;
  if (shadeParam) {
    const match = product.shades.find(
      (shade) =>
        shade.id === shadeParam.toLowerCase() ||
        shade.code.toLowerCase() === shadeParam.toLowerCase(),
    );
    if (match) return match;
  }
  return product.shades[0];
}
