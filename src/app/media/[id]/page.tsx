import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ApiClientError,
  getPublicGalleryRequest,
  getPublicMediaByIdRequest,
} from "@/lib/api";
import { MediaViewer } from "@/components/media/media-viewer";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: PageProps<"/media/[id]">): Promise<Metadata> {
  const { id } = await params;

  try {
    const { data: item } = await getPublicMediaByIdRequest(id);
    return {
      title: `${item.title} — Shotsby_anikkk Photographic Archive`,
      description:
        item.description ||
        `View ${item.title} in the Shotsby_anikkk Photographic Archive.`,
    };
  } catch {
    return {
      title: "Work Not Found — Shotsby_anikkk Photographic Archive",
    };
  }
}

export default async function MediaDetailPage({
  params,
}: PageProps<"/media/[id]">) {
  const { id } = await params;

  let item;
  try {
    const res = await getPublicMediaByIdRequest(id);
    item = res.data;
  } catch (error) {
    if (error instanceof ApiClientError && (error.status === 404 || error.status === 400)) {
      notFound();
    }
    notFound();
  }

  let prevItem = null;
  let nextItem = null;
  let currentIndex = 0;
  let totalCount = 1;

  try {
    const listRes = await getPublicGalleryRequest({ limit: 50 });
    const list = listRes.data;
    const idx = list.findIndex((entry) => entry._id === item._id);
    if (idx !== -1 && list.length > 1) {
      currentIndex = idx;
      totalCount = list.length;
      prevItem = list[(idx - 1 + list.length) % list.length];
      nextItem = list[(idx + 1) % list.length];
    }
  } catch {
    // Adjacent navigation is optional if list fetch fails
  }

  return (
    <MediaViewer
      item={item}
      prevItem={prevItem}
      nextItem={nextItem}
      currentIndex={currentIndex}
      totalCount={totalCount}
    />
  );
}
