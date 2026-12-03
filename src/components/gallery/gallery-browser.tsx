"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  getPublicCategoriesRequest,
  getPublicGalleryRequest,
  type PaginationMeta,
  type PublicCategory,
  type PublicMediaItem,
} from "@/lib/api";
import { MediaCard } from "@/components/gallery/media-card";
import { Button } from "@/components/ui/button";

type TypeFilter = "" | "image" | "video";

const TYPE_OPTIONS: { value: TypeFilter; label: string }[] = [
  { value: "", label: "All" },
  { value: "image", label: "Photos" },
  { value: "video", label: "Videos" },
];

const PAGE_LIMIT = 12;

export function GalleryBrowser() {
  const [items, setItems] = React.useState<PublicMediaItem[]>([]);
  const [categories, setCategories] = React.useState<PublicCategory[]>([]);
  const [pagination, setPagination] = React.useState<PaginationMeta | null>(
    null
  );

  const [selectedCategory, setSelectedCategory] = React.useState<string>("");
  const [selectedType, setSelectedType] = React.useState<TypeFilter>("");
  const [searchInput, setSearchInput] = React.useState<string>("");
  const [debouncedSearch, setDebouncedSearch] = React.useState<string>("");
  const [page, setPage] = React.useState<number>(1);

  const [isLoading, setIsLoading] = React.useState<boolean>(true);
  const [isLoadingMore, setIsLoadingMore] = React.useState<boolean>(false);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);
  const [reloadKey, setReloadKey] = React.useState<number>(0);

  // Debounce search input
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
      setPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchInput]);

  // Fetch published categories
  React.useEffect(() => {
    let active = true;

    getPublicCategoriesRequest()
      .then((res) => {
        if (active) {
          setCategories(res.data);
        }
      })
      .catch(() => {
        // Non-blocking: "All" tab remains available
      });

    return () => {
      active = false;
    };
  }, [reloadKey]);

  // Fetch published media
  React.useEffect(() => {
    let active = true;

    const loadGallery = async () => {
      if (page === 1) {
        setIsLoading(true);
      } else {
        setIsLoadingMore(true);
      }
      setErrorMessage(null);

      try {
        const res = await getPublicGalleryRequest({
          page,
          limit: PAGE_LIMIT,
          mediaType: selectedType,
          category: selectedCategory,
          search: debouncedSearch,
        });

        if (!active) return;

        setItems((prev) => (page === 1 ? res.data : [...prev, ...res.data]));
        setPagination(res.pagination);
      } catch (error) {
        if (!active) return;
        setErrorMessage(
          error instanceof Error ? error.message : "Failed to load gallery."
        );
      } finally {
        if (active) {
          setIsLoading(false);
          setIsLoadingMore(false);
        }
      }
    };

    loadGallery();

    return () => {
      active = false;
    };
  }, [page, selectedType, selectedCategory, debouncedSearch, reloadKey]);

  const hasActiveFilters =
    selectedCategory !== "" || selectedType !== "" || debouncedSearch !== "";

  const handleCategoryChange = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setPage(1);
  };

  const handleTypeChange = (type: TypeFilter) => {
    setSelectedType(type);
    setPage(1);
  };

  const handleResetFilters = () => {
    setSelectedCategory("");
    setSelectedType("");
    setSearchInput("");
    setDebouncedSearch("");
    setPage(1);
  };

  const totalWorks = pagination?.total ?? items.length;

  return (
    <div>
      {/* Filter & Search Toolbar */}
      <div className="mb-10 space-y-6 border-b border-border pb-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Search Input */}
          <div className="relative w-full lg:max-w-sm">
            <label htmlFor="gallery-search" className="sr-only">
              Search media by title
            </label>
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
              className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-foreground-subtle"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              id="gallery-search"
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search archive by title..."
              className="h-11 w-full rounded-[var(--radius-sm)] border border-border bg-surface pr-10 pl-10 text-sm text-foreground placeholder:text-foreground-subtle transition-colors focus:border-accent focus:outline-none"
            />
            {searchInput && (
              <button
                type="button"
                onClick={() => {
                  setSearchInput("");
                  setDebouncedSearch("");
                  setPage(1);
                }}
                aria-label="Clear search"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 p-1 text-foreground-subtle transition-colors hover:text-foreground"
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
              </button>
            )}
          </div>

          {/* Media Type Filter (All / Photos / Videos) */}
          <div
            role="group"
            aria-label="Filter by media type"
            className="inline-flex w-fit items-center rounded-[var(--radius-sm)] border border-border bg-surface p-1"
          >
            {TYPE_OPTIONS.map((option) => {
              const active = selectedType === option.value;
              return (
                <button
                  key={option.label}
                  type="button"
                  onClick={() => handleTypeChange(option.value)}
                  aria-pressed={active}
                  className={`min-h-[38px] cursor-pointer rounded-[2px] px-4 py-1.5 text-xs font-medium tracking-[0.08em] uppercase transition-colors ${
                    active
                      ? "bg-foreground text-background"
                      : "text-foreground-muted hover:text-foreground"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Tabs & Result Count */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div
            role="tablist"
            aria-label="Filter by category"
            className="flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === ""}
              onClick={() => handleCategoryChange("")}
              className={`min-h-[38px] cursor-pointer rounded-[var(--radius-sm)] border px-3.5 py-1.5 text-xs font-medium tracking-[0.08em] uppercase transition-colors ${
                selectedCategory === ""
                  ? "border-accent bg-accent text-accent-foreground"
                  : "border-border bg-transparent text-foreground-muted hover:border-border-strong hover:text-foreground"
              }`}
            >
              All
            </button>

            {categories.map((category) => {
              const active = selectedCategory === category._id;
              return (
                <button
                  key={category._id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleCategoryChange(category._id)}
                  className={`min-h-[38px] cursor-pointer rounded-[var(--radius-sm)] border px-3.5 py-1.5 text-xs font-medium tracking-[0.08em] uppercase transition-colors ${
                    active
                      ? "border-accent bg-accent text-accent-foreground"
                      : "border-border bg-transparent text-foreground-muted hover:border-border-strong hover:text-foreground"
                  }`}
                >
                  {category.name}
                </button>
              );
            })}
          </div>

          <p className="font-mono text-xs tracking-[0.12em] text-foreground-subtle uppercase">
            {isLoading
              ? "Loading..."
              : `${totalWorks} ${totalWorks === 1 ? "Work" : "Works"}`}
          </p>
        </div>
      </div>

      {/* Content States */}
      {isLoading ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="surface-card overflow-hidden animate-pulse"
            >
              <div className="aspect-[4/3] w-full bg-surface-elevated" />
              <div className="space-y-3 p-6">
                <div className="h-3 w-24 bg-surface-elevated" />
                <div className="h-6 w-3/4 bg-surface-elevated" />
              </div>
            </div>
          ))}
        </div>
      ) : errorMessage ? (
        <div className="surface-card mx-auto max-w-xl px-6 py-16 text-center">
          <p className="editorial-eyebrow mb-3 text-red-600 dark:text-red-400">
            Connection Issue
          </p>
          <h2 className="editorial-title text-3xl">
            Unable to load the archive
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-foreground-muted">
            {errorMessage}
          </p>
          <div className="mt-7">
            <Button
              variant="primary"
              size="md"
              onClick={() => setReloadKey((k) => k + 1)}
            >
              Try Again
            </Button>
          </div>
        </div>
      ) : items.length > 0 ? (
        <AnimatePresence mode="wait">
          <motion.div
            key={`${selectedCategory}-${selectedType}-${debouncedSearch}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {items.map((item, idx) => (
                <MediaCard key={item._id} item={item} index={idx} />
              ))}
            </div>

            {/* Load More / Archive Footer */}
            <div className="mt-14 flex flex-col items-center gap-4 border-t border-border pt-10">
              <p className="font-mono text-xs tracking-[0.14em] text-foreground-subtle uppercase">
                Showing {items.length} of {totalWorks} works
              </p>
              {pagination?.hasNextPage && (
                <Button
                  variant="outline"
                  size="lg"
                  disabled={isLoadingMore}
                  onClick={() => setPage((p) => p + 1)}
                >
                  {isLoadingMore ? "Loading..." : "Load More Works"}
                </Button>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      ) : (
        <div className="surface-card mx-auto max-w-xl px-6 py-16 text-center">
          <p className="editorial-eyebrow mb-3">
            {hasActiveFilters ? "No Matching Works" : "Empty Archive"}
          </p>
          <h2 className="editorial-title text-3xl">
            {hasActiveFilters
              ? "Nothing found in this selection"
              : "No published works yet"}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-foreground-muted">
            {hasActiveFilters
              ? "No photographs or films match your current category, media type, or search criteria. Adjust your filters to explore the full archive."
              : "New photographs and visual studies will appear here once published."}
          </p>
          {hasActiveFilters && (
            <div className="mt-7">
              <Button variant="primary" size="md" onClick={handleResetFilters}>
                Reset Filters
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
