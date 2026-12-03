import { AdminEmptyState } from "@/components/admin/admin-empty-state";

export default function AdminCategoriesPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <div className="border-b border-border pb-6">
        <p className="editorial-eyebrow mb-2">Taxonomy</p>
        <h1 className="editorial-title text-3xl sm:text-4xl">Categories</h1>
        <p className="mt-2 text-sm text-foreground-muted">
          Organize your exhibition into curated thematic collections.
        </p>
      </div>

      <AdminEmptyState
        eyebrow="Category Index"
        title="Category management ready"
        description="Category creation, renaming, and archive organization will be connected in the upcoming phase."
        actionHref="/admin"
        actionLabel="Return to Dashboard"
      />
    </div>
  );
}
