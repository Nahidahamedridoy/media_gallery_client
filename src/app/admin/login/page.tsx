"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/auth/auth-provider";
import { Button } from "@/components/ui/button";

interface FormErrors {
  email?: string;
  password?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function AdminLoginPage() {
  const router = useRouter();
  const { login, isAuthenticated, isLoading: isSessionLoading } = useAuth();

  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [errors, setErrors] = React.useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  React.useEffect(() => {
    if (!isSessionLoading && isAuthenticated) {
      router.replace("/admin");
    }
  }, [isAuthenticated, isSessionLoading, router]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      nextErrors.email = "Email address is required.";
    } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (!password) {
      nextErrors.password = "Password is required.";
    } else if (password.length < 6) {
      nextErrors.password = "Password must be at least 6 characters.";
    }

    return nextErrors;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    try {
      const success = await login(email.trim(), password);
      if (success) {
        router.replace("/admin");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSessionLoading || isAuthenticated) {
    return (
      <section className="section-editorial">
        <div className="container-narrow">
          <div className="surface-card mx-auto flex max-w-md flex-col items-center justify-center px-6 py-16 text-center">
            <span
              aria-hidden="true"
              className="mb-4 h-6 w-6 animate-spin rounded-full border-2 border-border-strong border-t-accent"
            />
            <p className="editorial-eyebrow">
              {isAuthenticated ? "Redirecting to Admin" : "Checking Session"}
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section-editorial">
      <div className="container-editorial">
        <div className="mx-auto max-w-md">
          <div className="mb-8 text-center">
            <p className="editorial-eyebrow mb-3">Curator Access</p>
            <h1 className="editorial-title text-4xl sm:text-5xl">
              Admin <span className="italic text-accent">Sign In</span>
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-foreground-muted">
              Sign in with your administrator credentials to manage the
              photographic archive.
            </p>
          </div>

          <div className="surface-card p-6 shadow-md sm:p-8">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Email Field */}
              <div>
                <label
                  htmlFor="admin-email"
                  className="mb-2 block font-mono text-[0.6875rem] tracking-[0.16em] text-foreground-muted uppercase"
                >
                  Email Address
                </label>
                <input
                  id="admin-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    if (errors.email) {
                      setErrors((prev) => ({ ...prev, email: undefined }));
                    }
                  }}
                  placeholder="curator@atelier.archive"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "admin-email-error" : undefined}
                  className="h-11 w-full rounded-[var(--radius-sm)] border border-border bg-background px-3.5 text-sm text-foreground placeholder:text-foreground-subtle transition-colors focus:border-accent focus:outline-none"
                />
                {errors.email && (
                  <p
                    id="admin-email-error"
                    className="mt-1.5 text-xs text-red-600 dark:text-red-400"
                  >
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Password Field */}
              <div>
                <label
                  htmlFor="admin-password"
                  className="mb-2 block font-mono text-[0.6875rem] tracking-[0.16em] text-foreground-muted uppercase"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="admin-password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    value={password}
                    onChange={(event) => {
                      setPassword(event.target.value);
                      if (errors.password) {
                        setErrors((prev) => ({ ...prev, password: undefined }));
                      }
                    }}
                    placeholder="Enter your password"
                    aria-invalid={Boolean(errors.password)}
                    aria-describedby={
                      errors.password ? "admin-password-error" : undefined
                    }
                    className="h-11 w-full rounded-[var(--radius-sm)] border border-border bg-background pr-11 pl-3.5 text-sm text-foreground placeholder:text-foreground-subtle transition-colors focus:border-accent focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 p-1.5 text-foreground-subtle transition-colors hover:text-foreground"
                  >
                    {showPassword ? (
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
                        <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
                        <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
                        <line x1="2" x2="22" y1="2" y2="22" />
                      </svg>
                    ) : (
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p
                    id="admin-password-error"
                    className="mt-1.5 text-xs text-red-600 dark:text-red-400"
                  >
                    {errors.password}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                variant="primary"
                size="lg"
                disabled={isSubmitting}
                className="w-full"
              >
                {isSubmitting ? "Signing in..." : "Sign In"}
              </Button>
            </form>

            <div className="mt-6 border-t border-border pt-5 text-center">
              <Link
                href="/"
                className="font-mono text-[0.6875rem] tracking-[0.16em] text-foreground-subtle uppercase transition-colors hover:text-foreground"
              >
                &larr; Return to Public Gallery
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
