import Image from "next/image";
import Link from "next/link";
import { buttonClasses } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="border-b border-border py-12 md:py-20 lg:py-24">
      <div className="container-editorial">
        {/* Editorial Header */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-8">
            <p className="editorial-eyebrow mb-4">
              Exhibition IV &middot; Archival Series
            </p>
            <h1 className="editorial-title text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem]">
              Studies in Quiet{" "}
              <span className="italic text-accent">Light &amp; Form</span>
            </h1>
          </div>

          <div className="flex flex-col items-start gap-6 lg:col-span-4 lg:pb-1">
            <p className="text-sm leading-relaxed text-foreground-muted md:text-base">
              An ongoing photographic monograph exploring architectural
              stillness, atmospheric horizons, and the subtle geometry of
              natural light.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/gallery"
                className={buttonClasses({ variant: "primary", size: "lg" })}
              >
                <span>Explore Gallery</span>
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </Link>
              <Link
                href="#about"
                className={buttonClasses({ variant: "outline", size: "lg" })}
              >
                The Practice
              </Link>
            </div>
          </div>
        </div>

        {/* Cinematic Hero Frame */}
        <figure className="mt-10 md:mt-14">
          <div className="group relative aspect-[16/10] w-full overflow-hidden border border-border bg-surface-elevated shadow-md sm:aspect-[16/9] lg:aspect-[21/10]">
            <Image
              src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=85"
              alt="Misty mountain valley illuminated by quiet morning light"
              fill
              priority
              sizes="(max-width: 768px) 100vw, (max-width: 1312px) 92vw, 1216px"
              className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.02]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-60 dark:opacity-80"
            />
          </div>
          <figcaption className="mt-3.5 flex flex-wrap items-center justify-between gap-2 text-xs text-foreground-subtle">
            <span className="font-mono uppercase tracking-[0.16em]">
              Plate 01 &mdash; Morning Mist Over the Valley
            </span>
            <span className="font-mono uppercase tracking-[0.14em]">
              Natural Light &middot; Landscape Monograph
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
