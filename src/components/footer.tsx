import Link from "next/link";

const FOOTER_LINKS = [
  { href: "/", label: "Home" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
] as const;

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface/60">
      <div className="container-editorial py-12 md:py-16">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          {/* Brand & Curatorial Note */}
          <div className="max-w-sm space-y-3">
            <Link
              href="/"
              className="inline-block font-serif text-lg font-medium tracking-[0.08em] text-foreground uppercase transition-opacity hover:opacity-80"
            >
              Shotsby_anikkk
            </Link>
            <p className="text-sm leading-relaxed text-foreground-muted">
              A curated photographic archive dedicated to quiet light,
              architectural stillness, and timeless editorial storytelling.
            </p>
          </div>

          {/* Navigation */}
          <div className="flex flex-col gap-3">
            <span className="editorial-eyebrow">Navigation</span>
            <ul className="flex flex-wrap gap-x-8 gap-y-2 md:flex-col md:gap-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-foreground-muted transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Colophon */}
          <div className="flex flex-col gap-3 md:text-right">
            <span className="editorial-eyebrow">Archive</span>
            <p className="text-sm text-foreground-muted">
              Curated Editions &middot; High-Resolution Prints
            </p>
            <p className="font-mono text-xs text-foreground-subtle">
              &copy; {currentYear} Shotsby_anikkk Archive. All rights reserved.
            </p>
            <div className="pt-1">
              <Link
                href="/admin/login"
                className="font-mono text-[0.6875rem] tracking-[0.14em] text-foreground-subtle uppercase transition-colors hover:text-foreground"
              >
                Admin Login
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
