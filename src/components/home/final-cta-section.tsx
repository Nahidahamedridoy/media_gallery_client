import Link from "next/link";
import { buttonClasses } from "@/components/ui/button";

export function FinalCtaSection() {
  return (
    <section className="py-20 md:py-28 lg:py-32">
      <div className="container-narrow text-center">
        <p className="editorial-eyebrow mb-4">The Exhibition</p>
        <h2 className="editorial-title text-4xl sm:text-5xl md:text-6xl">
          Every Frame Holds{" "}
          <span className="italic text-accent">a Story.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-foreground-muted sm:text-base">
          Step into the complete collection of published photographs and quiet
          motion studies, curated across light, space, and atmosphere.
        </p>

        <div className="mt-9 flex justify-center">
          <Link
            href="/gallery"
            className={buttonClasses({ variant: "primary", size: "lg" })}
          >
            <span>Explore Collection</span>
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
        </div>
      </div>
    </section>
  );
}
