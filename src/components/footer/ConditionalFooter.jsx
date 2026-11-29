"use client";

import { usePathname } from "next/navigation";
import Footer from "./Footer";

// Footer is hidden completely on these routes
const HIDE_FOOTER = ["/login", "/register", "/dashboard"];

// Footer stays, but the "20% off" newsletter banner is hidden
const HIDE_NEWSLETTER = ["/vendor", "/cart"];

const matches = (pathname, list) =>
  list.some((p) => pathname === p || pathname.startsWith(`${p}/`));

export default function ConditionalFooter() {
  const pathname = usePathname() || "";

  if (matches(pathname, HIDE_FOOTER)) return null;

  return <Footer showNewsletter={!matches(pathname, HIDE_NEWSLETTER)} />;
}