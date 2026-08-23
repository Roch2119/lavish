import { About } from "@/components/home/About";
import { BookingSection } from "@/components/home/BookingSection";
import { FillsTable } from "@/components/home/FillsTable";
import { Gallery } from "@/components/home/Gallery";
import { Hero } from "@/components/home/Hero";
import { Policies } from "@/components/home/Policies";
import { ProductTeaser } from "@/components/home/ProductTeaser";
import { TierLadder } from "@/components/home/TierLadder";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ booking?: string }>;
}) {
  const params = await searchParams;

  return (
    <main id="main">
      <Hero />
      <TierLadder />
      <FillsTable />
      <Gallery />
      <About />
      <ProductTeaser />
      <Policies />
      <BookingSection sent={params.booking === "sent"} />
    </main>
  );
}
