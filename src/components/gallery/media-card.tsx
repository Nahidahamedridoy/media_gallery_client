import Image from "next/image";
import Link from "next/link";
import type { GalleryMediaItem } from "@/data/gallery-mock";

const ASPECT_CLASSES: Record<GalleryMediaItem["aspectRatio"], string> = {
  portrait: "aspect-[4/5]",
  landscape: "aspect-[4/3]",
  square: "aspect-square",
  tall: "aspect-[3/4]",
};

interface MediaCardProps {
  item: GalleryMediaItem;
}

export function MediaCard({ item }: MediaCardProps) {
  const isVideo = item.type === "video";
  const actionLabel = isVideo ? "View Video" : "View Photo";

  return (
    <article className="group break-inside-avoid overflow-hidden border border-border bg-surface transition-colors duration-300 hover:border-border-strong">
      {/* Thumbnail */}
      <div
        className={`relative w-full overflow-hidden bg-surface-elevated ${ASPECT_CLASSES[item.aspectRatio]}`}
      >
        <Image
          src={item.thumbnailUrl}
          alt={item.alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />

        {isVideo && (
          <div className="pointer-events-none absolute top-3 right-3 inline-flex items-center gap-1.5 border border-white/25 bg-black/55 px-2.5 py-1 text-[0.65rem] font-mono tracking-[0.14em] text-white uppercase backdrop-blur-sm">
            <svg
              width="10"
              height="10"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <polygon points="6 3 20 12 6 21 6 3" />
            </svg>
            <span>{item.duration ?? "Film"}</span>
          </div>
        )}
      </div>

      {/* Card Content Below Image */}
      <div className="p-5 sm:p-6">
        <div className="mb-2.5 flex items-center justify-between gap-3">
          <span className="editorial-eyebrow">{item.category}</span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[0.625rem] tracking-[0.16em] text-foreground-muted uppercase">
            <span
              aria-hidden="true"
              className={`h-1.5 w-1.5 rounded-full ${
                isVideo ? "bg-accent" : "bg-foreground-subtle"
              }`}
            />
            {isVideo ? "Video" : "Photo"}
          </span>
        </div>

        <h2 className="font-serif text-2xl font-normal tracking-tight text-foreground">
          {item.title}
        </h2>

        <div className="mt-5 border-t border-border pt-4 flex items-center justify-between gap-4">
          <Link
            href={`/media/${item.id}`}
            className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.12em] text-foreground uppercase transition-colors hover:text-accent"
          >
            <span>{actionLabel}</span>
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

          <span className="font-mono text-[0.65rem] tracking-[0.14em] text-foreground-subtle">
            {item.year}
          </span>
        </div>
      </div>
    </article>
  );
}
