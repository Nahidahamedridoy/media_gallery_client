import Image from "next/image";
import Link from "next/link";

interface FeaturedWork {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  alt: string;
}

const FEATURED_WORKS: FeaturedWork[] = [
  {
    id: "solitude-in-concrete",
    title: "Solitude in Concrete",
    category: "Architecture",
    imageUrl:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85",
    alt: "Minimalist glass and concrete architectural facade looking upward",
  },
  {
    id: "north-sea-horizon",
    title: "North Sea Horizon",
    category: "Coastal",
    imageUrl:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=85",
    alt: "Quiet ocean waves meeting pale shore under soft daylight",
  },
  {
    id: "silent-interior",
    title: "Silent Interior",
    category: "Stillness",
    imageUrl:
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=85",
    alt: "Warm sunlit minimalist interior with soft architectural shadows",
  },
];

export function FeaturedSection() {
  return (
    <section className="section-editorial border-b border-border">
      <div className="container-editorial">
        {/* Section Header */}
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="editorial-eyebrow mb-3">Curatorial Selection</p>
            <h2 className="editorial-title text-3xl sm:text-4xl md:text-5xl">
              Featured Photography
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-foreground-muted">
            Three signature studies selected for their balance of tonal
            restraint, spatial clarity, and quiet emotional resonance.
          </p>
        </div>

        {/* Featured Cards Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {FEATURED_WORKS.map((work) => (
            <article
              key={work.id}
              className="group flex flex-col border border-border bg-surface transition-colors duration-300 hover:border-border-strong"
            >
              {/* Photo */}
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-surface-elevated">
                <Image
                  src={work.imageUrl}
                  alt={work.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>

              {/* Metadata & Action below the image */}
              <div className="flex flex-1 flex-col justify-between gap-5 p-6">
                <div>
                  <p className="editorial-eyebrow mb-2.5">{work.category}</p>
                  <h3 className="font-serif text-2xl font-normal tracking-tight text-foreground">
                    {work.title}
                  </h3>
                </div>

                <div className="border-t border-border pt-4">
                  <Link
                    href="/gallery"
                    className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.12em] text-foreground uppercase transition-colors hover:text-accent"
                  >
                    <span>View Photo</span>
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    >
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
