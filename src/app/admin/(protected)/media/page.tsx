import { AdminEmptyState } from "@/components/admin/admin-empty-state";

export default function AdminMediaPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <div className="border-b border-border pb-6">
        <p className="editorial-eyebrow mb-2">Collection</p>
        <h1 className="editorial-title text-3xl sm:text-4xl">Media Library</h1>
        <p className="mt-2 text-sm text-foreground-muted">
          Browse, filter, and curate archived photographs and films.
        </p>
      </div>

      <AdminEmptyState
        eyebrow="Media Management"
        title="Media Library workspace ready"
        description="Full media listing, editing, and publication controls will be connected in the upcoming phase."
        actionHref="/admin"
        actionLabel="Return to Dashboard"
      />
    </div>
  );
}
