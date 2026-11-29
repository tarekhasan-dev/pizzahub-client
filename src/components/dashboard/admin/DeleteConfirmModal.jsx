"use client";

import { useEffect } from "react";
import { AlertTriangle, Loader2 } from "lucide-react";

export default function DeleteConfirmModal({ item, busy, onCancel, onConfirm }) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e) => e.key === "Escape" && onCancel();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [item, onCancel]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-5 backdrop-blur-sm"
      onClick={onCancel}
    >
      <div
        role="dialog"
        aria-modal="true"
        className="w-full max-w-sm rounded-3xl bg-white p-7 text-center shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-[#fbdcdc] text-[#c8201e]">
          <AlertTriangle size={26} />
        </div>
        <h3 className="mb-2 text-lg font-bold">Delete this item?</h3>
        <p className="mb-6 text-[13px] leading-relaxed text-[#6b6b63]">
          &quot;{item.name}&quot; will be removed permanently. This can&apos;t be undone.
        </p>
        <div className="flex gap-2">
          <button
            onClick={onCancel}
            className="flex-1 rounded-xl border border-[#e6e2d8] px-4 py-2.5 text-[13px] font-semibold text-[#6b6b63] transition hover:bg-[#faf7f2]"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={busy}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#c8201e] px-4 py-2.5 text-[13px] font-semibold text-white transition hover:bg-[#a81a18] disabled:opacity-60"
          >
            {busy && <Loader2 size={14} className="animate-spin" />}
            {busy ? "Deleting" : "Delete item"}
          </button>
        </div>
      </div>
    </div>
  );
}