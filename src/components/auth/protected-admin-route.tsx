"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/auth/auth-provider";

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
            <span
              aria-hidden="true"
              className="mb-4 h-6 w-6 animate-spin rounded-full border-2 border-border-strong border-t-accent"
            />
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
