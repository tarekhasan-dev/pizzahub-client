"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  BookOpen,
  ChefHat,
  ChevronDown,
  ClipboardList,
  Flame,
  Globe,
  Heart,
  LayoutDashboard,
  LifeBuoy,
  LogOut,
  MapPin,
  Palette,
  Pizza,
  Settings,
  User,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import LanguageToggle from "./LanguageToggle";
import ThemeToggle from "./ThemeToggle";

const tint = {
  red: "bg-red-50 text-red-600 dark:bg-red-500/15 dark:text-red-400",
  amber: "bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400",
  rose: "bg-rose-50 text-rose-600 dark:bg-rose-500/15 dark:text-rose-400",
  slate: "bg-slate-100 text-slate-600 dark:bg-slate-500/15 dark:text-slate-300",
  emerald: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400",
  orange: "bg-orange-50 text-orange-600 dark:bg-orange-500/15 dark:text-orange-400",
  blue: "bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400",
  cyan: "bg-cyan-50 text-cyan-600 dark:bg-cyan-500/15 dark:text-cyan-400",
  teal: "bg-teal-50 text-teal-600 dark:bg-teal-500/15 dark:text-teal-400",
  indigo: "bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400",
};

// ড্রপডাউন ও মোবাইল ড্রয়ার দুই জায়গাতেই এই লিস্ট ব্যবহার হয়
export function getMenuSections(role = "customer") {
  return [
    {
      title: ["My Account", "আমার অ্যাকাউন্ট"],
      items: [
        {
          icon: LayoutDashboard,
          href: `/dashboard/${role}`,
          tint: "red",
          label: ["My Dashboard", "আমার ড্যাশবোর্ড"],
          desc: ["Manage your workspace", "আপনার ড্যাশবোর্ড পরিচালনা করুন"],
        },
        {
          icon: User,
          href: "/profile",
          tint: "rose",
          label: ["My Profile", "আমার প্রোফাইল"],
          desc: ["View your personal information", "ব্যক্তিগত তথ্য দেখুন"],
        },
        {
          icon: ClipboardList,
          href: "/profile?tab=orders",
          tint: "amber",
          label: ["My Orders", "আমার অর্ডার"],
          desc: ["Track active & past pizza orders", "চলমান ও আগের অর্ডার দেখুন"],
        },
        {
          icon: Heart,
          href: "/saved",
          tint: "rose",
          label: ["Saved Pizzas", "পছন্দের পিজ্জা"],
          desc: ["Your favorite wood-fired crusts", "আপনার প্রিয় পিজ্জাগুলো"],
        },
        {
          icon: Settings,
          href: "/profile?tab=settings",
          tint: "slate",
          label: ["Account Settings", "অ্যাকাউন্ট সেটিংস"],
          desc: ["Manage account & payment methods", "অ্যাকাউন্ট ও পেমেন্ট ম্যানেজ করুন"],
        },
      ],
    },
    {
      title: ["Delivery & Rewards", "ডেলিভারি ও রিওয়ার্ড"],
      items: [
        {
          icon: MapPin,
          href: "/profile?tab=addresses",
          tint: "emerald",
          label: ["Saved Addresses", "সেভ করা ঠিকানা"],
          desc: ["Manage your delivery spots", "ডেলিভারির ঠিকানা ম্যানেজ করুন"],
        },
        {
          icon: Award,
          href: "/offers",
          tint: "orange",
          label: ["Pizza Points & Offers", "পিজ্জা পয়েন্ট ও অফার"],
          desc: ["Rewards and today's combos", "রিওয়ার্ড ও আজকের কম্বো"],
        },
      ],
    },
    {
      title: ["Help & Support", "সহায়তা"],
      items: [
        {
          icon: BookOpen,
          href: "/faq",
          tint: "blue",
          label: ["Order Help & FAQ", "অর্ডার সহায়তা ও FAQ"],
        },
        {
          icon: LifeBuoy,
          href: "/contact",
          tint: "cyan",
          label: ["Live Kitchen Support", "লাইভ কিচেন সাপোর্ট"],
        },
      ],
    },
  ];
}

// প্রোফাইল পেজে সেভ করা ছবি/আইকন পড়ে, বদলালে সাথে সাথে আপডেট হয়
function useStoredProfile(email) {
  const [stored, setStored] = useState(null);

  useEffect(() => {
    if (!email) return;
    const read = () => {
      try {
        const raw = localStorage.getItem(`pizzahub:profile:${email}`);
        setStored(raw ? JSON.parse(raw) : null);
      } catch {
        setStored(null);
      }
    };
    read();
    window.addEventListener("pizzahub:profile", read);
    window.addEventListener("storage", read);
    return () => {
      window.removeEventListener("pizzahub:profile", read);
      window.removeEventListener("storage", read);
    };
  }, [email]);

  return stored;
}

// plain = true হলে সেভ করা ছবি/আইকন বাদ দিয়ে শুধু নামের অক্ষর দেখায়
export function UserAvatar({ user, className = "h-10 w-10 text-base", plain = false }) {
  const [failed, setFailed] = useState(false);
  const stored = useStoredProfile(plain ? null : user.email);
  const initial = (user.name || user.email || "U").trim().charAt(0).toUpperCase();

  const base = `flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-tomato font-bold text-white ${className}`;

  if (stored?.avatar === "photo" && stored.photo) {
    return (
      <span className={base}>
        <img src={stored.photo} alt="" className="h-full w-full object-cover" />
      </span>
    );
  }
  if (stored?.avatar === "slice" || stored?.avatar === "chef") {
    const Icon = stored.avatar === "slice" ? Pizza : ChefHat;
    return (
      <span className={base}>
        <Icon className="h-1/2 w-1/2" />
      </span>
    );
  }

  return (
    <span className={base}>
      {user.image && !failed ? (
        <img
          src={user.image}
          alt={`${user.name || "User"} profile`}
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        initial
      )}
    </span>
  );
}

function SectionTitle({ children }) {
  return (
    <p className="mb-1.5 px-2 text-[10.5px] font-extrabold uppercase tracking-[0.08em] text-muted-foreground">
      {children}
    </p>
  );
}

function MenuSection({ section, onNavigate }) {
  const { t } = useLanguage();
  return (
    <div className="border-t border-border pt-3">
      <SectionTitle>{t(...section.title)}</SectionTitle>
      <div className="space-y-0.5">
        {section.items.map(({ icon: Icon, href, label, desc, tint: color }) => (
          <Link
            key={href + label[0]}
            href={href}
            onClick={onNavigate}
            className="group flex items-center gap-3 rounded-2xl p-2 text-left transition-colors hover:bg-secondary"
          >
            <span
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-transform group-hover:scale-105 ${tint[color]}`}
            >
              <Icon size={16} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[13px] font-bold text-foreground">
                {t(...label)}
              </span>
              {desc && (
                <span className="block truncate text-[11px] text-muted-foreground">
                  {t(...desc)}
                </span>
              )}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function ProfileDropdown({ user, onLogout }) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  const role = user.role || "customer";
  const roleLabel = role.charAt(0).toUpperCase() + role.slice(1);
  const [account, delivery, help] = getMenuSections(role);

  useEffect(() => {
    if (!open) return;

    const onMouseDown = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", onMouseDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="true"
        aria-expanded={open}
        className="focus-ring flex items-center gap-3 rounded-full border border-transparent py-1.5 pl-1.5 pr-3 text-left transition-all hover:border-border hover:bg-secondary"
      >
        <UserAvatar
          user={user}
          className="h-10 w-10 text-base ring-2 ring-red-100 dark:ring-red-500/20"
        />
        <span className="hidden flex-col leading-tight xl:flex">
          <span className="text-[13.5px] font-bold text-foreground">
            {user.name || "User"}
          </span>
          <span className="text-[11px] font-medium text-muted-foreground">
            {user.email}
          </span>
        </span>
        <ChevronDown
          size={16}
          className={`text-muted-foreground transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute right-0 top-[calc(100%+14px)] z-50 w-[355px] max-w-[calc(100vw-2rem)] origin-top-right overflow-hidden rounded-[28px] border border-border bg-card shadow-[0_24px_60px_-12px_rgba(24,24,27,0.25)]"
          >
            <div className="max-h-[80vh] space-y-3 overflow-y-auto p-4">
              {/* Header */}
              <div className="flex items-center gap-3.5 pb-1">
                <UserAvatar user={user} className="h-12 w-12 text-lg" />
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-[15px] font-bold text-foreground">
                    {user.name || "User"}
                  </h3>
                  <p className="truncate text-xs text-muted-foreground">
                    {user.email}
                  </p>
                  <span className="mt-1.5 inline-flex items-center gap-1 rounded-full border border-amber-200/60 bg-amber-100 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-300">
                    <Flame size={12} className="fill-amber-500 text-amber-600" />
                    {roleLabel}
                  </span>
                </div>
              </div>

              <MenuSection section={account} onNavigate={close} />
              <MenuSection section={delivery} onNavigate={close} />

              {/* Preferences */}
              <div className="space-y-2.5 border-t border-border pt-3">
                <SectionTitle>{t("Preferences", "পছন্দসমূহ")}</SectionTitle>

                <div className="flex items-center justify-between px-2">
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-xl ${tint.teal}`}
                    >
                      <Globe size={16} />
                    </span>
                    <span className="text-[13px] font-bold text-foreground">
                      {t("Language", "ভাষা")}
                    </span>
                  </div>
                  <LanguageToggle compact />
                </div>

                <div className="space-y-2 px-2">
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-xl ${tint.indigo}`}
                    >
                      <Palette size={16} />
                    </span>
                    <span className="text-[13px] font-bold text-foreground">
                      {t("Appearance", "অ্যাপিয়ারেন্স")}
                    </span>
                  </div>
                  <ThemeToggle />
                </div>
              </div>

              <MenuSection section={help} onNavigate={close} />

              {/* Logout */}
              <div className="border-t border-border pt-3">
                <button
                  type="button"
                  onClick={() => {
                    close();
                    onLogout();
                  }}
                  className="group flex w-full items-center gap-3 rounded-2xl bg-red-50 p-2.5 text-left text-tomato transition-colors hover:bg-red-100 dark:bg-red-500/10 dark:hover:bg-red-500/20"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/80 transition-transform group-hover:translate-x-0.5 dark:bg-white/10">
                    <LogOut size={16} />
                  </span>
                  <span className="text-[13.5px] font-bold">
                    {t("Log Out", "লগ আউট")}
                  </span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}