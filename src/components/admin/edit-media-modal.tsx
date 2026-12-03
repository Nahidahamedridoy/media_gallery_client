"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ApiClientError,
  getAdminCategoriesRequest,
  updateAdminMediaRequest,
  type AdminCategory,
  type AdminMediaItem,
} from "@/lib/api";
import { useAuth } from "@/components/auth/auth-provider";
import { useToast } from "@/components/ui/toast-provider";
import { Button } from "@/components/ui/button";

interface EditMediaModalProps {
  item: AdminMediaItem;
  categories: AdminCategory[];
  onClose: () => void;
  onSaved: (updated: AdminMediaItem) => void;
}

export function EditMediaModal({
  item,
  categories: initialCategories,
  onClose,
  onSaved,
}: EditMediaModalProps) {
  const router = useRouter();
  const { token, logout } = useAuth();
  const { showToast } = useToast();

  const [categories, setCategories] =
    React.useState<AdminCategory[]>(initialCategories);
  const [isLoadingCategories, setIsLoadingCategories] = React.useState(true);
  const [categoryError, setCategoryError] = React.useState<string | null>(null);
  const [categoryReloadKey, setCategoryReloadKey] = React.useState(0);

  const [title, setTitle] = React.useState(item.title);
  const [description, setDescription] = React.useState(item.description ?? "");
  const [categoryId, setCategoryId] = React.useState(
    item.category?._id ?? ""
  );
  const [isPublished, setIsPublished] = React.useState(item.isPublished);
  const [titleError, setTitleError] = React.useState<string | null>(null);
  const [isSaving, setIsSaving] = React.useState(false);

  React.useEffect(() => {
    if (!token) return;
    let active = true;

    const loadCategories = async () => {
      setIsLoadingCategories(true);
      setCategoryError(null);
      try {
        const res = await getAdminCategoriesRequest(token);
        if (active) {
          setCategories(res.data);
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
        setCategoryError(
          error instanceof Error
            ? error.message
            : "Failed to load categories."
        );
      } finally {
        if (active) {
          setIsLoadingCategories(false);
        }
      }
    };

    loadCategories();

    return () => {
      active = false;
    };
  }, [token, categoryReloadKey, logout, router, showToast]);

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !isSaving) {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isSaving, onClose]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSaving) return;

    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setTitleError("Title is required.");
      return;
    }

    if (!token) return;
    setIsSaving(true);

    try {
      const response = await updateAdminMediaRequest(token, item._id, {
        title: trimmedTitle,
        description: description.trim(),
        category: categoryId || null,
        isPublished,
      });

      showToast({
        variant: "success",
        title: "Media updated",
        description: response.message || `"${response.data.title}" has been saved.`,
      });
      onSaved(response.data);
      onClose();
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
          : "Failed to update media item.";
      showToast({
        variant: "error",
        title: "Update failed",
        description: message,
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-media-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        aria-hidden="true"
        onClick={() => !isSaving && onClose()}
        className="fixed inset-0 bg-black/60 backdrop-blur-xs"
      />

      <div className="surface-card relative z-10 w-full max-w-lg p-6 shadow-lg sm:p-8">
        <div className="mb-6 flex items-start justify-between gap-4 border-b border-border pb-4">
          <div>
            <p className="editorial-eyebrow mb-1.5">Edit Metadata</p>
            <h2 id="edit-media-title" className="font-serif text-2xl text-foreground">
              Update Work Details
            </h2>
          </div>
          <button
            type="button"
            disabled={isSaving}
            onClick={onClose}
            aria-label="Close edit dialog"
            className="p-1.5 text-foreground-subtle transition-colors hover:text-foreground disabled:opacity-40"
          >
            <svg
              width="16"
              height="16"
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
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div>
            <label
              htmlFor="edit-title"
              className="mb-2 block font-mono text-[0.6875rem] tracking-[0.16em] text-foreground-muted uppercase"
            >
              Title
            </label>
            <input
              id="edit-title"
              type="text"
              value={title}
              disabled={isSaving}
              onChange={(e) => {
                setTitle(e.target.value);
                if (titleError) setTitleError(null);
              }}
              className="h-11 w-full rounded-[var(--radius-sm)] border border-border bg-background px-3.5 text-sm text-foreground focus:border-accent focus:outline-none"
            />
            {titleError && (
              <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                {titleError}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="edit-description"
              className="mb-2 block font-mono text-[0.6875rem] tracking-[0.16em] text-foreground-muted uppercase"
            >
              Description
            </label>
            <textarea
              id="edit-description"
              rows={3}
              value={description}
              disabled={isSaving}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-[var(--radius-sm)] border border-border bg-background p-3.5 text-sm text-foreground focus:border-accent focus:outline-none"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="edit-category"
                className="mb-2 block font-mono text-[0.6875rem] tracking-[0.16em] text-foreground-muted uppercase"
              >
                Category
              </label>
              <select
                id="edit-category"
                value={categoryId}
                disabled={isSaving || isLoadingCategories}
                onChange={(e) => setCategoryId(e.target.value)}
                className="h-11 w-full rounded-[var(--radius-sm)] border border-border bg-background px-3.5 text-sm text-foreground focus:border-accent focus:outline-none disabled:opacity-60"
              >
                {isLoadingCategories && categories.length === 0 ? (
                  <option value="">Loading categories...</option>
                ) : (
                  <option value="">Uncategorized</option>
                )}
                {categories.map((cat) => (
                  <option key={cat._id} value={cat._id}>
                    {cat.name}
                  </option>
                ))}
              </select>
              {categoryError && (
                <div className="mt-1.5 flex items-center justify-between gap-2 text-xs text-red-600 dark:text-red-400">
                  <span>{categoryError}</span>
                  <button
                    type="button"
                    onClick={() => setCategoryReloadKey((k) => k + 1)}
                    className="font-mono text-[0.65rem] uppercase underline"
                  >
                    Retry
                  </button>
                </div>
              )}
              {!isLoadingCategories &&
                !categoryError &&
                categories.length === 0 && (
                  <p className="mt-1.5 text-xs text-foreground-muted">
                    No categories yet.{" "}
                    <Link
                      href="/admin/categories"
                      onClick={onClose}
                      className="text-accent underline hover:opacity-80"
                    >
                      Create one
                    </Link>
                  </p>
                )}
            </div>

            <div>
              <span className="mb-2 block font-mono text-[0.6875rem] tracking-[0.16em] text-foreground-muted uppercase">
                Publication Status
              </span>
              <div className="grid h-11 grid-cols-2 rounded-[var(--radius-sm)] border border-border bg-background p-1">
                <button
                  type="button"
                  disabled={isSaving}
                  onClick={() => setIsPublished(true)}
                  className={`cursor-pointer rounded-[2px] text-xs font-medium tracking-[0.08em] uppercase transition-colors ${
                    isPublished
                      ? "bg-foreground text-background"
                      : "text-foreground-muted hover:text-foreground"
                  }`}
                >
                  Published
                </button>
                <button
                  type="button"
                  disabled={isSaving}
                  onClick={() => setIsPublished(false)}
                  className={`cursor-pointer rounded-[2px] text-xs font-medium tracking-[0.08em] uppercase transition-colors ${
                    !isPublished
                      ? "bg-foreground text-background"
                      : "text-foreground-muted hover:text-foreground"
                  }`}
                >
                  Unpublished
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-border pt-5">
            <Button
              type="button"
              variant="ghost"
              size="md"
              disabled={isSaving}
              onClick={onClose}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="md"
              isLoading={isSaving}
            >
              {isSaving ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
