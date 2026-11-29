
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Menu, Pizza, Search, ShoppingBag } from "lucide-react";

import { useLanguage } from "@/context/LanguageContext";
import NotchNav from "./NotchNav";
import ProfileDropdown from "./ProfileDropdown";
import LanguageToggle from "./LanguageToggle";
import MobileDrawer from "./MobileDrawer";

export default function Navbar({
  user = {
    isLoggedIn: false,
    name: "",
    email: "",
    image: null,
    role: "customer",
  },
  totalCartItems = 0,
  onSearchClick = () => {},
  onCartClick = () => {},
  onSignInClick = () => {},
  onLogout = () => {},
}) {
  const { t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;

      ticking = true;

      window.requestAnimationFrame(() => {
        const nextScrolled = window.scrollY > 24;

        setScrolled((current) =>
          current === nextScrolled ? current : nextScrolled
        );

        ticking = false;
      });
    };

    onScroll();

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const iconButton =
    "focus-ring relative flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-red-50 hover:text-tomato dark:hover:bg-red-500/10";

  const springTransition = {
    type: "spring",
    stiffness: 220,
    damping: 28,
    mass: 0.9,
  };

  return (
    <>
<header
  className={`sticky top-0 z-50 px-3 pt-7 sm:px-6 ${
    scrolled ? "navbar-scrolled" : ""
  }`}
  style={{ paddingBottom: "12px" }}
>
        <motion.div
          animate={{
            height: scrolled ? 62 : 78,
            maxWidth: scrolled ? 1152 : 1280,
          }}
          transition={springTransition}
          className="mx-auto flex items-center justify-between gap-4 rounded-full border border-white/30 bg-white/65 px-5 shadow-[0_8px_30px_rgba(0,0,0,0.06)] backdrop-blur-xl sm:px-8"
        >
          <Link
            href="/"
            className="focus-ring group flex shrink-0 items-center gap-3"
          >
            <motion.span
              animate={{
                width: scrolled ? 36 : 44,
                height: scrolled ? 36 : 44,
              }}
              transition={springTransition}
              className="flex shrink-0 items-center justify-center rounded-2xl bg-tomato text-white shadow-sm group-hover:scale-105"
            >
              <Pizza size={scrolled ? 18 : 22} />
            </motion.span>

            <span className="flex flex-col leading-none">
              <motion.span
                animate={{
                  scale: scrolled ? 0.83 : 1,
                }}
                transition={springTransition}
                style={{ transformOrigin: "left center" }}
                className="font-display text-[23px] tracking-tight text-foreground"
              >
                PizzaHub
              </motion.span>

              <motion.span
                animate={{
                  opacity: scrolled ? 0 : 1,
                  height: scrolled ? 0 : 12,
                  marginTop: scrolled ? 0 : 4,
                }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
                className="overflow-hidden text-[9.5px] font-bold uppercase tracking-[0.18em] text-muted-foreground"
              >
                Wood-fired craft
              </motion.span>
            </span>
          </Link>

          <NotchNav />

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
            <button
              type="button"
              onClick={onSearchClick}
              aria-label="Search pizzas"
              className={iconButton}
            >
              <Search size={18} />
            </button>

            <button
              type="button"
              onClick={onCartClick}
              aria-label={`Open cart, ${totalCartItems} items`}
              className={iconButton}
            >
              <ShoppingBag size={18} />

              {totalCartItems > 0 && (
                <motion.span
                  key={totalCartItems}
                  initial={{ scale: 0.5 }}
                  animate={{ scale: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 500,
                    damping: 14,
                  }}
                  className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-tomato px-1 text-[10px] font-bold text-white ring-2 ring-background"
                >
                  {totalCartItems}
                </motion.span>
              )}
            </button>

            <div className="hidden items-center gap-2.5 lg:flex">
              {user.isLoggedIn ? (
                <ProfileDropdown user={user} onLogout={onLogout} />
              ) : (
                <>
                  <LanguageToggle />

                  <button
                    type="button"
                    onClick={onSignInClick}
                    className="focus-ring inline-flex items-center gap-1.5 rounded-full bg-tomato px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-tomato-dark hover:shadow"
                  >
                    {t("Sign In", "লগইন")}
                    <ArrowUpRight size={16} />
                  </button>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="focus-ring flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-foreground transition-colors hover:bg-red-50 hover:text-tomato lg:hidden"
            >
              <Menu size={20} />
            </button>
          </div>
        </motion.div>
      </header>

      <MobileDrawer
        open={mobileOpen}
        onOpenChange={setMobileOpen}
        user={user}
        onSignInClick={onSignInClick}
        onLogout={onLogout}
      />
    </>
  );
}
