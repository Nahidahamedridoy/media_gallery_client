"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  ApiClientError,
  deleteAdminMediaRequest,
  type AdminMediaItem,
} from "@/lib/api";
import { useAuth } from "@/components/auth/auth-provider";
import { useToast } from "@/components/ui/toast-provider";
import { Button } from "@/components/ui/button";

interface DeleteMediaModalProps {
  item: AdminMediaItem;
  onClose: () => void;
  onDeleted: (deletedId: string) => void;
}

export function DeleteMediaModal({
  item,
  onClose,
  onDeleted,
}: DeleteMediaModalProps) {
  const router = useRouter();
  const { token, logout } = useAuth();
  const { showToast } = useToast();
  const [isDeleting, setIsDeleting] = React.useState(false);

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !isDeleting) {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isDeleting, onClose]);

  const handleConfirmDelete = async () => {
    if (isDeleting || !token) return;

    setIsDeleting(true);
    try {
      const response = await deleteAdminMediaRequest(token, item._id);
      showToast({
        variant: "success",
        title: "Media deleted",
        description:
          response.message || `"${item.title}" has been permanently removed.`,
      });
      onDeleted(item._id);
      onClose();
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
          : "Failed to delete media item.";
      showToast({
        variant: "error",
        title: "Delete failed",
        description: message,
      });
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-media-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        aria-hidden="true"
        onClick={() => !isDeleting && onClose()}
        className="fixed inset-0 bg-black/60 backdrop-blur-xs"
      />

      <div className="surface-card relative z-10 w-full max-w-md p-6 shadow-lg sm:p-7">
        <p className="editorial-eyebrow mb-2 text-red-600 dark:text-red-400">
          Confirm Deletion
        </p>
        <h2
          id="delete-media-title"
          className="font-serif text-2xl text-foreground"
        >
          Remove &ldquo;{item.title}&rdquo;?
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-foreground-muted">
          This action permanently deletes the {item.mediaType} from both the
          archive database and media storage. It cannot be undone.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-border pt-5">
          <Button
            type="button"
            variant="ghost"
            size="md"
            disabled={isDeleting}
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="primary"
            size="md"
            isLoading={isDeleting}
            onClick={handleConfirmDelete}
            className="!border-red-600 !bg-red-600 !text-white hover:!border-red-700 hover:!bg-red-700 dark:!border-red-500 dark:!bg-red-600 dark:hover:!bg-red-500"
          >
            {isDeleting ? "Deleting..." : "Delete Permanently"}
          </Button>
        </div>
      </div>
    </div>
  );
}
