import { Anton, Plus_Jakarta_Sans } from "next/font/google";
import { ThemeProvider } from "next-themes";
import NavbarContainer from "@/components/layout/NavbarContainer";
import ConditionalFooter from "@/components/footer/ConditionalFooter";
import { CartProvider } from "@/context/CartContext";
import { LanguageProvider } from "@/context/LanguageContext";
import { ToastProvider } from "@/context/ToastContext";

import "./globals.css";
import "./global-layout.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata = {
  title: "PizzaHub | Wood-Fired Pizza Delivered",
  description:
    "Discover local pizza shops, browse wood-fired menus and order fresh pizza to your door.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${anton.variable} ${jakarta.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-background text-foreground selection:bg-tomato selection:text-white">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <LanguageProvider>
            <CartProvider>
              <ToastProvider>
                <NavbarContainer />
                <main className="flex-1">{children}</main>
                <ConditionalFooter />
              </ToastProvider>
            </CartProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}