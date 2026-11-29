"use client";

import { useState } from "react";
import { MapPin, Store, Copy, Check, CalendarDays } from "lucide-react";
import StatusBadge from "./StatusBadge";
import ItemActions from "./ItemActions";

const TOP_BAR = {
  pending: "bg-[#e0a82e]",
  approved: "bg-[#1f7a3d]",
  rejected: "bg-[#c8201e]",
};

export default function MenuItemCard({ item, busy, onApprove, onReject, onDelete }) {
  const [copied, setCopied] = useState(false);

  const copyVendor = async () => {
    try {
      await navigator.clipboard.writeText(item.vendorId);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard বন্ধ থাকলে কিছু হবে না */
    }
  };

  const vendorShort =
    item.vendorId.length > 14
      ? `${item.vendorId.slice(0, 6)}…${item.vendorId.slice(-6)}`
      : item.vendorId;

  const date = item.createdAt
    ? new Date(item.createdAt).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "";

  return (
    <article className="group flex flex-col overflow-hidden rounded-[22px] border border-[#e6e2d8] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className={`h-1 ${TOP_BAR[item.status] || TOP_BAR.pending}`} />

      <div className="relative h-52 overflow-hidden bg-gradient-to-br from-[#f2c869] to-[#c27a2c]">
        {item.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={item.image}
            alt={item.name}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="grid h-full place-items-center text-6xl">🍕</div>
        )}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/50 to-transparent" />

        <div className="absolute right-3 top-3">
          <StatusBadge status={item.status} />
        </div>
        <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#1a1a1a] backdrop-blur">
          {item.category}
        </span>
        <span className="font-display absolute bottom-3 right-3 rounded-xl bg-[#c8201e] px-3 py-1 text-xl text-white shadow-lg">
          ৳{item.price.toLocaleString()}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3.5 p-5">
        <h3 className="text-lg font-bold leading-snug">{item.name}</h3>

        {item.description && (
          <p className="line-clamp-2 text-[13px] leading-relaxed text-[#6b6b63]">
            {item.description}
          </p>
        )}

        <ul className="space-y-2 rounded-xl bg-[#faf7f2] p-3 text-xs text-[#6b6b63]">
          <li className="flex items-center gap-2">
            <MapPin size={14} className="shrink-0 text-[#c8201e]" />
            <span className="font-semibold text-[#1a1a1a]">{item.location}</span>
          </li>
          <li className="flex items-center gap-2">
            <Store size={14} className="shrink-0 text-[#c8201e]" />
            <span className="font-mono text-[#1a1a1a]" title={item.vendorId}>
              {vendorShort}
            </span>
            <button
              onClick={copyVendor}
              aria-label="Copy vendor ID"
              className="ml-auto rounded-md p-1 text-[#9a978c] transition hover:bg-white hover:text-[#1a1a1a]"
            >
              {copied ? <Check size={13} className="text-[#1f7a3d]" /> : <Copy size={13} />}
            </button>
          </li>
          {date && (
            <li className="flex items-center gap-2">
              <CalendarDays size={14} className="shrink-0 text-[#c8201e]" />
              Submitted {date}
            </li>
          )}
        </ul>

        <ItemActions
          status={item.status}
          busy={busy}
          onApprove={onApprove}
          onReject={onReject}
          onDelete={onDelete}
        />
      </div>
    </article>
  );
}