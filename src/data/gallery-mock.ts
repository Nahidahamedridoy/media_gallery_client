export type MediaType = "photo" | "video";

export interface GalleryMediaItem {
  id: string;
  title: string;
  category: string;
  type: MediaType;
  thumbnailUrl: string;
  videoUrl?: string;
  alt: string;
  description: string;
  aspectRatio: "portrait" | "landscape" | "square" | "tall";
  year: string;
  duration?: string;
}

export const GALLERY_CATEGORIES = [
  "All",
  "Architecture",
  "Landscape",
  "Atmosphere",
  "Coastal",
  "Urban Stillness",
] as const;

export const GALLERY_MEDIA: GalleryMediaItem[] = [
  {
    id: "morning-mist-valley",
    title: "Morning Mist Over the Valley",
    category: "Landscape",
    type: "photo",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=85",
    alt: "Misty mountain valley illuminated by quiet morning light",
    description:
      "Captured just after first light as low-lying mist drifted between the granite walls, softening the valley floor into muted layers of slate and silver.",
    aspectRatio: "landscape",
    year: "2026",
  },
  {
    id: "solitude-in-concrete",
    title: "Solitude in Concrete",
    category: "Architecture",
    type: "photo",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=85",
    alt: "Minimalist glass and concrete architectural facade looking upward",
    description:
      "An upward study of monolithic geometry and skyward reflection, isolating the quiet rhythm of structural steel and glass against an overcast sky.",
    aspectRatio: "portrait",
    year: "2026",
  },
  {
    id: "tide-study-no-04",
    title: "Tide Study No. 04",
    category: "Coastal",
    type: "video",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=85",
    videoUrl:
      "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    alt: "Quiet ocean waves meeting pale shore under soft daylight",
    description:
      "A brief motion study observing rhythmic water movement and diffused coastal light along an empty shoreline.",
    aspectRatio: "landscape",
    year: "2026",
    duration: "01:42",
  },
  {
    id: "silent-interior",
    title: "Silent Interior",
    category: "Architecture",
    type: "photo",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1600&q=85",
    alt: "Warm sunlit minimalist interior with soft architectural shadows",
    description:
      "Afternoon sunlight enters a quiet room, tracing crisp diagonal planes across limewashed plaster and natural timber.",
    aspectRatio: "tall",
    year: "2025",
  },
  {
    id: "veil-of-cedar-mist",
    title: "Veil of Cedar Mist",
    category: "Atmosphere",
    type: "video",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1600&q=85",
    videoUrl:
      "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    alt: "Fog drifting across layered forest ridges at dawn",
    description:
      "Slow-moving fog weaves through high-elevation cedar ridges, recorded on a stationary tripod during early autumn.",
    aspectRatio: "portrait",
    year: "2025",
    duration: "02:18",
  },
  {
    id: "avenue-after-rain",
    title: "Avenue After Rain",
    category: "Urban Stillness",
    type: "photo",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=1600&q=85",
    alt: "Quiet city perspective framed by architecture and soft haze",
    description:
      "Minutes after a passing shower, wet stone and muted reflections quiet the geometry of the city avenue.",
    aspectRatio: "square",
    year: "2025",
  },
  {
    id: "nocturne-ridge",
    title: "Nocturne Ridge",
    category: "Atmosphere",
    type: "photo",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1600&q=85",
    alt: "Snow-dusted mountain peaks beneath a clear starlit sky",
    description:
      "Long-exposure study of alpine silhouettes beneath a clear winter sky, balancing deep obsidian shadow with starlit snow.",
    aspectRatio: "portrait",
    year: "2025",
  },
  {
    id: "glass-and-timber",
    title: "Glass & Timber Pavilion",
    category: "Architecture",
    type: "video",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1600&q=85",
    videoUrl:
      "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    alt: "Modern residential structure surrounded by tranquil greenery",
    description:
      "An architectural film following shifting daylight across cantilevered timber eaves and surrounding foliage.",
    aspectRatio: "landscape",
    year: "2025",
    duration: "03:05",
  },
  {
    id: "alpine-mirror",
    title: "Alpine Mirror",
    category: "Landscape",
    type: "photo",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1600&q=85",
    alt: "Still alpine lake reflecting dramatic mountain cliffs",
    description:
      "Windless morning water creates a near-symmetrical reflection of sheer limestone cliffs and high-altitude sky.",
    aspectRatio: "tall",
    year: "2024",
  },
  {
    id: "golden-clearing",
    title: "Golden Clearing",
    category: "Landscape",
    type: "photo",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1600&q=85",
    alt: "Sunlight breaking over an expansive mountain valley",
    description:
      "Warm late-afternoon light spills across a high mountain pass, illuminating distant ridges through thin atmospheric haze.",
    aspectRatio: "landscape",
    year: "2024",
  },
  {
    id: "monolith-light-study",
    title: "Monolith Light Study",
    category: "Urban Stillness",
    type: "video",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1600&q=85",
    videoUrl:
      "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    alt: "Atmospheric architectural and natural light study",
    description:
      "A contemplative study of shadow progression and quiet atmospheric contrast captured at dusk.",
    aspectRatio: "portrait",
    year: "2024",
    duration: "01:15",
  },
  {
    id: "low-tide-stillness",
    title: "Low Tide Stillness",
    category: "Coastal",
    type: "photo",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=85",
    alt: "Calm shoreline at low tide in soft coastal light",
    description:
      "Minimalist coastal horizon photographed at low tide, where wet sand and pale sky dissolve into a single tonal band.",
    aspectRatio: "square",
    year: "2024",
  },
];
