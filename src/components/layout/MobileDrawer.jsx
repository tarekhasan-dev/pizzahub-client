"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, LogOut } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useLanguage } from "@/context/LanguageContext";
import LanguageToggle from "./LanguageToggle";
import ThemeToggle from "./ThemeToggle";
import { NAV_ITEMS, isActivePath } from "./NotchNav";
import { UserAvatar, getMenuSections } from "./ProfileDropdown";

export default function MobileDrawer({
  open,
  onOpenChange,
  user,
  onSignInClick,
  onLogout,
}) {
  const pathname = usePathname();
  const { t } = useLanguage();
  const role = user.role || "customer";
  const roleLabel = role.charAt(0).toUpperCase() + role.slice(1);
  const close = () => onOpenChange(false);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-[320px] overflow-y-auto sm:max-w-sm">
        <SheetHeader>
          <SheetTitle className="font-display text-2xl tracking-tight">
            PizzaHub
          </SheetTitle>
        </SheetHeader>

        <div className="space-y-5 px-4 pb-8">
          {user.isLoggedIn && (
            <div className="flex items-center gap-3 rounded-2xl bg-secondary p-3">
              <UserAvatar user={user} className="h-11 w-11 text-base" />
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-foreground">
                  {user.name || "User"}
                </p>
                <p className="truncate text-xs text-muted-foreground">
                  {user.email}
                </p>
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-tomato">
                  {roleLabel}
                </p>
              </div>
            </div>
          )}

          {/* Main links */}
          <nav className="space-y-1" aria-label="Mobile navigation">
            {NAV_ITEMS.map(({ href, icon: Icon, label }) => {
              const active = isActivePath(pathname, href);
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={close}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm transition-colors ${
                    active
                      ? "bg-tomato/10 font-bold text-tomato"
                      : "font-semibold text-foreground hover:bg-secondary"
                  }`}
                >
                  <Icon size={17} />
                  {t(...label)}
                </Link>
              );
            })}
          </nav>

          {/* Account links */}
          {user.isLoggedIn &&
            getMenuSections(role).map((section) => (
              <div key={section.title[0]} className="border-t border-border pt-3">
                <p className="mb-1 px-2 text-[10.5px] font-extrabold uppercase tracking-[0.08em] text-muted-foreground">
                  {t(...section.title)}
                </p>
                {section.items.map(({ icon: Icon, href, label }) => (
                  <Link
                    key={href + label[0]}
                    href={href}
                    onClick={close}
                    className="flex items-center gap-3 rounded-xl px-3.5 py-2 text-sm font-semibold text-foreground hover:bg-secondary"
                  >
                    <Icon size={16} className="text-muted-foreground" />
                    {t(...label)}
                  </Link>
                ))}
              </div>
            ))}

          {/* Preferences */}
          <div className="space-y-3 border-t border-border pt-3">
            <div className="flex items-center justify-between px-2">
              <span className="text-sm font-bold text-foreground">
                {t("Language", "ভাষা")}
              </span>
              <LanguageToggle compact />
            </div>
            <ThemeToggle />
          </div>

          {/* Auth */}
          {user.isLoggedIn ? (
            <button
              type="button"
              onClick={() => {
                close();
                onLogout();
              }}
              className="flex w-full items-center gap-3 rounded-2xl bg-red-50 px-4 py-3 text-sm font-bold text-tomato hover:bg-red-100 dark:bg-red-500/10 dark:hover:bg-red-500/20"
            >
              <LogOut size={17} />
              {t("Log Out", "লগ আউট")}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                close();
                onSignInClick();
              }}
              className="flex w-full items-center justify-center gap-1.5 rounded-full bg-tomato px-5 py-3 text-sm font-bold text-white hover:bg-tomato-dark"
            >
              {t("Sign In", "লগইন")}
              <ArrowUpRight size={16} />
            </button>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}