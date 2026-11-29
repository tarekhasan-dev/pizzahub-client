"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Upload, X } from "lucide-react";
import {
  MAX_IMAGES,
  VENDOR_CATEGORIES,
  VENDOR_LOCATIONS,
  emptyItemForm,
} from "@/constants/vendorUi";

const fieldClass =
  "w-full rounded-xl border border-line bg-card px-3.5 py-2.5 text-sm text-foreground outline-none transition focus:border-tomato focus:ring-2 focus:ring-tomato/20";

function Field({ label, error, children }) {
  return (
    <label className="flex flex-col gap-1.5 text-[13px] text-ink-soft">
      <span>{label}</span>
      {children}
      {error && <em className="text-xs not-italic text-tomato">{error}</em>}
    </label>
  );
}

export default function VendorItemFormModal({ open, item, onClose, onSubmit, onUpgrade }) {
  const fileRef = useRef(null);
  const [form, setForm] = useState(emptyItemForm);
  const [files, setFiles] = useState([]);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [saving, setSaving] = useState(false);

  const previews = useMemo(() => files.map((file) => URL.createObjectURL(file)), [files]);

  useEffect(() => () => previews.forEach((url) => URL.revokeObjectURL(url)), [previews]);

  useEffect(() => {
    if (!open) return;
    setForm(
      item
        ? {
            itemName: item.itemName || "",
            category: item.category || VENDOR_CATEGORIES[0],
            description: item.description || "",
            price: String(item.price ?? ""),
            location: item.location || VENDOR_LOCATIONS[0],
          }
        : emptyItemForm
    );
    setFiles([]);
    setErrors({});
    setServerError("");
    if (fileRef.current) fileRef.current.value = "";
  }, [open, item]);

  if (!open) return null;

  const isEditing = Boolean(item);
  const existingImages = item?.images || [];
  const shownImages = files.length ? previews : existingImages;

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: "" }));
  };

  const handleFiles = (event) => {
    setFiles(Array.from(event.target.files || []).slice(0, MAX_IMAGES));
    setErrors((prev) => ({ ...prev, images: "" }));
  };

  const validate = () => {
    const next = {};
    if (form.itemName.trim().length < 2) next.itemName = "কমপক্ষে ২ অক্ষরের নাম দাও";
    if (form.description.trim().length < 10) next.description = "কমপক্ষে ১০ অক্ষর লেখো";
    if (!form.price || Number(form.price) <= 0) next.price = "সঠিক দাম দাও";
    if (!isEditing && files.length === 0) next.images = "কমপক্ষে একটা ছবি দাও";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validate()) return;

    setSaving(true);
    setServerError("");
    try {
      await onSubmit(
        {
          itemName: form.itemName.trim(),
          category: form.category,
          description: form.description.trim(),
          price: form.price,
          location: form.location,
        },
        files,
        item?._id
      );
      onClose();
    } catch (err) {
      setServerError(err.message || "Menu Item জমা দেওয়া যায়নি।");
    }
    setSaving(false);
  };

  const mentionsPlan = /premium|limit|upgrade/i.test(serverError);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <form
        role="dialog"
        aria-modal="true"
        onSubmit={handleSubmit}
        onClick={(event) => event.stopPropagation()}
        className="flex max-h-[90vh] w-full max-w-xl flex-col gap-4 overflow-y-auto rounded-3xl bg-card p-6"
      >
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold text-foreground">
            {isEditing ? "Edit Menu Item" : "নতুন Menu Item"}
          </h3>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="focus-ring rounded-full p-1.5 text-ink-soft hover:bg-cream-deep"
          >
            <X size={18} />
          </button>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Item Name" error={errors.itemName}>
            <input
              className={fieldClass}
              value={form.itemName}
              maxLength={100}
              onChange={(event) => setField("itemName", event.target.value)}
            />
          </Field>
          <Field label="Category">
            <select
              className={fieldClass}
              value={form.category}
              onChange={(event) => setField("category", event.target.value)}
            >
              {VENDOR_CATEGORIES.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </Field>
        </div>

        <Field label="Description (কমপক্ষে ১০ অক্ষর)" error={errors.description}>
          <textarea
            className={fieldClass}
            rows={4}
            maxLength={2000}
            value={form.description}
            onChange={(event) => setField("description", event.target.value)}
          />
        </Field>

        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Price" error={errors.price}>
            <input
              className={fieldClass}
              type="number"
              min="1"
              step="any"
              value={form.price}
              onChange={(event) => setField("price", event.target.value)}
            />
          </Field>
          <Field label="Location">
            <select
              className={fieldClass}
              value={form.location}
              onChange={(event) => setField("location", event.target.value)}
            >
              {VENDOR_LOCATIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </Field>
        </div>

        <div className="flex flex-col gap-2">
          <label className="focus-ring inline-flex w-fit cursor-pointer items-center gap-2 rounded-xl border border-dashed border-ink/30 px-4 py-2.5 text-sm font-semibold text-foreground hover:border-tomato">
            <Upload size={16} aria-hidden="true" />
            ছবি (১ থেকে {MAX_IMAGES}টা)
            <input
              ref={fileRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              multiple
              hidden
              onChange={handleFiles}
            />
          </label>
          {errors.images && <em className="text-xs not-italic text-tomato">{errors.images}</em>}
          {isEditing && files.length === 0 && (
            <p className="text-xs text-ink-soft">নতুন ছবি না দিলে আগের ছবি থাকবে।</p>
          )}
          {shownImages.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {shownImages.map((src, index) => (
                <img
                  key={`${src}-${index}`}
                  src={src}
                  alt="Preview"
                  className="h-16 w-20 rounded-lg object-cover"
                />
              ))}
            </div>
          )}
        </div>

        {serverError && (
          <div className="rounded-xl bg-tomato/10 p-3 text-sm text-tomato">
            <p>{serverError}</p>
            {mentionsPlan && (
              <button
                type="button"
                onClick={onUpgrade}
                className="focus-ring mt-2 rounded-full bg-tomato px-4 py-1.5 text-xs font-bold text-white"
              >
                Upgrade to Premium
              </button>
            )}
          </div>
        )}

        <div className="flex justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="focus-ring rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-foreground"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving}
            className="focus-ring rounded-full bg-tomato px-6 py-2.5 text-sm font-bold text-white transition hover:bg-tomato-dark disabled:opacity-60"
          >
            {saving ? "অপেক্ষা করো..." : isEditing ? "Update Menu Item" : "Menu Item জমা দাও"}
          </button>
        </div>
      </form>
    </div>
  );
}