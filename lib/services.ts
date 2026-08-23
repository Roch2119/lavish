export type FullSet = {
  id: string;
  name: string;
  price: number;
  intensity: 1 | 2 | 3 | 4;
  whoItsFor: string;
};

export type Fill = {
  id: string;
  name: string;
  price: number;
};

export type BookableService = {
  id: string;
  name: string;
  price: number;
  kind: "full-set" | "fill" | "removal";
};

export const fullSets: FullSet[] = [
  {
    id: "hybrid",
    name: "Hybrid Full Set",
    price: 120,
    intensity: 1,
    whoItsFor: "Most natural.",
  },
  {
    id: "wet",
    name: "Wet Full Set",
    price: 130,
    intensity: 2,
    whoItsFor: "A step more defined than hybrid.",
  },
  {
    id: "volume",
    name: "Volume Full Set",
    price: 140,
    intensity: 3,
    whoItsFor: "Fuller than wet.",
  },
  {
    id: "mega",
    name: "Mega Full Set",
    price: 155,
    intensity: 4,
    whoItsFor: "Most dramatic.",
  },
];

export const fills: Fill[] = [
  { id: "hybrid-2-week", name: "Hybrid 2-week fill", price: 85 },
  { id: "wet-2-week", name: "Wet 2-week fill", price: 85 },
  { id: "volume-2-week", name: "Volume 2-week fill", price: 85 },
  { id: "mega-2-week", name: "Mega 2-week fill", price: 95 },
  { id: "3-week", name: "3-week fill", price: 105 },
  { id: "mini-weekly", name: "Mini fill weekly", price: 65 },
];

export const removal: Fill = {
  id: "removal",
  name: "Lash removal",
  price: 25,
};

export const bookableServices: BookableService[] = [
  ...fullSets.map((set) => ({
    id: set.id,
    name: set.name,
    price: set.price,
    kind: "full-set" as const,
  })),
  ...fills.map((fill) => ({
    id: fill.id,
    name: fill.name,
    price: fill.price,
    kind: "fill" as const,
  })),
  { id: removal.id, name: removal.name, price: removal.price, kind: "removal" },
];

export function getBookableService(id: string): BookableService | undefined {
  return bookableServices.find((service) => service.id === id);
}
