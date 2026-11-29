import { MapPin, Pencil, Trash2 } from "lucide-react";
import SafeImage from "@/components/shared/SafeImage";
import { formatPrice, statusClass } from "@/constants/vendorUi";

export default function VendorItemCard({ item, onEdit, onDelete }) {
  const status = item.status || "pending";

  return (
    <article className="flex flex-col overflow-hidden rounded-[1.4rem] border border-line bg-card shadow-[0_10px_24px_-16px_rgba(0,0,0,0.25)]">
      <div className="relative h-44 bg-cream-deep">
        <SafeImage
          src={item.images?.[0]}
          alt={item.itemName}
          fill
          sizes="(min-width: 1280px) 28vw, (min-width: 640px) 45vw, 100vw"
          className="object-cover"
        />
        <span
          className={`absolute left-0 top-0 rounded-br-lg px-3 py-1 text-[11px] font-bold capitalize ${statusClass(status)}`}
        >
          {status}
        </span>
        <span className="absolute bottom-0 right-0 max-w-[70%] truncate bg-ink px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-background">
          {item.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <p className="flex items-center gap-1.5 text-[12px] font-semibold text-ink-soft">
          <MapPin size={13} className="shrink-0 text-tomato" aria-hidden="true" />
          <span className="truncate">{item.location}</span>
        </p>
        <h3 className="truncate text-lg font-bold text-tomato-dark dark:text-tomato" title={item.itemName}>
          {item.itemName}
        </h3>
        <p className="line-clamp-2 text-[13px] text-ink-soft">{item.description}</p>

        <div className="mt-auto flex items-center justify-between pt-3">
          <strong className="text-xl text-foreground">{formatPrice(item.price)}</strong>
          <span className="flex gap-1">
            <button
              type="button"
              aria-label={`Edit ${item.itemName}`}
              onClick={() => onEdit(item)}
              className="focus-ring rounded-lg p-2 text-ink-soft transition hover:bg-cream-deep hover:text-tomato"
            >
              <Pencil size={16} />
            </button>
            <button
              type="button"
              aria-label={`Delete ${item.itemName}`}
              onClick={() => onDelete(item)}
              className="focus-ring rounded-lg p-2 text-ink-soft transition hover:bg-cream-deep hover:text-tomato"
            >
              <Trash2 size={16} />
            </button>
          </span>
        </div>
      </div>
    </article>
  );
}