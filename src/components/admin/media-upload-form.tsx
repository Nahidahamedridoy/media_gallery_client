"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ApiClientError,
  getAdminCategoriesRequest,
  uploadAdminMediaRequest,
  type AdminCategory,
} from "@/lib/api";
import { useAuth } from "@/components/auth/auth-provider";
import { useToast } from "@/components/ui/toast-provider";
import { Button, buttonClasses } from "@/components/ui/button";

const IMAGE_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/avif",
]);

const VIDEO_MIME_TYPES = new Set([
  "video/mp4",
  "video/webm",
  "video/quicktime",
]);

const MAX_IMAGE_BYTES = 10 * 1024 * 1024; // 10 MB
const MAX_VIDEO_BYTES = 100 * 1024 * 1024; // 100 MB

interface FormErrors {
  file?: string;
  title?: string;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function MediaUploadForm() {
  const router = useRouter();
  const { token, logout } = useAuth();
  const { showToast } = useToast();

  const [categories, setCategories] = React.useState<AdminCategory[]>([]);
  const [isLoadingCategories, setIsLoadingCategories] = React.useState(true);
  const [categoryError, setCategoryError] = React.useState<string | null>(null);
  const [categoryReloadKey, setCategoryReloadKey] = React.useState(0);
  const [selectedFile, setSelectedFile] = React.useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = React.useState<string | null>(null);
  const [title, setTitle] = React.useState("");
  const [description, setDescription] = React.useState("");
  const [categoryId, setCategoryId] = React.useState("");
  const [isPublished, setIsPublished] = React.useState(true);
  const [errors, setErrors] = React.useState<FormErrors>({});

  const [isUploading, setIsUploading] = React.useState(false);
  const [uploadProgress, setUploadProgress] = React.useState(0);
  const fileInputRef = React.useRef<HTMLInputElement | null>(null);

  // Load categories from backend
  React.useEffect(() => {
    if (!token) return;
    let active = true;

    const loadCategories = async () => {
      setIsLoadingCategories(true);
      setCategoryError(null);

      try {
        const res = await getAdminCategoriesRequest(token);
        if (active) {
          setCategories(res.data);
        }
      } catch (error) {
        if (!active) return;
        if (error instanceof ApiClientError && error.status === 401) {
          logout({ silent: true });
          showToast({
            variant: "error",
            title: "Session expired",
            description: error.message,
          });
          router.replace("/admin/login");
          return;
        }
        setCategoryError(
          error instanceof Error
            ? error.message
            : "Failed to load categories."
        );
      } finally {
        if (active) {
          setIsLoadingCategories(false);
        }
      }
    };

    loadCategories();

    return () => {
      active = false;
    };
  }, [token, categoryReloadKey, logout, router, showToast]);

  // Revoke object URL on change or unmount
  React.useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const validateFile = (file: File): string | null => {
    const isImage = IMAGE_MIME_TYPES.has(file.type);
    const isVideo = VIDEO_MIME_TYPES.has(file.type);

    if (!isImage && !isVideo) {
      return "Unsupported file type. Allowed: JPEG, PNG, WebP, GIF, AVIF, MP4, WebM, MOV.";
    }

    if (file.size <= 0) {
      return "Selected file is empty.";
    }

    if (isImage && file.size > MAX_IMAGE_BYTES) {
      return "Image size exceeds the 10 MB limit.";
    }

    if (isVideo && file.size > MAX_VIDEO_BYTES) {
      return "Video size exceeds the 100 MB limit.";
    }

    return null;
  };

  const handleFileSelected = (file: File | null) => {
    if (!file) return;

    const fileError = validateFile(file);
    if (fileError) {
      setSelectedFile(null);
      setPreviewUrl(null);
      setErrors((prev) => ({ ...prev, file: fileError }));
      return;
    }

    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    setErrors((prev) => ({ ...prev, file: undefined }));
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    if (isUploading) return;
    const file = event.dataTransfer.files?.[0] ?? null;
    handleFileSelected(file);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: FormErrors = {};
    if (!selectedFile) {
      nextErrors.file = "Please select an image or video file.";
    } else {
      const fileErr = validateFile(selectedFile);
      if (fileErr) nextErrors.file = fileErr;
    }

    if (!title.trim()) {
      nextErrors.title = "Title is required.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0 || !selectedFile || !token) {
      return;
    }

    const formData = new FormData();
    formData.append("file", selectedFile);
    formData.append("title", title.trim());
    formData.append("description", description.trim());
    if (categoryId) {
      formData.append("category", categoryId);
    }
    formData.append("isPublished", String(isPublished));

    setIsUploading(true);
    setUploadProgress(0);

    try {
      const response = await uploadAdminMediaRequest(
        token,
        formData,
        (percent) => setUploadProgress(percent)
      );

      setUploadProgress(100);
      showToast({
        variant: "success",
        title: "Upload complete",
        description: response.message || `"${response.data.title}" added to the library.`,
      });

      router.push("/admin/media");
      router.refresh();
    } catch (error) {
      if (error instanceof ApiClientError && error.status === 401) {
        logout({ silent: true });
        showToast({
          variant: "error",
          title: "Session expired",
          description: error.message,
        });
        router.replace("/admin/login");
        return;
      }

      const message =
        error instanceof Error
          ? error.message
          : "Upload failed. Please try again.";
      showToast({
        variant: "error",
        title: "Upload failed",
        description: message,
      });
    } finally {
      setIsUploading(false);
    }
  };

  const isVideoFile = selectedFile ? VIDEO_MIME_TYPES.has(selectedFile.type) : false;

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="editorial-eyebrow mb-2">Ingestion</p>
          <h1 className="editorial-title text-3xl sm:text-4xl">Upload Media</h1>
          <p className="mt-2 text-sm text-foreground-muted">
            Add a high-resolution photograph or film to your archive.
          </p>
        </div>

        <Link
          href="/admin/media"
          className={buttonClasses({ variant: "outline", size: "md" })}
        >
          Back to Library
        </Link>
      </div>

      <form onSubmit={handleSubmit} noValidate className="surface-card p-6 sm:p-8 space-y-6">
        {/* File Dropzone */}
        <div>
          <span className="mb-2 block font-mono text-[0.6875rem] tracking-[0.16em] text-foreground-muted uppercase">
            Media File
          </span>

          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
            onClick={() => !isUploading && fileInputRef.current?.click()}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if ((e.key === "Enter" || e.key === " ") && !isUploading) {
                e.preventDefault();
                fileInputRef.current?.click();
              }
            }}
            aria-label="Select image or video file"
            className="flex cursor-pointer flex-col items-center justify-center border border-dashed border-border-strong bg-background/60 px-6 py-10 text-center transition-colors hover:border-accent hover:bg-surface-elevated/50"
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif,image/avif,video/mp4,video/webm,video/quicktime"
              disabled={isUploading}
              onChange={(e) => handleFileSelected(e.target.files?.[0] ?? null)}
              className="sr-only"
            />

            {selectedFile && previewUrl ? (
              <div className="w-full max-w-md space-y-4">
                <div className="relative mx-auto aspect-[16/10] w-full overflow-hidden border border-border bg-surface-elevated">
                  {isVideoFile ? (
                    <video
                      src={previewUrl}
                      controls
                      muted
                      className="h-full w-full object-contain bg-black"
                    />
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={previewUrl}
                      alt="Selected media preview"
                      className="h-full w-full object-contain"
                    />
                  )}
                </div>
                <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-foreground-muted">
                  <span className="font-medium text-foreground">
                    {selectedFile.name}
                  </span>
                  <span aria-hidden="true">&middot;</span>
                  <span className="font-mono">
                    {formatFileSize(selectedFile.size)}
                  </span>
                </div>
                <p className="font-mono text-[0.65rem] tracking-[0.14em] text-accent uppercase">
                  Click or drop another file to replace
                </p>
              </div>
            ) : (
              <>
                <p className="font-serif text-xl text-foreground">
                  Drop an image or video here, or click to browse
                </p>
                <p className="mt-2 font-mono text-[0.6875rem] tracking-[0.12em] text-foreground-subtle uppercase">
                  Images: JPEG, PNG, WebP, GIF, AVIF (max 10 MB) &middot; Videos: MP4, WebM, MOV (max 100 MB)
                </p>
              </>
            )}
          </div>

          {errors.file && (
            <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">
              {errors.file}
            </p>
          )}
        </div>

        {/* Title */}
        <div>
          <label
            htmlFor="upload-title"
            className="mb-2 block font-mono text-[0.6875rem] tracking-[0.16em] text-foreground-muted uppercase"
          >
            Title
          </label>
          <input
            id="upload-title"
            type="text"
            value={title}
            disabled={isUploading}
            onChange={(e) => {
              setTitle(e.target.value);
              if (errors.title) {
                setErrors((prev) => ({ ...prev, title: undefined }));
              }
            }}
            placeholder="e.g. Morning Mist Over the Valley"
            className="h-11 w-full rounded-[var(--radius-sm)] border border-border bg-background px-3.5 text-sm text-foreground placeholder:text-foreground-subtle focus:border-accent focus:outline-none"
          />
          {errors.title && (
            <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">
              {errors.title}
            </p>
          )}
        </div>

        {/* Description */}
        <div>
          <label
            htmlFor="upload-description"
            className="mb-2 block font-mono text-[0.6875rem] tracking-[0.16em] text-foreground-muted uppercase"
          >
            Description
          </label>
          <textarea
            id="upload-description"
            rows={4}
            value={description}
            disabled={isUploading}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Curatorial notes, lighting conditions, or location context..."
            className="w-full rounded-[var(--radius-sm)] border border-border bg-background p-3.5 text-sm text-foreground placeholder:text-foreground-subtle focus:border-accent focus:outline-none"
          />
        </div>

        {/* Category & Publication Status */}
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <div className="mb-2 flex items-center justify-between gap-2">
              <label
                htmlFor="upload-category"
                className="block font-mono text-[0.6875rem] tracking-[0.16em] text-foreground-muted uppercase"
              >
                Category
              </label>
              <Link
                href="/admin/categories"
                className="font-mono text-[0.625rem] tracking-[0.12em] text-accent uppercase hover:underline"
              >
                Manage Categories
              </Link>
            </div>
            <select
              id="upload-category"
              value={categoryId}
              disabled={isUploading || isLoadingCategories}
              onChange={(e) => setCategoryId(e.target.value)}
              className="h-11 w-full rounded-[var(--radius-sm)] border border-border bg-background px-3.5 text-sm text-foreground focus:border-accent focus:outline-none disabled:opacity-60"
            >
              {isLoadingCategories ? (
                <option value="">Loading categories...</option>
              ) : (
                <option value="">Uncategorized</option>
              )}
              {categories.map((cat) => (
                <option key={cat._id} value={cat._id}>
                  {cat.name}
                </option>
              ))}
            </select>
            {categoryError && (
              <div className="mt-1.5 flex items-center justify-between gap-2 text-xs text-red-600 dark:text-red-400">
                <span>{categoryError}</span>
                <button
                  type="button"
                  onClick={() => setCategoryReloadKey((k) => k + 1)}
                  className="font-mono text-[0.65rem] uppercase underline"
                >
                  Retry
                </button>
              </div>
            )}
            {!isLoadingCategories &&
              !categoryError &&
              categories.length === 0 && (
                <p className="mt-1.5 text-xs text-foreground-muted">
                  No categories exist yet.{" "}
                  <Link
                    href="/admin/categories"
                    className="text-accent underline hover:opacity-80"
                  >
                    Create a category
                  </Link>{" "}
                  or upload as Uncategorized.
                </p>
              )}
          </div>

          <div>
            <span className="mb-2 block font-mono text-[0.6875rem] tracking-[0.16em] text-foreground-muted uppercase">
              Publication Status
            </span>
            <div className="grid h-11 grid-cols-2 border border-border bg-background p-1 rounded-[var(--radius-sm)]">
              <button
                type="button"
                disabled={isUploading}
                onClick={() => setIsPublished(true)}
                className={`text-xs font-medium tracking-[0.08em] uppercase rounded-[2px] transition-colors cursor-pointer ${
                  isPublished
                    ? "bg-foreground text-background"
                    : "text-foreground-muted hover:text-foreground"
                }`}
              >
                Published
              </button>
              <button
                type="button"
                disabled={isUploading}
                onClick={() => setIsPublished(false)}
                className={`text-xs font-medium tracking-[0.08em] uppercase rounded-[2px] transition-colors cursor-pointer ${
                  !isPublished
                    ? "bg-foreground text-background"
                    : "text-foreground-muted hover:text-foreground"
                }`}
              >
                Unpublished
              </button>
            </div>
          </div>
        </div>

        {/* Upload Progress Bar */}
        {isUploading && (
          <div className="space-y-2 border-t border-border pt-4">
            <div className="flex items-center justify-between font-mono text-xs tracking-[0.12em] text-foreground-muted uppercase">
              <span>
                {uploadProgress < 100
                  ? "Uploading to archive..."
                  : "Processing media..."}
              </span>
              <span>{uploadProgress}%</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden bg-surface-elevated">
              <div
                className="h-full bg-accent transition-all duration-200"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* Submit */}
        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-border pt-6">
          <Link
            href="/admin/media"
            className={buttonClasses({ variant: "ghost", size: "md" })}
          >
            Cancel
          </Link>
          <Button
            type="submit"
            variant="primary"
            size="lg"
            isLoading={isUploading}
          >
            {isUploading ? "Uploading..." : "Upload Media"}
          </Button>
        </div>
      </form>
    </div>
  );
}
