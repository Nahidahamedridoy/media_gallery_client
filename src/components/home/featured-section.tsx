"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { getFeaturedGalleryRequest, type PublicMediaItem } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { buttonClasses } from "@/lib/button-classes";
import { Skeleton } from "@/components/ui/skeleton";
import {
  staggerContainerVariants,
  staggerItemVariants,
  VIEWPORT_ONCE,
} from "@/lib/motion";

export function FeaturedSection() {
  const [items, setItems] = React.useState<PublicMediaItem[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);
  const [reloadKey, setReloadKey] = React.useState(0);

  React.useEffect(() => {
    let active = true;

    const loadFeatured = async () => {
      setIsLoading(true);
      setErrorMessage(null);

      try {
        const res = await getFeaturedGalleryRequest(3);
        if (active) {
          setItems(res.data);
        }
      } catch (error) {
        if (active) {
          setErrorMessage(
            error instanceof Error
              ? error.message
              : "Failed to load featured works."
          );
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    };

    loadFeatured();

    return () => {
      active = false;
    };
  }, [reloadKey]);

  return (
    <section
      id="featured-works"
      className="section-editorial border-b border-border"
    >
      <div className="container-editorial">
        {/* Section Header */}
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="editorial-eyebrow mb-3">Curated Selection</p>
            <h2 className="editorial-title text-4xl sm:text-5xl md:text-6xl">
              Featured <span className="italic text-accent">Works</span>
            </h2>
          </div>

          <Link
            href="/gallery"
            className={buttonClasses({ variant: "outline", size: "md" })}
          >
            <span>Explore Complete Gallery</span>
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>

        {/* Content States */}
        {isLoading ? (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
            {Array.from({ length: 3 }).map((_, idx) => (
              <div key={idx} className="space-y-4">
                <Skeleton className="aspect-[4/3] w-full" />
                <Skeleton className="h-3 w-28" />
                <Skeleton className="h-7 w-2/3" />
              </div>
            ))}
          </div>
        ) : errorMessage ? (
          <div className="surface-card mx-auto max-w-xl px-6 py-14 text-center">
            <p className="editorial-eyebrow mb-2 text-red-600 dark:text-red-400">
              Connection Issue
            </p>
            <h3 className="font-serif text-2xl text-foreground">
              Unable to load featured works
            </h3>
            <p className="mt-2 text-sm text-foreground-muted">{errorMessage}</p>
            <div className="mt-6">
              <Button
                variant="primary"
                size="md"
                onClick={() => setReloadKey((k) => k + 1)}
              >
                Try Again
              </Button>
            </div>
          </div>
        ) : items.length === 0 ? (
          <div className="surface-card mx-auto max-w-xl px-6 py-14 text-center">
            <p className="editorial-eyebrow mb-2">Exhibition Opening Soon</p>
            <h3 className="font-serif text-2xl text-foreground">
              No featured works published yet
            </h3>
            <p className="mt-2 text-sm text-foreground-muted">
              Published photographs and visual films will appear here as soon as
              they are curated.
            </p>
          </div>
        ) : (
          <motion.div
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-10"
          >
            {items.map((item) => {
              const isVideo = item.mediaType === "video";

              return (
                <motion.article
                  key={item._id}
                  variants={staggerItemVariants}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25 }}
                  className="group flex h-full flex-col border border-border bg-surface transition-colors duration-300 hover:border-border-strong"
                >
                  {/* Media Composition */}
                  <Link
                    href={`/media/${item._id}`}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-surface-elevated"
                  >
                    {isVideo ? (
                      <video
                        src={item.url}
                        muted
                        playsInline
                        preload="metadata"
                        className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      <Image
                        src={item.url}
                        alt={item.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    )}

                    {isVideo && (
                      <span className="pointer-events-none absolute top-3 right-3 inline-flex items-center gap-1.5 border border-white/25 bg-black/55 px-2.5 py-1 font-mono text-[0.625rem] tracking-[0.14em] text-white uppercase backdrop-blur-sm">
                        Film
                      </span>
                    )}
                  </Link>

                  {/* Editorial Details */}
                  <div className="flex flex-1 flex-col justify-between gap-5 p-6">
                    <div>
                      <div className="mb-2.5 flex items-center justify-between gap-3">
                        <span className="editorial-eyebrow">
                          {item.category?.name ?? "Uncategorized"}
                        </span>
                        <span className="font-mono text-[0.625rem] tracking-[0.16em] text-foreground-subtle uppercase">
                          {isVideo ? "Video" : "Photo"}
                        </span>
                      </div>

                      <h3 className="line-clamp-2 font-serif text-2xl font-normal tracking-tight text-foreground">
                        {item.title}
                      </h3>
                    </div>

                    <div className="border-t border-border pt-4">
                      <Link
                        href={`/media/${item._id}`}
                        className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.12em] text-foreground uppercase transition-colors hover:text-accent"
                      >
                        <span>{isVideo ? "View Video" : "View Photo"}</span>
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
                </motion.article>
              );
            })}
          </motion.div>
        )}
      </div>
    </section>
  );
}
