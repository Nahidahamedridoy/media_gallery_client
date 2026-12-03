import { AdminEmptyState } from "@/components/admin/admin-empty-state";

export default function AdminUploadPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <div className="border-b border-border pb-6">
        <p className="editorial-eyebrow mb-2">Ingestion</p>
        <h1 className="editorial-title text-3xl sm:text-4xl">Upload Media</h1>
        <p className="mt-2 text-sm text-foreground-muted">
          Add new high-resolution photography or motion studies to the archive.
        </p>
      </div>

      <AdminEmptyState
        eyebrow="Upload Studio"
        title="Upload pipeline ready for integration"
        description="Direct media upload and metadata tagging will be enabled in the upcoming media management phase."
        actionHref="/admin"
        actionLabel="Return to Dashboard"
      />
    </div>
  );
}
