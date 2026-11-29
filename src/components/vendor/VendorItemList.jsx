import { Pencil, Trash2 } from "lucide-react";
import SafeImage from "@/components/shared/SafeImage";
import { formatPrice, statusClass } from "@/constants/vendorUi";

export default function VendorItemList({ items, onEdit, onDelete }) {
  return (
    <div className="flex flex-col gap-2.5">
      {items.map((item) => {
        const status = item.status || "pending";
        return (
          <div
            key={item._id}
            className="flex items-center gap-3 rounded-2xl border border-line bg-card px-4 py-3"
          >
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-cream-deep">
              <SafeImage
                src={item.images?.[0]}
                alt={item.itemName}
                fill
                sizes="56px"
                className="object-cover"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate font-bold text-foreground">{item.itemName}</p>
              <p className="truncate text-[13px] text-ink-soft">
                {item.category} · {item.location}
              </p>
            </div>
            <span
              className={`hidden rounded-full px-3 py-1 text-[12px] font-bold capitalize sm:inline ${statusClass(status)}`}
            >
              {status}
            </span>
            <strong className="hidden text-foreground sm:inline">{formatPrice(item.price)}</strong>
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
        );
      })}
    </div>
  );
}