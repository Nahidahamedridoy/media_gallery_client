import { AdminEmptyState } from "@/components/admin/admin-empty-state";

export default function AdminSettingsPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <div className="border-b border-border pb-6">
        <p className="editorial-eyebrow mb-2">Preferences</p>
        <h1 className="editorial-title text-3xl sm:text-4xl">Settings</h1>
        <p className="mt-2 text-sm text-foreground-muted">
          Configure archive presentation, curator profile, and display defaults.
        </p>
      </div>

      <AdminEmptyState
        eyebrow="Archive Settings"
        title="Studio preferences"
        description="Gallery presentation and curator configuration options will be added in a future update."
        actionHref="/admin"
        actionLabel="Return to Dashboard"
      />
    </div>
  );
}
