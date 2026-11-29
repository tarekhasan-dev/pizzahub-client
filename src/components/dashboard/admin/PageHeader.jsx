import { RefreshCw } from "lucide-react";

export default function PageHeader({ onRefresh, refreshing }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <div className="flex items-center gap-2 text-[11px] font-bold tracking-[1.5px] text-[#c8201e]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#c8201e]" />
          ADMIN PANEL
        </div>
        <h1 className="mb-1 mt-2 text-[34px] font-extrabold leading-tight">Menu Management</h1>
        <p className="text-sm text-[#6b6b63]">
          Review and manage menu items submitted by vendors.
        </p>
      </div>
      <button
        onClick={onRefresh}
        disabled={refreshing}
        className="inline-flex items-center gap-2 rounded-xl bg-[#1a1a1a] px-5 py-3 text-[13px] font-semibold text-white shadow-sm transition hover:bg-black active:scale-95 disabled:opacity-60"
      >
        <RefreshCw size={15} className={refreshing ? "animate-spin" : ""} />
        {refreshing ? "Refreshing" : "Refresh"}
      </button>
    </div>
  );
}