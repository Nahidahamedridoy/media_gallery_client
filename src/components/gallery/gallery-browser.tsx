"use client";

import * as React from "react";
import {
  GALLERY_CATEGORIES,
  GALLERY_MEDIA,
  type MediaType,
} from "@/data/gallery-mock";
import { MediaCard } from "@/components/gallery/media-card";
import { Button } from "@/components/ui/button";

type TypeFilter = "all" | MediaType;

const TYPE_OPTIONS: { value: TypeFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "photo", label: "Photos" },
  { value: "video", label: "Videos" },
];

const INITIAL_VISIBLE_COUNT = 6;
const LOAD_MORE_STEP = 6;

export function GalleryBrowser() {
  const [selectedCategory, setSelectedCategory] = React.useState<string>("All");
  const [selectedType, setSelectedType] = React.useState<TypeFilter>("all");
  const [searchQuery, setSearchQuery] = React.useState<string>("");
  const [visibleCount, setVisibleCount] = React.useState<number>(
    INITIAL_VISIBLE_COUNT
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredItems = React.useMemo(() => {
    return GALLERY_MEDIA.filter((item) => {
      const matchesCategory =
        selectedCategory === "All" || item.category === selectedCategory;
      const matchesType =
        selectedType === "all" || item.type === selectedType;
      const matchesSearch =
        normalizedQuery === "" ||
        item.title.toLowerCase().includes(normalizedQuery);

      return matchesCategory && matchesType && matchesSearch;
    });
  }, [selectedCategory, selectedType, normalizedQuery]);

  const visibleItems = filteredItems.slice(0, visibleCount);
  const hasMore = visibleCount < filteredItems.length;
  const hasActiveFilters =
    selectedCategory !== "All" ||
    selectedType !== "all" ||
    normalizedQuery !== "";

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setVisibleCount(INITIAL_VISIBLE_COUNT);
  };

  const handleTypeChange = (type: TypeFilter) => {
    setSelectedType(type);
    setVisibleCount(INITIAL_VISIBLE_COUNT);
  };

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
    setVisibleCount(INITIAL_VISIBLE_COUNT);
  };

  const handleResetFilters = () => {
    setSelectedCategory("All");
    setSelectedType("all");
    setSearchQuery("");
    setVisibleCount(INITIAL_VISIBLE_COUNT);
  };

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
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Search archive by title..."
              className="h-10 w-full rounded-[var(--radius-sm)] border border-border bg-surface pr-9 pl-10 text-sm text-foreground placeholder:text-foreground-subtle transition-colors focus:border-accent focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setVisibleCount(INITIAL_VISIBLE_COUNT);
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
            className="inline-flex w-fit items-center border border-border bg-surface p-1 rounded-[var(--radius-sm)]"
          >
            {TYPE_OPTIONS.map((option) => {
              const active = selectedType === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => handleTypeChange(option.value)}
                  aria-pressed={active}
                  className={`px-4 py-1.5 text-xs font-medium tracking-[0.08em] uppercase rounded-[2px] transition-colors cursor-pointer ${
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
            {GALLERY_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleCategoryChange(category)}
                  className={`border px-3.5 py-1.5 text-xs font-medium tracking-[0.08em] uppercase rounded-[var(--radius-sm)] transition-colors cursor-pointer ${
                    active
                      ? "border-accent bg-accent text-accent-foreground"
                      : "border-border bg-transparent text-foreground-muted hover:border-border-strong hover:text-foreground"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <p className="font-mono text-xs tracking-[0.12em] text-foreground-subtle uppercase">
            {filteredItems.length}{" "}
            {filteredItems.length === 1 ? "Work" : "Works"}
          </p>
        </div>
      </div>

      {/* Masonry Grid or Empty State */}
      {visibleItems.length > 0 ? (
        <>
          <div className="columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3 lg:gap-8 lg:space-y-8">
            {visibleItems.map((item) => (
              <MediaCard key={item.id} item={item} />
            ))}
          </div>

          {/* Load More / Archive Footer */}
          <div className="mt-14 flex flex-col items-center gap-4 border-t border-border pt-10">
            <p className="font-mono text-xs tracking-[0.14em] text-foreground-subtle uppercase">
              Showing {visibleItems.length} of {filteredItems.length} works
            </p>
            {hasMore && (
              <Button
                variant="outline"
                size="lg"
                onClick={() => setVisibleCount((prev) => prev + LOAD_MORE_STEP)}
              >
                Load More Works
              </Button>
            )}
          </div>
        </>
      ) : (
        <div className="surface-card mx-auto max-w-xl px-6 py-16 text-center">
          <p className="editorial-eyebrow mb-3">No Matching Works</p>
          <h2 className="editorial-title text-3xl">
            Nothing found in this selection
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-foreground-muted">
            No photographs or films match your current category, media type, or
            search criteria. Adjust your filters to explore the full archive.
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
