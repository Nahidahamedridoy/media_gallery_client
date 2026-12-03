"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ApiClientError,
  getAdminCategoriesRequest,
  getAdminMediaRequest,
  updateAdminMediaRequest,
  type AdminCategory,
  type AdminMediaItem,
  type PaginationMeta,
} from "@/lib/api";
import { useAuth } from "@/components/auth/auth-provider";
import { useToast } from "@/components/ui/toast-provider";
import { Button, buttonClasses } from "@/components/ui/button";
import { AdminEmptyState } from "@/components/admin/admin-empty-state";
import { EditMediaModal } from "@/components/admin/edit-media-modal";
import { DeleteMediaModal } from "@/components/admin/delete-media-modal";

type MediaTypeFilter = "" | "image" | "video";
type StatusFilter = "" | "true" | "false";

function formatDate(isoDate: string): string {
  try {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(new Date(isoDate));
  } catch {
    return isoDate;
  }
}

export function MediaLibrary() {
  const router = useRouter();
  const { token, logout } = useAuth();
  const { showToast } = useToast();

  const [items, setItems] = React.useState<AdminMediaItem[]>([]);
  const [categories, setCategories] = React.useState<AdminCategory[]>([]);
  const [pagination, setPagination] = React.useState<PaginationMeta | null>(
    null
  );

  const [page, setPage] = React.useState(1);
  const [searchInput, setSearchInput] = React.useState("");
  const [debouncedSearch, setDebouncedSearch] = React.useState("");
  const [mediaType, setMediaType] = React.useState<MediaTypeFilter>("");
  const [categoryId, setCategoryId] = React.useState("");
  const [isPublished, setIsPublished] = React.useState<StatusFilter>("");

  const [isLoading, setIsLoading] = React.useState(true);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);
  const [reloadKey, setReloadKey] = React.useState(0);

  const [editingItem, setEditingItem] = React.useState<AdminMediaItem | null>(
    null
  );
  const [deletingItem, setDeletingItem] = React.useState<AdminMediaItem | null>(
    null
  );
  const [togglingId, setTogglingId] = React.useState<string | null>(null);

  // Debounce search input
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
      setPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchInput]);

  // Fetch categories for filter dropdown
  React.useEffect(() => {
    if (!token) return;
    let active = true;

    getAdminCategoriesRequest(token)
      .then((res) => {
        if (active) {
          setCategories(res.data);
        }
      })
      .catch(() => {
        // Non-blocking: category filter simply shows "All Categories"
      });

    return () => {
      active = false;
    };
  }, [token, reloadKey]);

  // Fetch media items
  React.useEffect(() => {
    if (!token) return;
    let active = true;

    const loadMedia = async () => {
      setIsLoading(true);
      setErrorMessage(null);

      try {
        const res = await getAdminMediaRequest(token, {
          page,
          limit: 12,
          mediaType,
          category: categoryId,
          isPublished,
          search: debouncedSearch,
        });

        if (active) {
          setItems(res.data);
          setPagination(res.pagination);
        }
      } catch (error) {
        if (!active) return;

        if (error instanceof ApiClientError && error.status === 401) {
          logout({ silent: true });
          showToast({
            variant: "error",
            title: "Session expired",
            description: error.message,
          });
          router.replace("/admin/login");
          return;
        }

        const message =
          error instanceof Error
            ? error.message
            : "Failed to load media library.";
        setErrorMessage(message);
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    };

    loadMedia();

    return () => {
      active = false;
    };
  }, [
    token,
    page,
    mediaType,
    categoryId,
    isPublished,
    debouncedSearch,
    reloadKey,
    logout,
    router,
    showToast,
  ]);

  const hasActiveFilters =
    Boolean(debouncedSearch) ||
    Boolean(mediaType) ||
    Boolean(categoryId) ||
    Boolean(isPublished);

  const handleResetFilters = () => {
    setSearchInput("");
    setDebouncedSearch("");
    setMediaType("");
    setCategoryId("");
    setIsPublished("");
    setPage(1);
  };

  const handleTogglePublish = async (item: AdminMediaItem) => {
    if (!token || togglingId === item._id) return;

    setTogglingId(item._id);
    const nextStatus = !item.isPublished;

    try {
      const response = await updateAdminMediaRequest(token, item._id, {
        isPublished: nextStatus,
      });

      setItems((prev) =>
        prev.map((entry) => (entry._id === item._id ? response.data : entry))
      );

      showToast({
        variant: "success",
        title: nextStatus ? "Media published" : "Media unpublished",
        description: `"${response.data.title}" is now ${
          nextStatus ? "published" : "unpublished"
        }.`,
      });
    } catch (error) {
      if (error instanceof ApiClientError && error.status === 401) {
        logout({ silent: true });
        showToast({
          variant: "error",
          title: "Session expired",
          description: error.message,
        });
        router.replace("/admin/login");
        return;
      }

      const message =
        error instanceof Error
          ? error.message
          : "Failed to update publication status.";
      showToast({
        variant: "error",
        title: "Status update failed",
        description: message,
      });
    } finally {
      setTogglingId(null);
    }
  };

  const handleItemSaved = (updated: AdminMediaItem) => {
    setItems((prev) =>
      prev.map((entry) => (entry._id === updated._id ? updated : entry))
    );
  };

  const handleItemDeleted = (deletedId: string) => {
    setItems((prev) => {
      const next = prev.filter((entry) => entry._id !== deletedId);
      if (next.length === 0 && page > 1) {
        setPage((p) => Math.max(1, p - 1));
      }
      return next;
    });
    setPagination((prev) =>
      prev ? { ...prev, total: Math.max(0, prev.total - 1) } : prev
    );
  };

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="editorial-eyebrow mb-2">Collection</p>
          <h1 className="editorial-title text-3xl sm:text-4xl">
            Media Library
          </h1>
          <p className="mt-2 text-sm text-foreground-muted">
            Browse, filter, and inspect all uploaded photographs and films.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button
            variant="outline"
            size="md"
            onClick={() => setReloadKey((k) => k + 1)}
            disabled={isLoading}
          >
            Refresh
          </Button>
          <Link
            href="/admin/upload"
            className={buttonClasses({ variant: "primary", size: "md" })}
          >
            Upload Media
          </Link>
        </div>
      </div>

      {/* Search & Filter Controls */}
      <div className="surface-card p-4 sm:p-5">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {/* Search */}
          <div>
            <label
              htmlFor="admin-media-search"
              className="mb-1.5 block font-mono text-[0.65rem] tracking-[0.14em] text-foreground-subtle uppercase"
            >
              Search
            </label>
            <input
              id="admin-media-search"
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Title or description..."
              className="h-10 w-full rounded-[var(--radius-sm)] border border-border bg-background px-3 text-sm text-foreground placeholder:text-foreground-subtle focus:border-accent focus:outline-none"
            />
          </div>

          {/* Media Type */}
          <div>
            <label
              htmlFor="admin-media-type"
              className="mb-1.5 block font-mono text-[0.65rem] tracking-[0.14em] text-foreground-subtle uppercase"
            >
              Media Type
            </label>
            <select
              id="admin-media-type"
              value={mediaType}
              onChange={(e) => {
                setMediaType(e.target.value as MediaTypeFilter);
                setPage(1);
              }}
              className="h-10 w-full rounded-[var(--radius-sm)] border border-border bg-background px-3 text-sm text-foreground focus:border-accent focus:outline-none"
            >
              <option value="">All Types</option>
              <option value="image">Photos</option>
              <option value="video">Videos</option>
            </select>
          </div>

          {/* Category */}
          <div>
            <label
              htmlFor="admin-media-category"
              className="mb-1.5 block font-mono text-[0.65rem] tracking-[0.14em] text-foreground-subtle uppercase"
            >
              Category
            </label>
            <select
              id="admin-media-category"
              value={categoryId}
              onChange={(e) => {
                setCategoryId(e.target.value);
                setPage(1);
              }}
              className="h-10 w-full rounded-[var(--radius-sm)] border border-border bg-background px-3 text-sm text-foreground focus:border-accent focus:outline-none"
            >
              <option value="">All Categories</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat._id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          {/* Publication Status */}
          <div>
            <label
              htmlFor="admin-media-status"
              className="mb-1.5 block font-mono text-[0.65rem] tracking-[0.14em] text-foreground-subtle uppercase"
            >
              Status
            </label>
            <select
              id="admin-media-status"
              value={isPublished}
              onChange={(e) => {
                setIsPublished(e.target.value as StatusFilter);
                setPage(1);
              }}
              className="h-10 w-full rounded-[var(--radius-sm)] border border-border bg-background px-3 text-sm text-foreground focus:border-accent focus:outline-none"
            >
              <option value="">All Statuses</option>
              <option value="true">Published</option>
              <option value="false">Unpublished</option>
            </select>
          </div>
        </div>

        {(hasActiveFilters || pagination) && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3">
            <p className="font-mono text-[0.6875rem] tracking-[0.14em] text-foreground-subtle uppercase">
              {pagination ? `${pagination.total} total works` : "Loading..."}
            </p>
            {hasActiveFilters && (
              <Button variant="ghost" size="sm" onClick={handleResetFilters}>
                Reset Filters
              </Button>
            )}
          </div>
        )}
      </div>

      {/* Content States */}
      {isLoading ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="surface-card overflow-hidden animate-pulse"
            >
              <div className="aspect-[4/3] w-full bg-surface-elevated" />
              <div className="space-y-3 p-5">
                <div className="h-3 w-24 bg-surface-elevated" />
                <div className="h-6 w-3/4 bg-surface-elevated" />
                <div className="h-3 w-1/2 bg-surface-elevated" />
              </div>
            </div>
          ))}
        </div>
      ) : errorMessage ? (
        <div className="surface-card px-6 py-14 text-center">
          <p className="editorial-eyebrow mb-2 text-red-600 dark:text-red-400">
            Unable to Load Media
          </p>
          <h2 className="font-serif text-2xl text-foreground">
            Connection or Server Error
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-foreground-muted">
            {errorMessage}
          </p>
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
        hasActiveFilters ? (
          <div className="surface-card px-6 py-14 text-center">
            <p className="editorial-eyebrow mb-2">No Matches</p>
            <h2 className="font-serif text-2xl text-foreground">
              No media matches your filters
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-foreground-muted">
              Try clearing your search query or adjusting the media type,
              category, or publication status filters.
            </p>
            <div className="mt-6">
              <Button variant="primary" size="md" onClick={handleResetFilters}>
                Reset Filters
              </Button>
            </div>
          </div>
        ) : (
          <AdminEmptyState
            eyebrow="Empty Library"
            title="No media uploaded yet"
            description="Your archive does not have any photographs or films yet. Upload your first piece to get started."
            actionHref="/admin/upload"
            actionLabel="Upload Media"
          />
        )
      ) : (
        <>
          {/* Responsive Media Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => {
              const isVideo = item.mediaType === "video";

              return (
                <article
                  key={item._id}
                  className="group surface-card flex flex-col overflow-hidden transition-colors hover:border-border-strong"
                >
                  {/* Thumbnail */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-elevated">
                    {isVideo ? (
                      <video
                        src={item.url}
                        muted
                        playsInline
                        preload="metadata"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <Image
                        src={item.url}
                        alt={item.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    )}

                    {/* Media Type Badge */}
                    <span className="absolute top-3 left-3 border border-white/25 bg-black/60 px-2.5 py-1 font-mono text-[0.625rem] tracking-[0.14em] text-white uppercase backdrop-blur-sm">
                      {isVideo ? "Video" : "Photo"}
                    </span>

                    {/* Publication Status Badge */}
                    <span
                      className={`absolute top-3 right-3 border px-2.5 py-1 font-mono text-[0.625rem] tracking-[0.14em] uppercase backdrop-blur-sm ${
                        item.isPublished
                          ? "border-emerald-400/40 bg-emerald-950/70 text-emerald-200"
                          : "border-white/25 bg-black/60 text-zinc-200"
                      }`}
                    >
                      {item.isPublished ? "Published" : "Unpublished"}
                    </span>
                  </div>

                  {/* Card Details */}
                  <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                    <div>
                      <p className="editorial-eyebrow mb-2">
                        {item.category?.name ?? "Uncategorized"}
                      </p>
                      <h2 className="line-clamp-1 font-serif text-2xl font-normal text-foreground">
                        {item.title}
                      </h2>
                    </div>

                    <div className="flex items-center justify-between border-t border-border pt-3 font-mono text-[0.65rem] tracking-[0.12em] text-foreground-subtle uppercase">
                      <span>{isVideo ? "Film" : "Photograph"}</span>
                      <span>{formatDate(item.createdAt)}</span>
                    </div>

                    {/* Management Actions */}
                    <div className="flex flex-wrap items-center gap-2 border-t border-border pt-3">
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={togglingId === item._id}
                        onClick={() => handleTogglePublish(item)}
                        className="flex-1"
                      >
                        {togglingId === item._id
                          ? "Updating..."
                          : item.isPublished
                            ? "Unpublish"
                            : "Publish"}
                      </Button>
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => setEditingItem(item)}
                      >
                        Edit
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setDeletingItem(item)}
                        className="text-red-600 hover:bg-red-500/10 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                      >
                        Delete
                      </Button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Pagination */}
          {pagination && pagination.totalPages > 1 && (
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
              <p className="font-mono text-xs tracking-[0.14em] text-foreground-subtle uppercase">
                Page {pagination.page} of {pagination.totalPages}
              </p>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={!pagination.hasPrevPage}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                >
                  Previous
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={!pagination.hasNextPage}
                  onClick={() => setPage((p) => p + 1)}
                >
                  Next
                </Button>
              </div>
            </div>
          )}
        </>
      )}

      {editingItem && (
        <EditMediaModal
          item={editingItem}
          categories={categories}
          onClose={() => setEditingItem(null)}
          onSaved={handleItemSaved}
        />
      )}

      {deletingItem && (
        <DeleteMediaModal
          item={deletingItem}
          onClose={() => setDeletingItem(null)}
          onDeleted={handleItemDeleted}
        />
      )}
    </div>
  );
}
