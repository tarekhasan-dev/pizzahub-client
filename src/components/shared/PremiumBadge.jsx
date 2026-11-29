import { Crown } from "lucide-react";

export default function PremiumBadge({ className = "" }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-800 ${className}`}
    >
      <Crown size={12} aria-hidden="true" />
      Premium
    </span>
  );
}