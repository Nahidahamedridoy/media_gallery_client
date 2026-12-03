import Image from "next/image";
import Link from "next/link";
import { buttonClasses } from "@/components/ui/button";

interface PreviewPlate {
  id: string;
  plate: string;
  title: string;
  category: string;
  aspectClass: string;
  imageUrl: string;
  alt: string;
}

const PREVIEW_PLATES: PreviewPlate[] = [
  {
    id: "plate-01",
    plate: "Plate I",
    title: "Veil of Cedar Mist",
    category: "Atmosphere",
    aspectClass: "aspect-[3/4]",
    imageUrl:
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=85",
    alt: "Fog drifting across layered forest ridges at dawn",
  },
  {
    id: "plate-02",
    plate: "Plate II",
    title: "Avenue After Rain",
    category: "Urban Stillness",
    aspectClass: "aspect-[4/3]",
    imageUrl:
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=1200&q=85",
    alt: "Quiet city perspective framed by architecture and soft haze",
  },
  {
    id: "plate-03",
    plate: "Plate III",
    title: "Nocturne Ridge",
    category: "Night Study",
    aspectClass: "aspect-[4/5]",
    imageUrl:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=85",
    alt: "Snow-dusted mountain peaks beneath a clear starlit sky",
  },
  {
    id: "plate-04",
    plate: "Plate IV",
    title: "Glass & Timber",
    category: "Architecture",
    aspectClass: "aspect-[1/1]",
    imageUrl:
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=85",
    alt: "Modern residential structure surrounded by tranquil greenery",
  },
  {
    id: "plate-05",
    plate: "Plate V",
    title: "Alpine Mirror",
    category: "Landscape",
    aspectClass: "aspect-[3/4]",
    imageUrl:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=85",
    alt: "Still alpine lake reflecting dramatic mountain cliffs",
  },
  {
    id: "plate-06",
    plate: "Plate VI",
    title: "Golden Clearing",
    category: "Natural Light",
    aspectClass: "aspect-[4/3]",
    imageUrl:
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=85",
    alt: "Sunlight breaking over an expansive mountain valley",
  },
];

export function CuratedPreviewSection() {
  return (
    <section className="section-editorial border-b border-border bg-surface/40">
      <div className="container-editorial">
        {/* Section Header */}
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="editorial-eyebrow mb-3">Curated Gallery Preview</p>
            <h2 className="editorial-title text-3xl sm:text-4xl md:text-5xl">
              Selected Archival Plates
            </h2>
          </div>

          <Link
            href="/gallery"
            className={buttonClasses({ variant: "outline", size: "md" })}
          >
            Open Full Gallery
          </Link>
        </div>

        {/* Responsive Masonry-Style Grid */}
        <div className="columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3 lg:gap-8 lg:space-y-8">
          {PREVIEW_PLATES.map((item) => (
            <figure
              key={item.id}
              className="group break-inside-avoid overflow-hidden border border-border bg-surface p-3 shadow-sm transition-all duration-300 hover:border-border-strong hover:shadow-md"
            >
              <div
                className={`relative w-full overflow-hidden bg-surface-elevated ${item.aspectClass}`}
              >
                <Image
                  src={item.imageUrl}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <figcaption className="flex items-baseline justify-between gap-4 px-1 pt-3.5 pb-1">
                <div>
                  <span className="font-serif text-lg text-foreground">
                    {item.title}
                  </span>
                </div>
                <span className="font-mono text-[0.65rem] tracking-[0.16em] text-foreground-subtle uppercase">
                  {item.plate} &middot; {item.category}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
