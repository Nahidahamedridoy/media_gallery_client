"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { MotionConfig } from "framer-motion";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

export function PublicChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdminWorkspace =
    pathname.startsWith("/admin") && pathname !== "/admin/login";

  if (isAdminWorkspace) {
    return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
  }

  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </MotionConfig>
  );
}
