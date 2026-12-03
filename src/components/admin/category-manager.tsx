"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  ApiClientError,
  createAdminCategoryRequest,
  deleteAdminCategoryRequest,
  getAdminCategoriesRequest,
  updateAdminCategoryRequest,
  type AdminCategory,
} from "@/lib/api";
import { useAuth } from "@/components/auth/auth-provider";
import { useToast } from "@/components/ui/toast-provider";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { AdminEmptyState } from "@/components/admin/admin-empty-state";

function formatDate(isoDate?: string): string {
  if (!isoDate) return "—";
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

export function CategoryManager() {
  const router = useRouter();
  const { token, logout } = useAuth();
  const { showToast } = useToast();

  const [categories, setCategories] = React.useState<AdminCategory[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);
  const [reloadKey, setReloadKey] = React.useState(0);

  // Create form state
  const [newName, setNewName] = React.useState("");
  const [newDescription, setNewDescription] = React.useState("");
  const [createError, setCreateError] = React.useState<string | null>(null);
  const [isCreating, setIsCreating] = React.useState(false);

  // Edit modal state
  const [editingCategory, setEditingCategory] =
    React.useState<AdminCategory | null>(null);
  const [editName, setEditName] = React.useState("");
  const [editDescription, setEditDescription] = React.useState("");
  const [editError, setEditError] = React.useState<string | null>(null);
  const [isSavingEdit, setIsSavingEdit] = React.useState(false);

  // Delete modal state
  const [deletingCategory, setDeletingCategory] =
    React.useState<AdminCategory | null>(null);
  const [isDeleting, setIsDeleting] = React.useState(false);

  const handleUnauthorized = React.useCallback(
    (message: string) => {
      logout({ silent: true });
      showToast({
        variant: "error",
        title: "Session expired",
        description: message,
      });
      router.replace("/admin/login");
    },
    [logout, router, showToast]
  );

  // Fetch categories
  React.useEffect(() => {
    if (!token) return;
    let active = true;

    const loadCategories = async () => {
      setIsLoading(true);
      setErrorMessage(null);

      try {
        const res = await getAdminCategoriesRequest(token);
        if (active) {
          setCategories(res.data);
        }
      } catch (error) {
        if (!active) return;
        if (error instanceof ApiClientError && error.status === 401) {
          handleUnauthorized(error.message);
          return;
        }
        setErrorMessage(
          error instanceof Error
            ? error.message
            : "Failed to load categories."
        );
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    };

    loadCategories();

    return () => {
      active = false;
    };
  }, [token, reloadKey, handleUnauthorized]);

  // Escape key for modals
  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (editingCategory && !isSavingEdit) {
        setEditingCategory(null);
      } else if (deletingCategory && !isDeleting) {
        setDeletingCategory(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [editingCategory, isSavingEdit, deletingCategory, isDeleting]);

  const validateCategoryName = (
    name: string,
    excludeId?: string
  ): string | null => {
    const trimmed = name.trim();
    if (!trimmed) {
      return "Category name is required.";
    }
    if (trimmed.length < 2) {
      return "Category name must be at least 2 characters.";
    }
    if (trimmed.length > 60) {
      return "Category name cannot exceed 60 characters.";
    }

    const duplicate = categories.some(
      (cat) =>
        cat._id !== excludeId &&
        cat.name.trim().toLowerCase() === trimmed.toLowerCase()
    );
    if (duplicate) {
      return "A category with this name already exists.";
    }

    return null;
  };

  const handleCreate = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isCreating || !token) return;

    const nameError = validateCategoryName(newName);
    if (nameError) {
      setCreateError(nameError);
      return;
    }

    if (newDescription.trim().length > 300) {
      setCreateError("Description cannot exceed 300 characters.");
      return;
    }

    setCreateError(null);
    setIsCreating(true);

    try {
      const response = await createAdminCategoryRequest(token, {
        name: newName.trim(),
        description: newDescription.trim(),
      });

      setNewName("");
      setNewDescription("");
      setReloadKey((k) => k + 1);
      showToast({
        variant: "success",
        title: "Category created",
        description:
          response.message || `"${response.data.name}" added to categories.`,
      });
    } catch (error) {
      if (error instanceof ApiClientError && error.status === 401) {
        handleUnauthorized(error.message);
        return;
      }
      const message =
        error instanceof Error
          ? error.message
          : "Failed to create category.";
      setCreateError(message);
      showToast({
        variant: "error",
        title: "Creation failed",
        description: message,
      });
    } finally {
      setIsCreating(false);
    }
  };

  const openEditModal = (category: AdminCategory) => {
    setEditingCategory(category);
    setEditName(category.name);
    setEditDescription(category.description ?? "");
    setEditError(null);
  };

  const handleSaveEdit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!editingCategory || isSavingEdit || !token) return;

    const nameError = validateCategoryName(editName, editingCategory._id);
    if (nameError) {
      setEditError(nameError);
      return;
    }

    if (editDescription.trim().length > 300) {
      setEditError("Description cannot exceed 300 characters.");
      return;
    }

    setEditError(null);
    setIsSavingEdit(true);

    try {
      const response = await updateAdminCategoryRequest(
        token,
        editingCategory._id,
        {
          name: editName.trim(),
          description: editDescription.trim(),
        }
      );

      setEditingCategory(null);
      setReloadKey((k) => k + 1);
      showToast({
        variant: "success",
        title: "Category updated",
        description:
          response.message || `"${response.data.name}" has been updated.`,
      });
    } catch (error) {
      if (error instanceof ApiClientError && error.status === 401) {
        handleUnauthorized(error.message);
        return;
      }
      const message =
        error instanceof Error
          ? error.message
          : "Failed to update category.";
      setEditError(message);
      showToast({
        variant: "error",
        title: "Update failed",
        description: message,
      });
    } finally {
      setIsSavingEdit(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingCategory || isDeleting || !token) return;

    setIsDeleting(true);
    try {
      const response = await deleteAdminCategoryRequest(
        token,
        deletingCategory._id
      );
      const deletedName = deletingCategory.name;
      setDeletingCategory(null);
      setReloadKey((k) => k + 1);
      showToast({
        variant: "success",
        title: "Category deleted",
        description:
          response.message || `"${deletedName}" has been removed.`,
      });
    } catch (error) {
      if (error instanceof ApiClientError && error.status === 401) {
        handleUnauthorized(error.message);
        return;
      }
      const message =
        error instanceof Error
          ? error.message
          : "Failed to delete category.";
      showToast({
        variant: "error",
        title: "Delete failed",
        description: message,
      });
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="editorial-eyebrow mb-2">Taxonomy</p>
          <h1 className="editorial-title text-3xl sm:text-4xl">Categories</h1>
          <p className="mt-2 text-sm text-foreground-muted">
            Create and curate thematic collections for your photographic
            archive.
          </p>
        </div>

        <Button
          variant="outline"
          size="md"
          disabled={isLoading}
          onClick={() => setReloadKey((k) => k + 1)}
        >
          Refresh
        </Button>
      </div>

      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        {/* Create Category Form */}
        <section
          aria-label="Create category"
          className="surface-card p-6 lg:col-span-4"
        >
          <p className="editorial-eyebrow mb-1.5">New Collection</p>
          <h2 className="font-serif text-2xl text-foreground">
            Add Category
          </h2>

          <form onSubmit={handleCreate} noValidate className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="category-name"
                className="mb-1.5 block font-mono text-[0.65rem] tracking-[0.14em] text-foreground-muted uppercase"
              >
                Category Name
              </label>
              <input
                id="category-name"
                type="text"
                value={newName}
                disabled={isCreating}
                onChange={(e) => {
                  setNewName(e.target.value);
                  if (createError) setCreateError(null);
                }}
                placeholder="e.g. Architecture"
                className="h-10 w-full rounded-[var(--radius-sm)] border border-border bg-background px-3 text-sm text-foreground placeholder:text-foreground-subtle focus:border-accent focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="category-description"
                className="mb-1.5 block font-mono text-[0.65rem] tracking-[0.14em] text-foreground-muted uppercase"
              >
                Description (Optional)
              </label>
              <textarea
                id="category-description"
                rows={3}
                value={newDescription}
                disabled={isCreating}
                onChange={(e) => {
                  setNewDescription(e.target.value);
                  if (createError) setCreateError(null);
                }}
                placeholder="Brief curatorial note for this category..."
                className="w-full rounded-[var(--radius-sm)] border border-border bg-background p-3 text-sm text-foreground placeholder:text-foreground-subtle focus:border-accent focus:outline-none"
              />
            </div>

            {createError && (
              <p className="text-xs text-red-600 dark:text-red-400">
                {createError}
              </p>
            )}

            <Button
              type="submit"
              variant="primary"
              size="md"
              isLoading={isCreating}
              className="w-full"
            >
              {isCreating ? "Creating..." : "Create Category"}
            </Button>
          </form>
        </section>

        {/* Category List */}
        <section
          aria-label="Existing categories"
          className="space-y-4 lg:col-span-8"
        >
          <div className="flex items-center justify-between">
            <p className="editorial-eyebrow">
              {isLoading
                ? "Loading..."
                : `${categories.length} ${
                    categories.length === 1 ? "Category" : "Categories"
                  }`}
            </p>
          </div>

          {isLoading ? (
            <div className="space-y-3">
              {Array.from({ length: 4 }).map((_, idx) => (
                <div key={idx} className="surface-card space-y-3 p-5">
                  <Skeleton className="h-6 w-40" />
                  <Skeleton className="h-4 w-2/3" />
                  <Skeleton className="h-3 w-28" />
                </div>
              ))}
            </div>
          ) : errorMessage ? (
            <div className="surface-card px-6 py-12 text-center">
              <p className="editorial-eyebrow mb-2 text-red-600 dark:text-red-400">
                Unable to Load Categories
              </p>
              <p className="text-sm text-foreground-muted">{errorMessage}</p>
              <div className="mt-5">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => setReloadKey((k) => k + 1)}
                >
                  Try Again
                </Button>
              </div>
            </div>
          ) : categories.length === 0 ? (
            <AdminEmptyState
              eyebrow="No Categories"
              title="No categories created yet"
              description="Use the form on the left to create your first photographic category."
            />
          ) : (
            <div className="surface-card overflow-hidden">
              <ul className="divide-y divide-border">
                {categories.map((cat) => (
                  <li
                    key={cat._id}
                    className="flex flex-col gap-4 p-5 transition-colors hover:bg-surface-elevated/50 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="min-w-0 space-y-1.5">
                      <div className="flex flex-wrap items-baseline gap-2.5">
                        <h3 className="font-serif text-2xl text-foreground">
                          {cat.name}
                        </h3>
                        <span className="font-mono text-[0.65rem] tracking-[0.12em] text-foreground-subtle uppercase">
                          /{cat.slug}
                        </span>
                      </div>

                      {cat.description ? (
                        <p className="text-sm leading-relaxed text-foreground-muted">
                          {cat.description}
                        </p>
                      ) : (
                        <p className="text-xs italic text-foreground-subtle">
                          No description provided
                        </p>
                      )}

                      <p className="font-mono text-[0.65rem] tracking-[0.12em] text-foreground-subtle uppercase">
                        Created {formatDate(cat.createdAt)}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => openEditModal(cat)}
                      >
                        Edit
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setDeletingCategory(cat)}
                        className="text-red-600 hover:bg-red-500/10 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                      >
                        Delete
                      </Button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      </div>

      {/* Edit Category Modal */}
      {editingCategory && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="edit-category-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div
            aria-hidden="true"
            onClick={() => !isSavingEdit && setEditingCategory(null)}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          />

          <div className="surface-card relative z-10 w-full max-w-md p-6 shadow-lg sm:p-7">
            <p className="editorial-eyebrow mb-1.5">Edit Category</p>
            <h2
              id="edit-category-title"
              className="font-serif text-2xl text-foreground"
            >
              Update &ldquo;{editingCategory.name}&rdquo;
            </h2>

            <form
              onSubmit={handleSaveEdit}
              noValidate
              className="mt-5 space-y-4"
            >
              <div>
                <label
                  htmlFor="edit-cat-name"
                  className="mb-1.5 block font-mono text-[0.65rem] tracking-[0.14em] text-foreground-muted uppercase"
                >
                  Category Name
                </label>
                <input
                  id="edit-cat-name"
                  type="text"
                  value={editName}
                  disabled={isSavingEdit}
                  onChange={(e) => {
                    setEditName(e.target.value);
                    if (editError) setEditError(null);
                  }}
                  className="h-10 w-full rounded-[var(--radius-sm)] border border-border bg-background px-3 text-sm text-foreground focus:border-accent focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="edit-cat-desc"
                  className="mb-1.5 block font-mono text-[0.65rem] tracking-[0.14em] text-foreground-muted uppercase"
                >
                  Description
                </label>
                <textarea
                  id="edit-cat-desc"
                  rows={3}
                  value={editDescription}
                  disabled={isSavingEdit}
                  onChange={(e) => {
                    setEditDescription(e.target.value);
                    if (editError) setEditError(null);
                  }}
                  className="w-full rounded-[var(--radius-sm)] border border-border bg-background p-3 text-sm text-foreground focus:border-accent focus:outline-none"
                />
              </div>

              {editError && (
                <p className="text-xs text-red-600 dark:text-red-400">
                  {editError}
                </p>
              )}

              <div className="flex items-center justify-end gap-3 border-t border-border pt-4">
                <Button
                  type="button"
                  variant="ghost"
                  size="md"
                  disabled={isSavingEdit}
                  onClick={() => setEditingCategory(null)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  isLoading={isSavingEdit}
                >
                  {isSavingEdit ? "Saving..." : "Save Changes"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Category Confirmation Modal */}
      {deletingCategory && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-category-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div
            aria-hidden="true"
            onClick={() => !isDeleting && setDeletingCategory(null)}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          />

          <div className="surface-card relative z-10 w-full max-w-md p-6 shadow-lg sm:p-7">
            <p className="editorial-eyebrow mb-2 text-red-600 dark:text-red-400">
              Confirm Deletion
            </p>
            <h2
              id="delete-category-title"
              className="font-serif text-2xl text-foreground"
            >
              Delete &ldquo;{deletingCategory.name}&rdquo;?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-foreground-muted">
              Any media currently assigned to this category will remain in the
              library as uncategorized.
            </p>

            <div className="mt-7 flex items-center justify-end gap-3 border-t border-border pt-5">
              <Button
                type="button"
                variant="ghost"
                size="md"
                disabled={isDeleting}
                onClick={() => setDeletingCategory(null)}
              >
                Cancel
              </Button>
              <Button
                type="button"
                variant="primary"
                size="md"
                isLoading={isDeleting}
                onClick={handleConfirmDelete}
                className="!border-red-600 !bg-red-600 !text-white hover:!border-red-700 hover:!bg-red-700 dark:!border-red-500 dark:!bg-red-600 dark:hover:!bg-red-500"
              >
                {isDeleting ? "Deleting..." : "Delete Category"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
