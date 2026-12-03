import Image from "next/image";
import Link from "next/link";
import { buttonClasses } from "@/components/ui/button";

export function AboutSection() {
  return (
    <section id="about" className="section-editorial">
      <div className="container-editorial">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Photograph */}
          <div className="lg:col-span-5">
            <figure className="border border-border bg-surface p-3 shadow-sm">
              <div className="group relative aspect-[4/5] w-full overflow-hidden bg-surface-elevated">
                <Image
                  src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=85"
                  alt="Atmospheric architectural and natural light study"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
              </div>
              <figcaption className="px-1 pt-3 pb-1 font-mono text-[0.65rem] tracking-[0.16em] text-foreground-subtle uppercase">
                Studio Note &mdash; Patience &amp; Available Light
              </figcaption>
            </figure>
          </div>

          {/* Editorial Narrative */}
          <div className="lg:col-span-7">
            <p className="editorial-eyebrow mb-4">About the Archive</p>
            <h2 className="editorial-title text-3xl sm:text-4xl md:text-5xl">
              A Meditative Approach to{" "}
              <span className="italic text-accent">Visual Permanence</span>
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-foreground-muted">
              <p>
                Atelier is a personal photographic archive shaped by unhurried
                observation. Rather than chasing spectacle, each series lingers
                on quiet transitions—morning mist along coastal ridges, diffused
                daylight across raw concrete, and the stillness between seasons.
              </p>
              <p>
                Every frame is curated as part of a cohesive visual essay,
                preserving tonal nuance and compositional restraint across both
                digital exhibition and archival print.
              </p>
            </div>

            {/* Subtle Craft Specifications */}
            <dl className="mt-8 grid grid-cols-1 gap-6 border-y border-border py-6 sm:grid-cols-3">
              <div>
                <dt className="editorial-eyebrow mb-1.5">Format</dt>
                <dd className="font-serif text-xl text-foreground">
                  Medium &amp; 35mm
                </dd>
              </div>
              <div>
                <dt className="editorial-eyebrow mb-1.5">Focus</dt>
                <dd className="font-serif text-xl text-foreground">
                  Space &amp; Atmosphere
                </dd>
              </div>
              <div>
                <dt className="editorial-eyebrow mb-1.5">Presentation</dt>
                <dd className="font-serif text-xl text-foreground">
                  Curated Monographs
                </dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/about"
                className={buttonClasses({ variant: "primary", size: "md" })}
              >
                Read Full Biography
              </Link>
              <Link
                href="/gallery"
                className={buttonClasses({ variant: "ghost", size: "md" })}
              >
                Browse Complete Index &rarr;
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
