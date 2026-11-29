import { Check, X, Trash2, Loader2 } from "lucide-react";

export default function ItemActions({ status, busy, onApprove, onReject, onDelete }) {
  const base =
    "inline-flex items-center gap-1.5 rounded-[10px] px-4 py-2 text-[13px] font-semibold transition active:scale-95 disabled:opacity-50";
  return (
    <div className="mt-auto flex items-center gap-2 border-t border-dashed border-[#e6e2d8] pt-4">
      {busy && <Loader2 size={16} className="animate-spin text-[#6b6b63]" />}
      {status !== "approved" && (
        <button onClick={onApprove} disabled={busy} className={`${base} bg-[#1f7a3d] text-white hover:bg-[#186330]`}>
          <Check size={15} /> Approve
        </button>
      )}
      {status !== "rejected" && (
        <button onClick={onReject} disabled={busy} className={`${base} bg-[#c8201e] text-white hover:bg-[#a81a18]`}>
          <X size={15} /> Reject
        </button>
      )}
      <button
        onClick={onDelete}
        disabled={busy}
        aria-label="Delete item"
        className={`${base} ml-auto border border-[#e6e2d8] text-[#6b6b63] hover:border-[#c8201e] hover:bg-[#fbdcdc] hover:text-[#c8201e]`}
      >
        <Trash2 size={15} /> Delete
      </button>
    </div>
  );
}