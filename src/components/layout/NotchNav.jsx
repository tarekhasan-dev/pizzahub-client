"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  House,
  Info,
  LayoutGrid,
  Mail,
  Percent,
  UtensilsCrossed,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export const NAV_ITEMS = [
  { href: "/", icon: House, label: ["Home", "হোম"] },
  { href: "/menu", icon: UtensilsCrossed, label: ["Menu", "মেনু"] },
  { href: "/categories", icon: LayoutGrid, label: ["Categories", "ক্যাটাগরি"] },
  { href: "/about", icon: Info, label: ["About", "আমাদের সম্পর্কে"] },
  { href: "/offers", icon: Percent, label: ["Offers", "অফার"] },
  { href: "/contact", icon: Mail, label: ["Contact", "যোগাযোগ"] },
];

export function isActivePath(pathname, href) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export default function NotchNav() {
  const pathname = usePathname();
  const { t } = useLanguage();

  return (
    <nav
      aria-label="Main navigation"
      className="hidden h-full items-center justify-center gap-6 lg:flex xl:gap-9"
    >
      {NAV_ITEMS.map(({ href, icon: Icon, label }) => {
        const active = isActivePath(pathname, href);
        return (
          <Link
            key={href}
            href={href}
            data-active={active}
            aria-current={active ? "page" : undefined}
            className="nav-item"
          >
            <span className="notch-well" aria-hidden="true" />
            <span className="nav-icon-circle">
              <Icon size={20} />
            </span>
            <span className="nav-label">{t(...label)}</span>
          </Link>
        );
      })}
    </nav>
  );
}