import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GALLERY_MEDIA } from "@/data/gallery-mock";
import { MediaViewer } from "@/components/media/media-viewer";

export function generateStaticParams() {
  return GALLERY_MEDIA.map((item) => ({ id: item.id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/media/[id]">): Promise<Metadata> {
  const { id } = await params;
  const item = GALLERY_MEDIA.find((entry) => entry.id === id);

  if (!item) {
    return {
      title: "Work Not Found — Atelier Photographic Archive",
    };
  }

  return {
    title: `${item.title} — Atelier Photographic Archive`,
    description: item.description,
  };
}

export default async function MediaDetailPage({
  params,
}: PageProps<"/media/[id]">) {
  const { id } = await params;
  const currentIndex = GALLERY_MEDIA.findIndex((entry) => entry.id === id);

  if (currentIndex === -1) {
    notFound();
  }

  const item = GALLERY_MEDIA[currentIndex];
  const totalCount = GALLERY_MEDIA.length;
  const prevItem =
    GALLERY_MEDIA[(currentIndex - 1 + totalCount) % totalCount];
  const nextItem = GALLERY_MEDIA[(currentIndex + 1) % totalCount];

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
