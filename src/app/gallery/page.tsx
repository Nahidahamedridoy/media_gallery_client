import type { Metadata } from "next";
import Link from "next/link";
import { GalleryBrowser } from "@/components/gallery/gallery-browser";

export const metadata: Metadata = {
  title: "Gallery — Shotsby_anikkk Photographic Archive",
  description:
    "Explore curated photography and short visual films across architecture, landscape, coastal, and atmospheric studies.",
  alternates: {
    canonical: "/gallery",
  },
  openGraph: {
    type: "website",
    url: "/gallery",
    siteName: "Shotsby_anikkk",
    title: "Gallery — Shotsby_anikkk Photographic Archive",
    description:
      "Explore curated photography and short visual films across architecture, landscape, coastal, and atmospheric studies.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Shotsby_anikkk — Photographic Archive",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gallery — Shotsby_anikkk Photographic Archive",
    description:
      "Explore curated photography and short visual films across architecture, landscape, coastal, and atmospheric studies.",
    images: ["/og-image.jpg"],
  },
};

export default function GalleryPage() {
  return (
    <div className="py-12 md:py-16 lg:py-20">
      <div className="container-editorial">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex items-center gap-2 font-mono text-[0.6875rem] tracking-[0.16em] text-foreground-subtle uppercase">
            <li>
              <Link
                href="/"
                className="transition-colors hover:text-foreground"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-foreground">
              Gallery
            </li>
          </ol>
        </nav>

        {/* Editorial Page Header */}
        <header className="mb-10 max-w-2xl md:mb-12">
          <p className="editorial-eyebrow mb-3">Complete Collection</p>
          <h1 className="editorial-title text-4xl sm:text-5xl md:text-6xl">
            Photographic <span className="italic text-accent">Archive</span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-foreground-muted">
            A curated index of still photographs and quiet motion studies,
            organized by subject, atmosphere, and medium.
          </p>
        </header>

        {/* Interactive Gallery */}
        <GalleryBrowser />
      </div>
    </div>
  );
}
