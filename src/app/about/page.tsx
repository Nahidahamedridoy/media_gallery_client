import type { Metadata } from "next";
import Link from "next/link";
import { AboutSection } from "@/components/home/about-section";

export const metadata: Metadata = {
  title: "About — Shotsby_anikkk Photographic Archive",
  description:
    "About Nazmul Islam Khan Anik and the Shotsby_anikkk photographic archive, social profiles, direct inquiries, and developer credit.",
};

export default function AboutPage() {
  return (
    <div className="pt-8 md:pt-12">
      <div className="container-editorial">
        <nav aria-label="Breadcrumb" className="pb-2">
          <ol className="flex items-center gap-2 font-mono text-[0.6875rem] tracking-[0.16em] text-foreground-subtle uppercase">
            <li>
              <Link href="/" className="transition-colors hover:text-foreground">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-foreground">
              About
            </li>
          </ol>
        </nav>
      </div>

      <AboutSection />
    </div>
  );
}
