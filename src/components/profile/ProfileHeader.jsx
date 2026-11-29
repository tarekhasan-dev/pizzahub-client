"use client";

import { ChefHat, Pizza } from "lucide-react";
import { UserAvatar } from "@/components/layout/ProfileDropdown";
import { useLanguage } from "@/context/LanguageContext";

// লয়্যালটি রুল আপাতত ফ্রন্টএন্ডে: প্রতি ৳10 খরচে ১ পয়েন্ট, ১০০০ পয়েন্টে ফ্রি পিজ্জা
const TAKA_PER_POINT = 10;
const GOAL = 1000;

export function ProfileAvatar({ user, avatar, photo, className = "h-20 w-20 text-3xl" }) {
  if (avatar === "photo" && photo) {
    return (
      <span className={`flex shrink-0 overflow-hidden rounded-full ${className}`}>
        <img src={photo} alt="" className="h-full w-full object-cover" />
      </span>
    );
  }
  if (avatar === "slice" || avatar === "chef") {
    const Icon = avatar === "slice" ? Pizza : ChefHat;
    return (
      <span
        className={`flex shrink-0 items-center justify-center rounded-full bg-tomato text-white ${className}`}
      >
        <Icon className="h-1/2 w-1/2" />
      </span>
    );
  }
  return <UserAvatar user={user} plain className={className} />;
}

export default function ProfileHeader({ user, profile, orders }) {
  const { t } = useLanguage();

  const spent = orders
    .filter((o) => !String(o.status).toLowerCase().includes("cancel"))
    .reduce((sum, o) => sum + Number(o.totalAmount ?? o.total ?? 0), 0);
  const points = Math.floor(spent / TAKA_PER_POINT);
  const progress = Math.min(100, (points / GOAL) * 100);

  return (
    <section className="flex flex-col gap-5 rounded-[32px] bg-secondary p-6 md:flex-row md:items-center">
      <ProfileAvatar user={user} avatar={profile.avatar} photo={profile.photo} />
      <div className="min-w-0 flex-1">
        <h1 className="truncate text-3xl font-black uppercase tracking-tight text-foreground">
          {user.name || "User"}
        </h1>
        <p className="mt-1 truncate text-sm text-muted-foreground">
          {profile.phone ? `${profile.phone} · ` : ""}
          {user.email}
        </p>
      </div>
      <div className="w-full rounded-2xl bg-card p-4 md:w-72">
        <div className="flex justify-between text-[11px] font-extrabold uppercase tracking-widest text-muted-foreground">
          <span>{t("Pizza Slices", "পিজ্জা পয়েন্ট")}</span>
          <span className="text-tomato">{points} pts</span>
        </div>
        <div className="mt-2.5 h-2.5 rounded-full bg-border">
          <div
            className="h-2.5 rounded-full bg-tomato transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          {points >= GOAL
            ? t("Free pizza unlocked!", "ফ্রি পিজ্জা আনলক হয়েছে!")
            : t(
                `${GOAL - points} pts to your next free pizza`,
                `পরের ফ্রি পিজ্জার জন্য আর ${GOAL - points} পয়েন্ট`
              )}
        </p>
      </div>
    </section>
  );
}