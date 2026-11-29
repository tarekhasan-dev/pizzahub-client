"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { useLanguage } from "@/context/LanguageContext";
import { ProfileAvatar } from "./ProfileHeader";

const AVATARS = [
  ["initial", ["Initial", "নামের অক্ষর"]],
  ["slice", ["Slice", "স্লাইস"]],
  ["chef", ["Chef", "শেফ"]],
];
const DIETS = ["Halal", "Spicy", "Vegetarian", "Gluten-Free"];
const PAYMENTS = [
  ["cod", "Cash on Delivery"],
  ["bkash", "bKash"],
  ["nagad", "Nagad"],
];

const card = "space-y-3 rounded-3xl bg-card p-5";
const input =
  "min-h-11 w-full rounded-2xl border border-border bg-background px-4 text-sm text-foreground outline-none focus:border-tomato";
const h = "text-xl font-black uppercase text-foreground";

function Toggle({ on, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={() => onChange(!on)}
      className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${on ? "bg-tomato" : "bg-border"}`}
    >
      <span
        className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-all ${on ? "left-6" : "left-1"}`}
      />
    </button>
  );
}

export default function SettingsTab({ user, profile }) {
  const { t } = useLanguage();
  const router = useRouter();
  const { data, update } = profile;

  const [name, setName] = useState(user.name || "");
  const [pw, setPw] = useState({ current: "", next: "" });
  const [msg, setMsg] = useState("");

  const fileRef = useRef(null);
  const avatars = data.photo ? [...AVATARS, ["photo", ["Photo", "ছবি"]]] : AVATARS;

  const onPhoto = (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setMsg(t("Please choose an image file.", "শুধু ছবি বাছাই করুন।"));
      return;
    }
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const size = 256;
      const c = document.createElement("canvas");
      c.width = c.height = size;
      const s = Math.min(img.width, img.height);
      c.getContext("2d").drawImage(
        img,
        (img.width - s) / 2,
        (img.height - s) / 2,
        s,
        s,
        0,
        0,
        size,
        size
      );
      URL.revokeObjectURL(url);
      update({ photo: c.toDataURL("image/jpeg", 0.85), avatar: "photo" });
      setMsg(t("Photo updated.", "ছবি আপডেট হয়েছে।"));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      setMsg(t("Could not read this image.", "ছবিটা পড়া যায়নি।"));
    };
    img.src = url;
  };

  const run = async (fn, okText) => {
    setMsg("");
    try {
      const res = await fn();
      if (res?.error) throw new Error(res.error.message);
      setMsg(okText);
      return true;
    } catch (e) {
      setMsg(e.message || "Something went wrong.");
      return false;
    }
  };

  const saveName = (e) => {
    e.preventDefault();
    run(() => authClient.updateUser({ name }), t("Profile saved.", "প্রোফাইল সেভ হয়েছে।"));
  };

  const changePassword = async (e) => {
    e.preventDefault();
    const ok = await run(
      () =>
        authClient.changePassword({
          currentPassword: pw.current,
          newPassword: pw.next,
        }),
      t("Password changed.", "পাসওয়ার্ড বদলানো হয়েছে।")
    );
    if (ok) setPw({ current: "", next: "" });
  };

  const logout = async () => {
    await authClient.signOut();
    router.replace("/");
  };

  const deleteAccount = async () => {
    if (!confirm(t("Delete your account permanently?", "অ্যাকাউন্ট চিরতরে মুছে ফেলবেন?"))) return;
    const ok = await run(() => authClient.deleteUser(), "");
    if (ok) router.replace("/");
  };

  return (
    <section className="grid gap-5 lg:grid-cols-2">
      <form onSubmit={saveName} className={card}>
        <h2 className={h}>{t("Personal Details", "ব্যক্তিগত তথ্য")}</h2>

        <div className="flex flex-wrap items-center gap-3">
          {avatars.map(([id, label]) => (
            <button
              type="button"
              key={id}
              onClick={() => update({ avatar: id })}
              aria-label={t(...label)}
              className={`rounded-full p-0.5 ${data.avatar === id ? "ring-2 ring-tomato" : ""}`}
            >
              <ProfileAvatar
                user={user}
                avatar={id}
                photo={data.photo}
                className="h-12 w-12 text-lg"
              />
            </button>
          ))}
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            onChange={onPhoto}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="min-h-10 rounded-full bg-secondary px-4 text-sm font-bold text-foreground"
          >
            {t("Upload photo", "ছবি আপলোড")}
          </button>
          {data.photo && (
            <button
              type="button"
              onClick={() => update({ photo: "", avatar: "initial" })}
              className="min-h-10 rounded-full px-3 text-sm font-bold text-tomato"
            >
              {t("Remove", "মুছুন")}
            </button>
          )}
        </div>

        <input className={input} value={name} onChange={(e) => setName(e.target.value)} placeholder={t("Full name", "পুরো নাম")} required />
        <input className={`${input} opacity-60`} value={user.email} disabled />
        <div className="grid grid-cols-2 gap-3">
          <input className={input} value={data.phone} onChange={(e) => update({ phone: e.target.value })} placeholder={t("Primary phone", "মূল ফোন")} inputMode="tel" />
          <input className={input} value={data.backupPhone} onChange={(e) => update({ backupPhone: e.target.value })} placeholder={t("Backup phone", "বিকল্প ফোন")} inputMode="tel" />
        </div>
        <label className="block text-xs font-semibold text-muted-foreground">
          {t("Birthday (optional)", "জন্মদিন (ঐচ্ছিক)")}
          <input type="date" className={`${input} mt-1`} value={data.birthday} onChange={(e) => update({ birthday: e.target.value })} />
        </label>
        <div className="flex flex-wrap gap-2">
          {DIETS.map((d) => {
            const on = data.diet.includes(d);
            return (
              <button
                type="button"
                key={d}
                onClick={() =>
                  update({ diet: on ? data.diet.filter((x) => x !== d) : [...data.diet, d] })
                }
                className={`min-h-10 rounded-full px-4 text-sm font-bold ${on ? "bg-tomato text-white" : "bg-secondary"}`}
              >
                {d}
              </button>
            );
          })}
        </div>
        <button type="submit" className="min-h-12 w-full rounded-full bg-tomato font-bold text-white">
          {t("Save Changes", "সেভ করুন")}
        </button>
        {msg && <p className="text-sm font-semibold text-foreground">{msg}</p>}
      </form>

      <div className="space-y-5">
        <div className={card}>
          <h2 className={h}>{t("Payment", "পেমেন্ট")}</h2>
          {PAYMENTS.map(([id, label]) => (
            <label key={id} className="flex min-h-11 cursor-pointer items-center gap-3 text-sm font-semibold text-foreground">
              <input type="radio" name="pay" checked={data.payment === id} onChange={() => update({ payment: id })} className="accent-red-600" />
              {label}
            </label>
          ))}
        </div>

        <div className={card}>
          <h2 className={h}>{t("Notifications", "নোটিফিকেশন")}</h2>
          {[
            ["order", t("Order status SMS / Push", "অর্ডার স্ট্যাটাস")],
            ["promo", t("Promo & deal alerts", "অফার ও ডিল")],
          ].map(([k, label]) => (
            <div key={k} className="flex items-center justify-between text-sm font-semibold text-foreground">
              {label}
              <Toggle
                on={data.notifications[k]}
                label={label}
                onChange={(v) => update({ notifications: { ...data.notifications, [k]: v } })}
              />
            </div>
          ))}
        </div>

        <form onSubmit={changePassword} className={card}>
          <h2 className={h}>{t("Change Password", "পাসওয়ার্ড বদলান")}</h2>
          <input type="password" required className={input} value={pw.current} onChange={(e) => setPw({ ...pw, current: e.target.value })} placeholder={t("Current password", "বর্তমান পাসওয়ার্ড")} autoComplete="current-password" />
          <input type="password" required minLength={8} className={input} value={pw.next} onChange={(e) => setPw({ ...pw, next: e.target.value })} placeholder={t("New password", "নতুন পাসওয়ার্ড")} autoComplete="new-password" />
          <button type="submit" className="min-h-11 w-full rounded-full bg-secondary font-bold text-foreground">
            {t("Update Password", "আপডেট করুন")}
          </button>
        </form>

        <div className="flex gap-3">
          <button onClick={logout} className="min-h-12 flex-1 rounded-full bg-foreground font-bold text-background">
            {t("Log Out", "লগ আউট")}
          </button>
          <button onClick={deleteAccount} className="min-h-12 flex-1 rounded-full border border-tomato font-bold text-tomato">
            {t("Delete Account", "অ্যাকাউন্ট মুছুন")}
          </button>
        </div>
      </div>
    </section>
  );
}