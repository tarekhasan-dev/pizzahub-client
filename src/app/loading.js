import { Pizza } from "lucide-react";

export default function Loading() {
  return (
    <div
      role="status"
      className="flex min-h-[50vh] flex-col items-center justify-center gap-3 text-ink-soft"
    >
      <Pizza size={40} className="animate-spin text-tomato" aria-hidden="true" />
      <span className="text-sm font-semibold">Loading...</span>
    </div>
  );
}