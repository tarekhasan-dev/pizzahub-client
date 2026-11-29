import { Suspense } from "react";
import MenuBrowser from "@/components/menu/MenuBrowser";
import { MenuGridSkeleton } from "@/components/menu/MenuCardSkeleton";
import { getLocations } from "@/lib/menuApi";

export const metadata = {
  title: "Browse Menu | PizzaHub",
  description:
    "Browse pizzas, sides and desserts from local pizza shops. Search by name, filter by category and area, and sort by price.",
};

export default async function MenuPage() {
  const locations = await getLocations();

  return (
    <section className="mx-auto max-w-[1216px] px-5 pb-20 pt-10">
      {/* useSearchParams ব্যবহারের জন্য Suspense বাধ্যতামূলক */}
      <Suspense fallback={<MenuGridSkeleton />}>
        <MenuBrowser locations={locations} />
      </Suspense>
    </section>
  );
}