"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/auth/auth-provider";
import { Spinner } from "@/components/ui/spinner";

export function ProtectedAdminRoute({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useAuth();

  React.useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.replace("/admin/login");
    }
  }, [isAuthenticated, isLoading, router]);

  if (isLoading || !isAuthenticated) {
    return (
      <section className="section-editorial">
        <div className="container-narrow">
          <div className="surface-card flex flex-col items-center justify-center px-6 py-20 text-center">
            <Spinner size="md" className="mb-4" />
            <p className="editorial-eyebrow">
              {isLoading ? "Verifying Session" : "Redirecting to Sign In"}
            </p>
          </div>
        </div>
      </section>
    );
  }

  return <>{children}</>;
}
