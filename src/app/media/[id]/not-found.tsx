import Link from "next/link";
import { buttonClasses } from "@/components/ui/button";

export default function MediaNotFound() {
  return (
    <section className="section-editorial">
      <div className="container-narrow">
        <div className="surface-card px-8 py-16 text-center md:py-20">
          <p className="editorial-eyebrow mb-3">Archive Error &middot; 404</p>
          <h1 className="editorial-title text-3xl sm:text-4xl md:text-5xl">
            Work Not Found
          </h1>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-foreground-muted md:text-base">
            The requested photograph or film could not be located in the current
            archive. It may have been moved or does not exist.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/gallery"
              className={buttonClasses({ variant: "primary", size: "md" })}
            >
              Return to Gallery
            </Link>
            <Link
              href="/"
              className={buttonClasses({ variant: "outline", size: "md" })}
            >
              Go Home
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
