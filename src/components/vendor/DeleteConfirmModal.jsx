"use client";

export default function DeleteConfirmModal({ item, busy, onCancel, onConfirm }) {
  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4"
      onClick={onCancel}
    >
      <div
        role="dialog"
        aria-modal="true"
        className="w-full max-w-sm rounded-3xl bg-card p-6"
        onClick={(event) => event.stopPropagation()}
      >
        <h3 className="text-lg font-bold text-foreground">Delete this item?</h3>
        <p className="mt-2 text-sm text-ink-soft">
          &quot;{item.itemName}&quot; তোমার মেনু থেকে মুছে যাবে। এটা আর ফেরানো যাবে না।
        </p>
        <div className="mt-5 flex justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="focus-ring rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-foreground"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={busy}
            className="focus-ring rounded-full bg-tomato px-5 py-2.5 text-sm font-bold text-white transition hover:bg-tomato-dark disabled:opacity-60"
          >
            {busy ? "Deleting..." : "Delete item"}
          </button>
        </div>
      </div>
    </div>
  );
}