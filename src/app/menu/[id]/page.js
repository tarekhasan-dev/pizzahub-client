
import { notFound } from "next/navigation";
import { fetchMenuItemById } from "@/lib/menuApi";
import SafeImage from "@/components/shared/SafeImage";
import PremiumBadge from "@/components/shared/PremiumBadge";
import { MapPin, Store, ArrowLeft } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Pizza Details | PizzaHub",
};

export default async function MenuDetailsPage({ params }) {
  const { id } = await params;

  let item;

  try {
    item = await fetchMenuItemById(id);
  } catch {
    notFound();
  }

  return (
    <main className="mx-auto max-w-[1100px] px-5 py-12">
      <Link
        href="/menu"
        className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-ink-soft hover:text-tomato"
      >
        <ArrowLeft size={16} />
        Back to Menu
      </Link>

      <div className="grid gap-8 overflow-hidden rounded-[2rem] border border-line bg-white p-5 shadow-sm md:grid-cols-2 md:p-8">
        <div className="relative min-h-[300px] overflow-hidden rounded-2xl bg-cream-deep">
          <SafeImage
            src={item.images?.[0]}
            alt={item.itemName}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col justify-center">
          <div className="mb-4 flex items-center gap-3">
            <span className="rounded-full bg-[#e6e9df] px-3 py-1 text-xs font-bold uppercase text-ink">
              {item.category}
            </span>

            {item.vendor?.isPremium && <PremiumBadge />}
          </div>

          <h1 className="font-display text-3xl font-bold uppercase text-ink sm:text-4xl">
            {item.itemName}
          </h1>

          <p className="mt-4 text-3xl font-bold text-tomato">
            ৳{Number(item.price).toLocaleString("en-US")}
          </p>

          <p className="mt-5 leading-7 text-ink-soft">
            {item.description || "Freshly prepared by our local kitchen."}
          </p>

          <div className="mt-7 space-y-4 rounded-2xl bg-[#e6e9df] p-4">
            <div className="flex items-center gap-3 text-sm font-semibold text-ink">
              <MapPin size={18} className="text-tomato" />
              {item.location}
            </div>

            <div className="flex items-center gap-3 text-sm font-semibold text-ink">
              <Store size={18} className="text-tomato" />
              {item.vendor?.businessName || "Local Pizza Kitchen"}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
