import { ProtectedAdminRoute } from "@/components/auth/protected-admin-route";
import { AdminShell } from "@/components/admin/admin-shell";

export default function ProtectedAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectedAdminRoute>
      <AdminShell>{children}</AdminShell>
    </ProtectedAdminRoute>
  );
}
