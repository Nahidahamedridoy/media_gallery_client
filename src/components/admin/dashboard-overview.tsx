"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  DASHBOARD_STATS,
  RECENT_UPLOADS,
  type RecentUploadItem,
} from "@/data/admin-dashboard-mock";
import { useAuth } from "@/components/auth/auth-provider";
import { AdminEmptyState } from "@/components/admin/admin-empty-state";
import { Button, buttonClasses } from "@/components/ui/button";

interface StatCardConfig {
  label: string;
  value: number;
  note: string;
}

export function DashboardOverview() {
  const { admin } = useAuth();
  const [showEmptyPreview, setShowEmptyPreview] = React.useState(false);

  const statCards: StatCardConfig[] = [
    {
      label: "Total Media",
      value: DASHBOARD_STATS.totalMedia,
      note: "All archived works",
    },
    {
      label: "Total Photos",
      value: DASHBOARD_STATS.totalPhotos,
      note: "Still photography",
    },
    {
      label: "Total Videos",
      value: DASHBOARD_STATS.totalVideos,
      note: "Motion studies",
    },
    {
      label: "Published Media",
      value: DASHBOARD_STATS.publishedMedia,
      note: "Visible in gallery",
    },
    {
      label: "Unpublished Media",
      value: DASHBOARD_STATS.unpublishedMedia,
      note: "Drafts & private",
    },
    {
      label: "Total Categories",
      value: DASHBOARD_STATS.totalCategories,
      note: "Curated collections",
    },
  ];

  const uploads: RecentUploadItem[] = showEmptyPreview ? [] : RECENT_UPLOADS;

  return (
    <div className="mx-auto max-w-6xl space-y-10">
      {/* Page Header */}
      <div className="flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="editorial-eyebrow mb-2">Dashboard Overview</p>
          <h1 className="editorial-title text-3xl sm:text-4xl">
            Welcome back,{" "}
            <span className="italic text-accent">
              {admin?.name ?? "Curator"}
            </span>
          </h1>
          <p className="mt-2 text-sm text-foreground-muted">
            An overview of your photographic archive, publication status, and
            recent additions.
          </p>
        </div>

        {/* Quick Actions */}
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/admin/upload"
            className={buttonClasses({ variant: "primary", size: "md" })}
          >
            Upload Media
          </Link>
          <Link
            href="/admin/categories"
            className={buttonClasses({ variant: "outline", size: "md" })}
          >
            Manage Categories
          </Link>
        </div>
      </div>

      {/* Overview Statistics */}
      <section aria-label="Archive statistics">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {statCards.map((card) => (
            <div
              key={card.label}
              className="surface-card flex flex-col justify-between p-6 transition-colors hover:border-border-strong"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="editorial-eyebrow">{card.label}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-accent/70" />
              </div>
              <p className="mt-4 font-serif text-4xl font-normal tracking-tight text-foreground">
                {card.value}
              </p>
              <p className="mt-2 font-mono text-[0.6875rem] tracking-[0.1em] text-foreground-subtle uppercase">
                {card.note}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Recent Uploads & Quick Actions */}
      <section aria-label="Recent uploads" className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="editorial-eyebrow mb-1">Latest Additions</p>
            <h2 className="font-serif text-2xl text-foreground">
              Recent Uploads
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowEmptyPreview((prev) => !prev)}
            >
              {showEmptyPreview ? "Show Sample Uploads" : "Preview Empty State"}
            </Button>
            <Link
              href="/admin/media"
              className={buttonClasses({ variant: "outline", size: "sm" })}
            >
              View All Media
            </Link>
          </div>
        </div>

        {uploads.length > 0 ? (
          <div className="surface-card overflow-hidden">
            <ul className="divide-y divide-border">
              {uploads.map((item) => {
                const isPublished = item.status === "published";
                const isVideo = item.type === "video";

                return (
                  <li
                    key={item.id}
                    className="flex flex-col gap-4 p-4 transition-colors hover:bg-surface-elevated/60 sm:flex-row sm:items-center sm:justify-between sm:px-6"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="relative h-14 w-18 shrink-0 overflow-hidden border border-border bg-surface-elevated">
                        <Image
                          src={item.thumbnailUrl}
                          alt={item.title}
                          fill
                          sizes="72px"
                          className="object-cover"
                        />
                      </div>

                      <div className="min-w-0">
                        <p className="truncate font-serif text-xl text-foreground">
                          {item.title}
                        </p>
                        <div className="mt-1 flex flex-wrap items-center gap-2.5 text-xs text-foreground-muted">
                          <span className="font-mono text-[0.65rem] tracking-[0.14em] uppercase">
                            {item.category}
                          </span>
                          <span aria-hidden="true">&middot;</span>
                          <span className="font-mono text-[0.65rem] tracking-[0.14em] uppercase">
                            {isVideo ? "Video" : "Photo"}
                          </span>
                          <span aria-hidden="true">&middot;</span>
                          <span className="text-foreground-subtle">
                            {item.uploadedAt}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-4 sm:justify-end">
                      <span
                        className={`inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono text-[0.625rem] tracking-[0.16em] uppercase ${
                          isPublished
                            ? "border-emerald-600/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                            : "border-border-strong bg-surface-elevated text-foreground-muted"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`h-1.5 w-1.5 rounded-full ${
                            isPublished
                              ? "bg-emerald-600 dark:bg-emerald-400"
                              : "bg-foreground-subtle"
                          }`}
                        />
                        {isPublished ? "Published" : "Unpublished"}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        ) : (
          <AdminEmptyState
            eyebrow="No Recent Uploads"
            title="Your archive queue is empty"
            description="Upload new photography or motion studies to begin curating your collection."
            actionHref="/admin/upload"
            actionLabel="Upload Media"
          />
        )}
      </section>
    </div>
  );
}
