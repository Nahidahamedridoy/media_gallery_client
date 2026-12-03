"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { getPublicGalleryRequest, type PublicMediaItem } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { buttonClasses } from "@/lib/button-classes";
import { Skeleton } from "@/components/ui/skeleton";
import {
  imageRevealVariants,
  staggerContainerVariants,
  staggerItemVariants,
  VIEWPORT_ONCE,
} from "@/lib/motion";

function CollectionPlate({
  item,
  plateNumber,
  aspectClass,
}: {
  item: PublicMediaItem;
  plateNumber: string;
  aspectClass: string;
}) {
  const isVideo = item.mediaType === "video";

  return (
    <motion.figure variants={staggerItemVariants} className="group flex flex-col">
      <Link
        href={`/media/${item._id}`}
        className={`relative w-full overflow-hidden border border-border bg-surface-elevated transition-colors duration-300 group-hover:border-border-strong ${aspectClass}`}
      >
        <motion.div
          variants={imageRevealVariants}
          className="relative h-full w-full"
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
              sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 45vw"
              className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          )}
        </motion.div>

        {isVideo && (
          <span className="pointer-events-none absolute top-3 right-3 border border-white/25 bg-black/55 px-2.5 py-1 font-mono text-[0.625rem] tracking-[0.14em] text-white uppercase backdrop-blur-sm">
            Film
          </span>
        )}
      </Link>

      <figcaption className="mt-3.5 flex items-baseline justify-between gap-4">
        <Link
          href={`/media/${item._id}`}
          className="line-clamp-1 font-serif text-xl text-foreground transition-colors hover:text-accent sm:text-2xl"
        >
          {item.title}
        </Link>
        <span className="shrink-0 font-mono text-[0.65rem] tracking-[0.16em] text-foreground-subtle uppercase">
          {plateNumber} &middot; {item.category?.name ?? "Archive"}
        </span>
      </figcaption>
    </motion.figure>
  );
}

export function CuratedPreviewSection() {
  const [items, setItems] = React.useState<PublicMediaItem[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);
  const [reloadKey, setReloadKey] = React.useState(0);

  React.useEffect(() => {
    let active = true;

    const loadCollection = async () => {
      setIsLoading(true);
      setErrorMessage(null);

      try {
        const res = await getPublicGalleryRequest({ page: 1, limit: 6 });
        if (active) {
          setItems(res.data);
        }
      } catch (error) {
        if (active) {
          setErrorMessage(
            error instanceof Error
              ? error.message
              : "Failed to load curated collection."
          );
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    };

    loadCollection();

    return () => {
      active = false;
    };
  }, [reloadKey]);

  const leadItems = items.slice(0, 2);
  const secondaryItems = items.slice(2, 6);

  return (
    <section className="section-editorial border-b border-border bg-surface/40">
      <div className="container-editorial">
        {/* Section Header */}
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="editorial-eyebrow mb-3">Curated Collection</p>
            <h2 className="editorial-title text-4xl sm:text-5xl md:text-6xl">
              Selected <span className="italic text-accent">Plates</span>
            </h2>
          </div>

          <Link
            href="/gallery"
            className={buttonClasses({ variant: "ghost", size: "md" })}
          >
            View Full Index &rarr;
          </Link>
        </div>

        {/* Content States */}
        {isLoading ? (
          <div className="grid gap-8 lg:grid-cols-12">
            <Skeleton className="aspect-[16/10] lg:col-span-7" />
            <Skeleton className="aspect-[4/3] lg:col-span-5" />
          </div>
        ) : errorMessage ? (
          <div className="surface-card mx-auto max-w-xl px-6 py-14 text-center">
            <p className="editorial-eyebrow mb-2 text-red-600 dark:text-red-400">
              Connection Issue
            </p>
            <p className="text-sm text-foreground-muted">{errorMessage}</p>
            <div className="mt-5">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setReloadKey((k) => k + 1)}
              >
                Try Again
              </Button>
            </div>
          </div>
        ) : items.length === 0 ? (
          <div className="surface-card mx-auto max-w-xl px-6 py-14 text-center">
            <p className="editorial-eyebrow mb-2">Curated Collection</p>
            <p className="text-sm text-foreground-muted">
              No published plates are currently available in the collection.
            </p>
          </div>
        ) : (
          <motion.div
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="space-y-10 lg:space-y-12"
          >
            {/* Lead Editorial Composition */}
            <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
              {leadItems[0] && (
                <div
                  className={
                    leadItems.length > 1 ? "lg:col-span-7" : "lg:col-span-12"
                  }
                >
                  <CollectionPlate
                    item={leadItems[0]}
                    plateNumber="01"
                    aspectClass="aspect-[16/10]"
                  />
                </div>
              )}

              {leadItems[1] && (
                <div className="lg:col-span-5">
                  <CollectionPlate
                    item={leadItems[1]}
                    plateNumber="02"
                    aspectClass="aspect-[4/3]"
                  />
                </div>
              )}
            </div>

            {/* Secondary Plates Row */}
            {secondaryItems.length > 0 && (
              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {secondaryItems.map((item, idx) => (
                  <CollectionPlate
                    key={item._id}
                    item={item}
                    plateNumber={String(idx + 3).padStart(2, "0")}
                    aspectClass="aspect-[4/3]"
                  />
                ))}
              </div>
            )}
          </motion.div>
        )}
      </div>
    </section>
  );
}
