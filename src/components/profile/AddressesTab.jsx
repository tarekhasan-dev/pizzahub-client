"use client";

import { useState } from "react";
import { LocateFixed, Plus, Trash2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const BLANK = {
  label: "Home",
  street: "",
  floor: "",
  area: "",
  landmark: "",
  note: "",
  lat: null,
  lng: null,
};
const LABELS = ["Home", "Work", "Friend's Place"];
const input =
  "min-h-11 w-full rounded-2xl border border-border bg-background px-4 text-sm text-foreground outline-none focus:border-tomato";

export default function AddressesTab({ profile }) {
  const { t } = useLanguage();
  const { data, update } = profile;
  const [form, setForm] = useState(null); // null = বন্ধ

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const save = (e) => {
    e.preventDefault();
    const entry = { ...form, id: form.id || crypto.randomUUID() };
    update((prev) => {
      const others = prev.addresses.filter((a) => a.id !== entry.id);
      entry.isDefault = entry.isDefault || others.length === 0;
      return { addresses: [...others, entry] };
    });
    setForm(null);
  };

  const makeDefault = (id) =>
    update((p) => ({
      addresses: p.addresses.map((a) => ({ ...a, isDefault: a.id === id })),
    }));

  const remove = (id) =>
    update((p) => {
      const rest = p.addresses.filter((a) => a.id !== id);
      if (rest.length && !rest.some((a) => a.isDefault)) rest[0].isDefault = true;
      return { addresses: rest };
    });

  const pinLocation = () =>
    navigator.geolocation?.getCurrentPosition((pos) =>
      setForm((f) => ({
        ...f,
        lat: pos.coords.latitude,
        lng: pos.coords.longitude,
      }))
    );

  return (
    <section className="grid gap-5 lg:grid-cols-2">
      <div className="space-y-3">
        {data.addresses.map((a) => (
          <article
            key={a.id}
            className={`rounded-3xl bg-card p-5 ${a.isDefault ? "ring-2 ring-tomato" : ""}`}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-black uppercase text-foreground">{a.label}</h3>
              {a.isDefault ? (
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-tomato">
                  {t("Default", "ডিফল্ট")}
                </span>
              ) : (
                <button
                  onClick={() => makeDefault(a.id)}
                  className="min-h-9 rounded-full bg-secondary px-3 text-xs font-bold"
                >
                  {t("Set as default", "ডিফল্ট করুন")}
                </button>
              )}
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              {[a.street, a.floor && `Floor ${a.floor}`, a.area].filter(Boolean).join(", ")}
              {a.landmark && <><br />{t("Landmark", "ল্যান্ডমার্ক")}: {a.landmark}</>}
              {a.note && <><br />{a.note}</>}
            </p>
            <div className="mt-3 flex gap-2">
              <button
                onClick={() => setForm(a)}
                className="min-h-10 rounded-full bg-secondary px-4 text-sm font-bold"
              >
                {t("Edit", "এডিট")}
              </button>
              <button
                onClick={() => remove(a.id)}
                aria-label={t("Delete address", "ঠিকানা মুছুন")}
                className="flex min-h-10 min-w-10 items-center justify-center rounded-full bg-secondary text-tomato"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </article>
        ))}
        <button
          onClick={() => setForm({ ...BLANK })}
          className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-tomato font-bold text-white"
        >
          <Plus size={18} /> {t("Add New Address", "নতুন ঠিকানা যোগ করুন")}
        </button>
      </div>

      {form && (
        <form onSubmit={save} className="space-y-3 rounded-3xl bg-secondary p-5">
          <div className="flex flex-wrap gap-2">
            {LABELS.map((l) => (
              <button
                type="button"
                key={l}
                onClick={() => setForm((f) => ({ ...f, label: l }))}
                className={`min-h-10 rounded-full px-4 text-sm font-bold ${
                  form.label === l ? "bg-tomato text-white" : "bg-card"
                }`}
              >
                {l}
              </button>
            ))}
          </div>
          <input required className={input} value={form.street} onChange={set("street")} placeholder={t("House / Street", "বাড়ি / রাস্তা")} />
          <div className="grid grid-cols-2 gap-3">
            <input className={input} value={form.floor} onChange={set("floor")} placeholder={t("Floor / Apt", "ফ্লোর / অ্যাপার্টমেন্ট")} />
            <input required className={input} value={form.area} onChange={set("area")} placeholder={t("Area", "এলাকা")} />
          </div>
          <input className={input} value={form.landmark} onChange={set("landmark")} placeholder={t("Landmark", "ল্যান্ডমার্ক")} />
          <input className={input} value={form.note} onChange={set("note")} placeholder={t("Delivery instructions (e.g. Call upon arrival)", "ডেলিভারি নির্দেশনা")} />
          <button
            type="button"
            onClick={pinLocation}
            className="flex min-h-11 w-full items-center justify-center gap-2 rounded-2xl border border-border bg-card text-sm font-bold"
          >
            <LocateFixed size={16} />
            {form.lat
              ? t("Location pinned", "লোকেশন পিন হয়েছে")
              : t("Pin my current location", "আমার বর্তমান লোকেশন পিন করুন")}
          </button>
          <div className="flex gap-2">
            <button type="submit" className="min-h-12 flex-1 rounded-full bg-tomato font-bold text-white">
              {t("Save Address", "সেভ করুন")}
            </button>
            <button type="button" onClick={() => setForm(null)} className="min-h-12 rounded-full bg-card px-5 font-bold">
              {t("Cancel", "বাতিল")}
            </button>
          </div>
        </form>
      )}
    </section>
  );
}