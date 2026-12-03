"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import type { PublicMediaItem } from "@/lib/api";
import { Button, buttonClasses } from "@/components/ui/button";
import { imageRevealVariants } from "@/lib/motion";

interface MediaViewerProps {
  item: PublicMediaItem;
  prevItem: PublicMediaItem | null;
  nextItem: PublicMediaItem | null;
  currentIndex: number;
  totalCount: number;
}

export function MediaViewer({
  item,
  prevItem,
  nextItem,
  currentIndex,
  totalCount,
}: MediaViewerProps) {
  const router = useRouter();
  const [isFullscreen, setIsFullscreen] = React.useState(false);

  const isVideo = item.mediaType === "video";
  const year = item.createdAt
    ? String(new Date(item.createdAt).getFullYear())
    : "";
  const formattedIndex = String(currentIndex + 1).padStart(2, "0");
  const formattedTotal = String(Math.max(1, totalCount)).padStart(2, "0");

  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (event.key === "ArrowLeft" && prevItem) {
        event.preventDefault();
        router.push(`/media/${prevItem._id}`);
      } else if (event.key === "ArrowRight" && nextItem) {
        event.preventDefault();
        router.push(`/media/${nextItem._id}`);
      } else if (event.key === "Escape") {
        event.preventDefault();
        if (isFullscreen) {
          setIsFullscreen(false);
        } else {
          router.push("/gallery");
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isFullscreen, nextItem, prevItem, router]);

  return (
    <div className="py-8 md:py-12 lg:py-16">
      <div className="container-editorial">
        {/* Top Navigation Bar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
          <Link
            href="/gallery"
            className={buttonClasses({ variant: "ghost", size: "sm" })}
          >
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
            >
              <path d="M19 12H5" />
              <path d="m12 19-7-7 7-7" />
            </svg>
            <span>Back to Gallery</span>
          </Link>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs tracking-[0.18em] text-foreground-subtle uppercase">
              {formattedIndex} / {formattedTotal}
            </span>

            <div className="flex items-center gap-1.5">
              {prevItem && (
                <Link
                  href={`/media/${prevItem._id}`}
                  aria-label={`Previous work: ${prevItem.title}`}
                  title={`Previous: ${prevItem.title}`}
                  className={buttonClasses({ variant: "outline", size: "icon" })}
                >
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
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </Link>
              )}
              {nextItem && (
                <Link
                  href={`/media/${nextItem._id}`}
                  aria-label={`Next work: ${nextItem.title}`}
                  title={`Next: ${nextItem.title}`}
                  className={buttonClasses({ variant: "outline", size: "icon" })}
                >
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
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </Link>
              )}
              {!isVideo && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsFullscreen(true)}
                  aria-label="Open full-screen photo viewer"
                  className="ml-1"
                >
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
                  >
                    <path d="M15 3h6v6" />
                    <path d="M9 21H3v-6" />
                    <path d="m21 3-7 7" />
                    <path d="m3 21 7-7" />
                  </svg>
                  <span className="hidden sm:inline">Full Screen</span>
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Media Presentation Stage */}
        {isVideo ? (
          <div className="overflow-hidden border border-border bg-black shadow-md">
            <div className="relative aspect-video w-full">
              <video
                key={item._id}
                src={item.url}
                controls
                playsInline
                preload="metadata"
                controlsList="nodownload"
                className="h-full w-full object-contain"
              >
                Your browser does not support embedded video playback.
              </video>
            </div>
          </div>
        ) : (
          <motion.div
            variants={imageRevealVariants}
            initial="hidden"
            animate="visible"
            className="group relative border border-border bg-surface p-3 shadow-md sm:p-5 md:p-8"
          >
            <button
              type="button"
              onClick={() => setIsFullscreen(true)}
              aria-label={`View ${item.title} in full screen`}
              className="relative block h-[52vh] min-h-[320px] w-full cursor-zoom-in overflow-hidden bg-surface-elevated sm:h-[64vh] lg:h-[72vh]"
            >
              <Image
                src={item.url}
                alt={item.title}
                fill
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1312px) 92vw, 1216px"
                className="object-contain transition-transform duration-700 ease-out group-hover:scale-[1.01]"
              />
            </button>
          </motion.div>
        )}

        {/* Artwork Metadata & Description */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-8">
            <div className="mb-3 flex flex-wrap items-center gap-3">
              <span className="editorial-eyebrow">
                {item.category?.name ?? "Uncategorized"}
              </span>
              {year && (
                <>
                  <span aria-hidden="true" className="text-foreground-subtle">
                    &middot;
                  </span>
                  <span className="font-mono text-[0.6875rem] tracking-[0.16em] text-foreground-subtle uppercase">
                    {year}
                  </span>
                </>
              )}
              <span aria-hidden="true" className="text-foreground-subtle">
                &middot;
              </span>
              <span className="font-mono text-[0.6875rem] tracking-[0.16em] text-accent uppercase">
                {isVideo ? "Film" : "Photograph"}
              </span>
            </div>

            <h1 className="editorial-title text-3xl sm:text-4xl md:text-5xl">
              {item.title}
            </h1>

            {item.description && (
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-foreground-muted">
                {item.description}
              </p>
            )}
          </div>

          <div className="border-t border-border pt-6 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <p className="editorial-eyebrow mb-3">Keyboard Controls</p>
            <dl className="space-y-2 text-xs text-foreground-muted">
              <div className="flex items-center justify-between gap-4">
                <dt>Previous / Next</dt>
                <dd className="font-mono text-foreground">&larr; / &rarr;</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt>{isFullscreen ? "Exit Full Screen" : "Return to Gallery"}</dt>
                <dd className="font-mono text-foreground">Esc</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Bottom Prev / Next Strip */}
        {(prevItem || nextItem) && (
          <nav
            aria-label="Adjacent works"
            className="mt-14 grid gap-4 border-t border-border pt-8 sm:grid-cols-2"
          >
            {prevItem ? (
              <Link
                href={`/media/${prevItem._id}`}
                className="group flex flex-col gap-1.5 border border-border bg-surface p-5 transition-colors hover:border-border-strong"
              >
                <span className="editorial-eyebrow">&larr; Previous Work</span>
                <span className="font-serif text-xl text-foreground transition-colors group-hover:text-accent">
                  {prevItem.title}
                </span>
              </Link>
            ) : (
              <div />
            )}

            {nextItem && (
              <Link
                href={`/media/${nextItem._id}`}
                className="group flex flex-col gap-1.5 border border-border bg-surface p-5 text-left transition-colors hover:border-border-strong sm:text-right"
              >
                <span className="editorial-eyebrow">Next Work &rarr;</span>
                <span className="font-serif text-xl text-foreground transition-colors group-hover:text-accent">
                  {nextItem.title}
                </span>
              </Link>
            )}
          </nav>
        )}
      </div>

      {/* Full-Screen Photo Lightbox */}
      <AnimatePresence>
        {!isVideo && isFullscreen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${item.title} full-screen viewer`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex flex-col bg-background/97 backdrop-blur-md"
          >
            {/* Top Lightbox Bar */}
            <div className="flex items-center justify-between border-b border-border px-4 py-3 sm:px-8">
              <div className="flex items-baseline gap-3">
                <span className="font-serif text-lg text-foreground sm:text-xl">
                  {item.title}
                </span>
                <span className="hidden font-mono text-[0.65rem] tracking-[0.16em] text-foreground-subtle uppercase sm:inline">
                  {item.category?.name ?? "Uncategorized"}
                  {year ? ` · ${year}` : ""}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="mr-2 font-mono text-xs tracking-[0.16em] text-foreground-subtle">
                  {formattedIndex} / {formattedTotal}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsFullscreen(false)}
                  aria-label="Close full-screen viewer"
                >
                  <svg
                    width="14"
                    height="14"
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
                  <span>Close</span>
                </Button>
              </div>
            </div>

            {/* Full-Screen Image Stage */}
            <div className="relative flex-1 p-4 sm:p-8 md:p-12">
              <div className="relative h-full w-full">
                <Image
                  src={item.url}
                  alt={item.title}
                  fill
                  priority
                  sizes="100vw"
                  className="object-contain"
                />
              </div>

              {prevItem && (
                <Link
                  href={`/media/${prevItem._id}`}
                  aria-label={`Previous work: ${prevItem.title}`}
                  className="btn btn-secondary btn-icon absolute top-1/2 left-4 -translate-y-1/2 rounded-full opacity-85 shadow-md hover:opacity-100 sm:left-8"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </Link>
              )}
              {nextItem && (
                <Link
                  href={`/media/${nextItem._id}`}
                  aria-label={`Next work: ${nextItem.title}`}
                  className="btn btn-secondary btn-icon absolute top-1/2 right-4 -translate-y-1/2 rounded-full opacity-85 shadow-md hover:opacity-100 sm:right-8"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
