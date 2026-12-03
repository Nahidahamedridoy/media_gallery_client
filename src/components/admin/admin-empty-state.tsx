import Link from "next/link";
import { buttonClasses } from "@/components/ui/button";

interface AdminEmptyStateProps {
  eyebrow?: string;
  title: string;
  description: string;
  actionHref?: string;
  actionLabel?: string;
}

export function AdminEmptyState({
  eyebrow = "Empty Archive",
  title,
  description,
  actionHref,
  actionLabel,
}: AdminEmptyStateProps) {
  return (
    <div className="surface-card flex flex-col items-center justify-center px-6 py-14 text-center">
      <div
        aria-hidden="true"
        className="mb-4 flex h-12 w-12 items-center justify-center border border-border-strong bg-surface-elevated text-foreground-subtle"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <circle cx="9" cy="9" r="2" />
          <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
        </svg>
      </div>
      <p className="editorial-eyebrow mb-2">{eyebrow}</p>
      <h3 className="font-serif text-2xl text-foreground">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-foreground-muted">
        {description}
      </p>
      {actionHref && actionLabel && (
        <div className="mt-6">
          <Link
            href={actionHref}
            className={buttonClasses({ variant: "primary", size: "md" })}
          >
            {actionLabel}
          </Link>
        </div>
      )}
    </div>
  );
}
