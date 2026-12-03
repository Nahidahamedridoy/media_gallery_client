export type AdminMediaType = "photo" | "video";
export type PublicationStatus = "published" | "unpublished";

export interface DashboardStats {
  totalMedia: number;
  totalPhotos: number;
  totalVideos: number;
  publishedMedia: number;
  unpublishedMedia: number;
  totalCategories: number;
}

export interface RecentUploadItem {
  id: string;
  title: string;
  category: string;
  type: AdminMediaType;
  status: PublicationStatus;
  thumbnailUrl: string;
  uploadedAt: string;
}

export const DASHBOARD_STATS: DashboardStats = {
  totalMedia: 48,
  totalPhotos: 36,
  totalVideos: 12,
  publishedMedia: 41,
  unpublishedMedia: 7,
  totalCategories: 6,
};

export const RECENT_UPLOADS: RecentUploadItem[] = [
  {
    id: "morning-mist-valley",
    title: "Morning Mist Over the Valley",
    category: "Landscape",
    type: "photo",
    status: "published",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80",
    uploadedAt: "2 hours ago",
  },
  {
    id: "solitude-in-concrete",
    title: "Solitude in Concrete",
    category: "Architecture",
    type: "photo",
    status: "published",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80",
    uploadedAt: "Yesterday",
  },
  {
    id: "tide-study-no-04",
    title: "Tide Study No. 04",
    category: "Coastal",
    type: "video",
    status: "unpublished",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80",
    uploadedAt: "2 days ago",
  },
  {
    id: "silent-interior",
    title: "Silent Interior",
    category: "Architecture",
    type: "photo",
    status: "published",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80",
    uploadedAt: "4 days ago",
  },
  {
    id: "veil-of-cedar-mist",
    title: "Veil of Cedar Mist",
    category: "Atmosphere",
    type: "video",
    status: "published",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=600&q=80",
    uploadedAt: "1 week ago",
  },
];
