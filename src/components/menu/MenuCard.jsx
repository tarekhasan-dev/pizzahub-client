import Link from "next/link";
import { MapPin, Store } from "lucide-react";
import SafeImage from "@/components/shared/SafeImage";
import PremiumBadge from "@/components/shared/PremiumBadge";

export default function MenuCard({ item }) {
  const { _id, itemName, category, price, location, images, vendor } = item;

  return (
    <article className="group relative mt-3.5 flex h-full flex-col rounded-[1.4rem] border border-line bg-white p-3.5 shadow-[0_10px_24px_-16px_rgba(0,0,0,0.25)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_34px_-18px_rgba(0,0,0,0.35)]">
      {/* Floating price badge */}
      <div
        className="absolute -left-2 -top-3.5 z-10 flex -rotate-[4deg] items-center gap-1.5 rounded-xl bg-[#4a4846] py-1 pl-1.5 pr-3 font-display text-base tracking-wide text-white shadow-md"
        aria-label={`Price ${price} taka`}
      >
        <span className="grid h-5 w-5 place-items-center rounded-full bg-tomato text-[11px]">
          ৳
        </span>
        {Number(price).toLocaleString("en-US")}
      </div>

      {/* Image scene */}
      <div className="relative h-40 shrink-0 overflow-hidden rounded-2xl bg-cream-deep">
        <SafeImage
          src={images?.[0]}
          alt={itemName}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="pointer-events-none absolute inset-0 bg-linear-to-b from-black/25 via-transparent to-black/20" />

        <h3
          title={itemName}
          className="absolute inset-x-3.5 top-2 truncate rounded-lg bg-white px-2 py-1 text-center font-display text-xs uppercase tracking-wide text-ink"
        >
          {itemName}
        </h3>

        <span className="absolute bottom-2 right-2 max-w-[70%] truncate rounded-md bg-ink px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-white">
          {category}
        </span>

        {/* Premium না থাকলে কিছুই দেখায় না, কার্ডের উচ্চতা বদলায় না */}
        {vendor?.isPremium && (
          <div className="absolute bottom-2 left-2">
            <PremiumBadge />
          </div>
        )}
      </div>

      {/* Location + vendor */}
      <ul className="mt-4 flex flex-1 flex-col justify-center gap-2 rounded-xl bg-[#e6e9df] p-2.5 text-[12px] font-semibold text-ink">
        <li className="flex items-center gap-2">
          <span className="grid h-6.5 w-6.5 shrink-0 place-items-center rounded-lg bg-white">
            <MapPin size={13} className="text-tomato" aria-hidden="true" />
          </span>
          <span className="truncate" title={location}>
            {location}
          </span>
        </li>
        <li className="flex items-center gap-2">
          <span className="grid h-6.5 w-6.5 shrink-0 place-items-center rounded-lg bg-white">
            <Store size={13} className="text-tomato" aria-hidden="true" />
          </span>
          <span className="truncate" title={vendor?.businessName}>
            {vendor?.businessName}
          </span>
        </li>
      </ul>

      <Link
        href={`/menu/${_id}`}
        aria-label={`View details of ${itemName}`}
        className="btn-dark focus-ring mt-3 w-full justify-center py-3! text-sm"
      >
        View Details
      </Link>
    </article>
  );
}