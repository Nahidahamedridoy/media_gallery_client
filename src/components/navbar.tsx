"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { ThemeToggle } from "@/components/theme-toggle";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const [openPathname, setOpenPathname] = React.useState<string | null>(null);
  const [scrolled, setScrolled] = React.useState(false);

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (latest) => {
    const nextScrolled = latest > 36;
    if (nextScrolled !== scrolled) {
      setScrolled(nextScrolled);
    }
  });

  const mobileOpen = openPathname === pathname;
  const overHero = isHome && !scrolled && !mobileOpen;

  React.useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenPathname(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <motion.header
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`z-40 w-full transition-colors duration-500 ease-out ${
        isHome ? "fixed top-0 inset-x-0" : "sticky top-0"
      } ${
        overHero
          ? "border-b border-transparent bg-gradient-to-b from-[#171614]/70 to-transparent text-[#f3efe6]"
          : "border-b border-border bg-background/92 text-foreground backdrop-blur-md shadow-sm"
      }`}
    >
      <div className="container-editorial flex h-[var(--nav-height)] items-center justify-between gap-4 sm:gap-6">
        {/* Brand Logo */}
        <Link
          href="/"
          className="group inline-flex min-h-[44px] items-center gap-3 transition-opacity hover:opacity-85"
        >
          <span
            aria-hidden="true"
            className={`flex h-8 w-8 shrink-0 items-center justify-center border transition-colors duration-300 ${
              overHero
                ? "border-[#f3efe6]/30 bg-[#171614]/45 text-[#f3efe6] group-hover:border-[#b69a72]"
                : "border-border-strong bg-surface text-foreground group-hover:border-accent"
            }`}
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="4" width="18" height="16" rx="1" />
              <circle cx="12" cy="12" r="3.5" />
            </svg>
          </span>

          <span className="flex items-center gap-2.5 sm:gap-3">
            <span className="font-serif text-lg font-medium tracking-[0.18em] uppercase sm:text-xl">
              Shotsby_anikkk
            </span>
            <span
              aria-hidden="true"
              className={`hidden h-3.5 w-px sm:block ${
                overHero ? "bg-[#f3efe6]/25" : "bg-border-strong"
              }`}
            />
            <span
              className={`hidden font-mono text-[0.6rem] tracking-[0.24em] uppercase sm:block ${
                overHero ? "text-[#f3efe6]/70" : "text-foreground-subtle"
              }`}
            >
              Archive
            </span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-9 md:flex"
        >
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : item.href === "/gallery"
                  ? pathname.startsWith("/gallery") ||
                    pathname.startsWith("/media")
                  : pathname.startsWith("/about");

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group relative inline-flex min-h-[44px] items-center gap-1.5 py-1.5 text-[0.75rem] font-medium tracking-[0.16em] uppercase transition-colors duration-300 ${
                  overHero
                    ? isActive
                      ? "text-[#f3efe6]"
                      : "text-[#f3efe6]/75 hover:text-[#f3efe6]"
                    : isActive
                      ? "text-foreground"
                      : "text-foreground-muted hover:text-foreground"
                }`}
              >
                {isActive && (
                  <span
                    aria-hidden="true"
                    className={`h-1 w-1 rounded-full ${
                      overHero ? "bg-[#b69a72]" : "bg-accent"
                    }`}
                  />
                )}
                <span>{item.label}</span>
                {isActive ? (
                  <motion.span
                    layoutId="nav-active-underline"
                    aria-hidden="true"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className={`absolute inset-x-0 bottom-1.5 h-px ${
                      overHero ? "bg-[#b69a72]" : "bg-accent"
                    }`}
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-1.5 h-px origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100 ${
                      overHero ? "bg-[#b69a72]" : "bg-accent"
                    }`}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <ThemeToggle overHero={overHero} />

          {/* Mobile Menu Toggle (44px touch target) */}
          <button
            type="button"
            onClick={() =>
              setOpenPathname((prev) => (prev === pathname ? null : pathname))
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className={`inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border transition-colors duration-300 md:hidden ${
              overHero
                ? "border-[#f3efe6]/25 text-[#f3efe6] hover:border-[#b69a72] hover:bg-[#f3efe6]/10"
                : "border-border text-foreground hover:border-border-strong hover:bg-surface-elevated"
            }`}
          >
            {mobileOpen ? (
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            ) : (
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M4 7h16" />
                <path d="M4 12h16" />
                <path d="M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-border bg-background/95 backdrop-blur-md md:hidden"
          >
            <div className="container-editorial flex flex-col py-3">
              {NAV_LINKS.map((item, idx) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : item.href === "/gallery"
                      ? pathname.startsWith("/gallery") ||
                        pathname.startsWith("/media")
                      : pathname.startsWith("/about");

                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05, duration: 0.25 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpenPathname(null)}
                      className={`flex min-h-[48px] items-center justify-between border-b border-border/60 py-3 text-xs font-medium tracking-[0.16em] uppercase transition-colors last:border-b-0 ${
                        isActive
                          ? "text-foreground"
                          : "text-foreground-muted hover:text-foreground"
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                      )}
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
