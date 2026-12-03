"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { PublicMediaItem } from "@/lib/api";

interface MediaCardProps {
  item: PublicMediaItem;
  index?: number;
}

export function MediaCard({ item, index = 0 }: MediaCardProps) {
  const isVideo = item.mediaType === "video";
  const actionLabel = isVideo ? "View Video" : "View Photo";
  const year = item.createdAt
    ? new Date(item.createdAt).getFullYear()
    : new Date().getFullYear();

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.48,
        delay: Math.min(index % 12, 8) * 0.04,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group flex h-full flex-col overflow-hidden border border-border bg-surface transition-colors duration-300 hover:border-border-strong"
    >
      {/* Thumbnail (uniform 4:3) */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-elevated">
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
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        )}

        {isVideo && (
          <div className="pointer-events-none absolute top-3 right-3 inline-flex items-center gap-1.5 border border-white/25 bg-black/55 px-2.5 py-1 font-mono text-[0.65rem] tracking-[0.14em] text-white uppercase backdrop-blur-sm">
            <svg
              width="10"
              height="10"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <polygon points="6 3 20 12 6 21 6 3" />
            </svg>
            <span>Film</span>
          </div>
        )}
      </div>

      {/* Card Content Below Image */}
      <div className="flex flex-1 flex-col justify-between gap-5 p-5 sm:p-6">
        <div>
          <div className="mb-2.5 flex items-center justify-between gap-3">
            <span className="editorial-eyebrow">
              {item.category?.name ?? "Uncategorized"}
            </span>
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

          <h2 className="line-clamp-2 font-serif text-2xl font-normal tracking-tight text-foreground">
            {item.title}
          </h2>
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-border pt-4">
          <Link
            href={`/media/${item._id}`}
            className="inline-flex min-h-[40px] items-center gap-2 text-xs font-medium tracking-[0.12em] text-foreground uppercase transition-colors hover:text-accent"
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
            {year}
          </span>
        </div>
      </div>
    </motion.article>
  );
}
