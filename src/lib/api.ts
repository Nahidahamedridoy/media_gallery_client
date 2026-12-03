export interface AdminUser {
  id: string;
  name: string;
  email: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  token: string;
  admin: AdminUser;
}

export interface CurrentAdminResponse {
  success: boolean;
  admin: AdminUser;
}

export interface AdminCategory {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateCategoryPayload {
  name: string;
  description?: string;
}

export interface UpdateCategoryPayload {
  name?: string;
  description?: string;
}

export interface CategoryMutationResponse {
  success: boolean;
  message: string;
  data: AdminCategory;
}

export interface DeleteCategoryResponse {
  success: boolean;
  message: string;
}

export interface AdminMediaCategoryRef {
  _id: string;
  name: string;
  slug: string;
}

export interface AdminMediaItem {
  _id: string;
  title: string;
  description: string;
  mediaType: "image" | "video";
  url: string;
  publicId: string;
  format?: string;
  size: number;
  category: AdminMediaCategoryRef | null;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface AdminMediaListResponse {
  success: boolean;
  data: AdminMediaItem[];
  pagination: PaginationMeta;
}

export interface AdminCategoriesListResponse {
  success: boolean;
  data: AdminCategory[];
}

export interface UploadMediaResponse {
  success: boolean;
  message: string;
  data: AdminMediaItem;
}

export interface UpdateMediaPayload {
  title?: string;
  description?: string;
  category?: string | null;
  isPublished?: boolean;
}

export interface UpdateMediaResponse {
  success: boolean;
  message: string;
  data: AdminMediaItem;
}

export interface DeleteMediaResponse {
  success: boolean;
  message: string;
}

export interface AdminMediaQuery {
  page?: number;
  limit?: number;
  mediaType?: "image" | "video" | "";
  category?: string;
  isPublished?: "true" | "false" | "";
  search?: string;
}

export interface PublicCategory {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  mediaCount?: number;
}

export interface PublicMediaItem {
  _id: string;
  title: string;
  description: string;
  mediaType: "image" | "video";
  url: string;
  format?: string;
  size: number;
  category: AdminMediaCategoryRef | null;
  createdAt: string;
  updatedAt: string;
}

export interface PublicGalleryQuery {
  page?: number;
  limit?: number;
  mediaType?: "image" | "video" | "";
  category?: string;
  search?: string;
}

export interface PublicGalleryListResponse {
  success: boolean;
  data: PublicMediaItem[];
  pagination: PaginationMeta;
}

export interface PublicCategoriesResponse {
  success: boolean;
  data: PublicCategory[];
}

export interface PublicMediaDetailResponse {
  success: boolean;
  data: PublicMediaItem;
}

export interface ApiErrorDetail {
  field?: string;
  message: string;
}

export class ApiClientError extends Error {
  status: number;
  details?: ApiErrorDetail[];

  constructor(message: string, status = 500, details?: ApiErrorDetail[]) {
    super(message);
    this.name = "ApiClientError";
    this.status = status;
    this.details = details;
  }
}

function getApiBaseUrl(): string {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL?.trim();
  if (!baseUrl) {
    throw new ApiClientError(
      "Backend API URL is not configured (NEXT_PUBLIC_API_URL).",
      500
    );
  }
  return baseUrl.replace(/\/+$/, "");
}

async function parseJsonSafe(
  response: Response
): Promise<Record<string, unknown> | null> {
  try {
    return (await response.json()) as Record<string, unknown>;
  } catch {
    return null;
  }
}

export async function loginAdminRequest(
  email: string,
  password: string
): Promise<LoginResponse> {
  const baseUrl = getApiBaseUrl();

  let response: Response;
  try {
    response = await fetch(`${baseUrl}/api/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email: email.trim(), password }),
    });
  } catch {
    throw new ApiClientError(
      "Unable to reach the authentication server. Please check your connection.",
      0
    );
  }

  const data = await parseJsonSafe(response);

  if (!response.ok) {
    const message =
      typeof data?.message === "string"
        ? data.message
        : "Authentication failed. Please try again.";
    const details = Array.isArray(data?.errors)
      ? (data.errors as ApiErrorDetail[])
      : undefined;
    throw new ApiClientError(message, response.status, details);
  }

  if (
    !data ||
    data.success !== true ||
    typeof data.token !== "string" ||
    !data.admin
  ) {
    throw new ApiClientError(
      "Unexpected response from authentication server.",
      502
    );
  }

  return data as unknown as LoginResponse;
}

export async function getCurrentAdminRequest(
  token: string
): Promise<CurrentAdminResponse> {
  const baseUrl = getApiBaseUrl();

  let response: Response;
  try {
    response = await fetch(`${baseUrl}/api/auth/me`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });
  } catch {
    throw new ApiClientError("Unable to verify session with the server.", 0);
  }

  const data = await parseJsonSafe(response);

  if (!response.ok) {
    const message =
      typeof data?.message === "string"
        ? data.message
        : "Session verification failed.";
    throw new ApiClientError(message, response.status);
  }

  if (!data || data.success !== true || !data.admin) {
    throw new ApiClientError(
      "Unexpected response from authentication server.",
      502
    );
  }

  return data as unknown as CurrentAdminResponse;
}

export async function getAdminMediaRequest(
  token: string,
  query: AdminMediaQuery = {}
): Promise<AdminMediaListResponse> {
  const baseUrl = getApiBaseUrl();
  const params = new URLSearchParams();

  if (query.page) params.set("page", String(query.page));
  if (query.limit) params.set("limit", String(query.limit));
  if (query.mediaType) params.set("mediaType", query.mediaType);
  if (query.category) params.set("category", query.category);
  if (query.isPublished) params.set("isPublished", query.isPublished);
  if (query.search?.trim()) params.set("search", query.search.trim());

  const qs = params.toString();
  const url = `${baseUrl}/api/admin/media${qs ? `?${qs}` : ""}`;

  let response: Response;
  try {
    response = await fetch(url, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });
  } catch {
    throw new ApiClientError(
      "Unable to reach the media server. Please check your connection.",
      0
    );
  }

  const data = await parseJsonSafe(response);

  if (!response.ok) {
    const message =
      typeof data?.message === "string"
        ? data.message
        : "Failed to load media library.";
    throw new ApiClientError(message, response.status);
  }

  if (!data || data.success !== true || !Array.isArray(data.data)) {
    throw new ApiClientError("Unexpected response from media server.", 502);
  }

  return data as unknown as AdminMediaListResponse;
}

export async function getAdminCategoriesRequest(
  token: string
): Promise<AdminCategoriesListResponse> {
  const baseUrl = getApiBaseUrl();

  let response: Response;
  try {
    response = await fetch(`${baseUrl}/api/admin/categories`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });
  } catch {
    throw new ApiClientError("Unable to load categories.", 0);
  }

  const data = await parseJsonSafe(response);

  if (!response.ok) {
    const message =
      typeof data?.message === "string"
        ? data.message
        : "Failed to load categories.";
    throw new ApiClientError(message, response.status);
  }

  if (!data || data.success !== true || !Array.isArray(data.data)) {
    throw new ApiClientError("Unexpected response from categories server.", 502);
  }

  return data as unknown as AdminCategoriesListResponse;
}

export function uploadAdminMediaRequest(
  token: string,
  formData: FormData,
  onProgress?: (percent: number) => void
): Promise<UploadMediaResponse> {
  const baseUrl = getApiBaseUrl();

  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", `${baseUrl}/api/admin/media`);
    xhr.setRequestHeader("Authorization", `Bearer ${token}`);

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable && onProgress) {
        const percent = Math.round((event.loaded / event.total) * 100);
        onProgress(percent);
      }
    };

    xhr.onload = () => {
      let parsed: Record<string, unknown> | null = null;
      try {
        parsed = JSON.parse(xhr.responseText) as Record<string, unknown>;
      } catch {
        parsed = null;
      }

      if (xhr.status >= 200 && xhr.status < 300) {
        if (parsed && parsed.success === true && parsed.data) {
          resolve(parsed as unknown as UploadMediaResponse);
          return;
        }
        reject(
          new ApiClientError("Unexpected response from upload server.", 502)
        );
        return;
      }

      const message =
        typeof parsed?.message === "string"
          ? parsed.message
          : "Media upload failed. Please try again.";
      const details = Array.isArray(parsed?.errors)
        ? (parsed.errors as ApiErrorDetail[])
        : undefined;
      reject(new ApiClientError(message, xhr.status, details));
    };

    xhr.onerror = () => {
      reject(
        new ApiClientError(
          "Network error while uploading media. Please check your connection.",
          0
        )
      );
    };

    xhr.send(formData);
  });
}

export async function updateAdminMediaRequest(
  token: string,
  id: string,
  payload: UpdateMediaPayload
): Promise<UpdateMediaResponse> {
  const baseUrl = getApiBaseUrl();

  let response: Response;
  try {
    response = await fetch(`${baseUrl}/api/admin/media/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new ApiClientError(
      "Unable to reach the media server. Please check your connection.",
      0
    );
  }

  const data = await parseJsonSafe(response);

  if (!response.ok) {
    const message =
      typeof data?.message === "string"
        ? data.message
        : "Failed to update media.";
    const details = Array.isArray(data?.errors)
      ? (data.errors as ApiErrorDetail[])
      : undefined;
    throw new ApiClientError(message, response.status, details);
  }

  if (!data || data.success !== true || !data.data) {
    throw new ApiClientError("Unexpected response from media server.", 502);
  }

  return data as unknown as UpdateMediaResponse;
}

export async function deleteAdminMediaRequest(
  token: string,
  id: string
): Promise<DeleteMediaResponse> {
  const baseUrl = getApiBaseUrl();

  let response: Response;
  try {
    response = await fetch(`${baseUrl}/api/admin/media/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  } catch {
    throw new ApiClientError(
      "Unable to reach the media server. Please check your connection.",
      0
    );
  }

  const data = await parseJsonSafe(response);

  if (!response.ok) {
    const message =
      typeof data?.message === "string"
        ? data.message
        : "Failed to delete media.";
    throw new ApiClientError(message, response.status);
  }

  if (!data || data.success !== true) {
    throw new ApiClientError("Unexpected response from media server.", 502);
  }

  return data as unknown as DeleteMediaResponse;
}

export async function createAdminCategoryRequest(
  token: string,
  payload: CreateCategoryPayload
): Promise<CategoryMutationResponse> {
  const baseUrl = getApiBaseUrl();

  let response: Response;
  try {
    response = await fetch(`${baseUrl}/api/admin/categories`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new ApiClientError(
      "Unable to reach the categories server. Please check your connection.",
      0
    );
  }

  const data = await parseJsonSafe(response);

  if (!response.ok) {
    const message =
      typeof data?.message === "string"
        ? data.message
        : "Failed to create category.";
    const details = Array.isArray(data?.errors)
      ? (data.errors as ApiErrorDetail[])
      : undefined;
    throw new ApiClientError(message, response.status, details);
  }

  if (!data || data.success !== true || !data.data) {
    throw new ApiClientError(
      "Unexpected response from categories server.",
      502
    );
  }

  return data as unknown as CategoryMutationResponse;
}

export async function updateAdminCategoryRequest(
  token: string,
  id: string,
  payload: UpdateCategoryPayload
): Promise<CategoryMutationResponse> {
  const baseUrl = getApiBaseUrl();

  let response: Response;
  try {
    response = await fetch(`${baseUrl}/api/admin/categories/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new ApiClientError(
      "Unable to reach the categories server. Please check your connection.",
      0
    );
  }

  const data = await parseJsonSafe(response);

  if (!response.ok) {
    const message =
      typeof data?.message === "string"
        ? data.message
        : "Failed to update category.";
    const details = Array.isArray(data?.errors)
      ? (data.errors as ApiErrorDetail[])
      : undefined;
    throw new ApiClientError(message, response.status, details);
  }

  if (!data || data.success !== true || !data.data) {
    throw new ApiClientError(
      "Unexpected response from categories server.",
      502
    );
  }

  return data as unknown as CategoryMutationResponse;
}

export async function deleteAdminCategoryRequest(
  token: string,
  id: string
): Promise<DeleteCategoryResponse> {
  const baseUrl = getApiBaseUrl();

  let response: Response;
  try {
    response = await fetch(`${baseUrl}/api/admin/categories/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  } catch {
    throw new ApiClientError(
      "Unable to reach the categories server. Please check your connection.",
      0
    );
  }

  const data = await parseJsonSafe(response);

  if (!response.ok) {
    const message =
      typeof data?.message === "string"
        ? data.message
        : "Failed to delete category.";
    throw new ApiClientError(message, response.status);
  }

  if (!data || data.success !== true) {
    throw new ApiClientError(
      "Unexpected response from categories server.",
      502
    );
  }

  return data as unknown as DeleteCategoryResponse;
}

export async function getPublicGalleryRequest(
  query: PublicGalleryQuery = {}
): Promise<PublicGalleryListResponse> {
  const baseUrl = getApiBaseUrl();
  const params = new URLSearchParams();

  if (query.page) params.set("page", String(query.page));
  if (query.limit) params.set("limit", String(query.limit));
  if (query.mediaType) params.set("mediaType", query.mediaType);
  if (query.category) params.set("category", query.category);
  if (query.search?.trim()) params.set("search", query.search.trim());

  const qs = params.toString();
  const url = `${baseUrl}/api/gallery${qs ? `?${qs}` : ""}`;

  let response: Response;
  try {
    response = await fetch(url, {
      method: "GET",
      cache: "no-store",
    });
  } catch {
    throw new ApiClientError(
      "Unable to reach the gallery server. Please check your connection.",
      0
    );
  }

  const data = await parseJsonSafe(response);

  if (!response.ok) {
    const message =
      typeof data?.message === "string"
        ? data.message
        : "Failed to load gallery.";
    throw new ApiClientError(message, response.status);
  }

  if (!data || data.success !== true || !Array.isArray(data.data)) {
    throw new ApiClientError("Unexpected response from gallery server.", 502);
  }

  return data as unknown as PublicGalleryListResponse;
}

export async function getFeaturedGalleryRequest(
  limit = 6
): Promise<{ success: boolean; data: PublicMediaItem[] }> {
  const baseUrl = getApiBaseUrl();

  let response: Response;
  try {
    response = await fetch(`${baseUrl}/api/gallery/featured?limit=${limit}`, {
      method: "GET",
      cache: "no-store",
    });
  } catch {
    throw new ApiClientError(
      "Unable to reach the gallery server. Please check your connection.",
      0
    );
  }

  const data = await parseJsonSafe(response);

  if (!response.ok) {
    const message =
      typeof data?.message === "string"
        ? data.message
        : "Failed to load featured works.";
    throw new ApiClientError(message, response.status);
  }

  if (!data || data.success !== true || !Array.isArray(data.data)) {
    throw new ApiClientError("Unexpected response from gallery server.", 502);
  }

  return data as unknown as { success: boolean; data: PublicMediaItem[] };
}

export async function getPublicCategoriesRequest(): Promise<PublicCategoriesResponse> {
  const baseUrl = getApiBaseUrl();

  let response: Response;
  try {
    response = await fetch(`${baseUrl}/api/gallery/categories`, {
      method: "GET",
      cache: "no-store",
    });
  } catch {
    throw new ApiClientError(
      "Unable to load gallery categories.",
      0
    );
  }

  const data = await parseJsonSafe(response);

  if (!response.ok) {
    const message =
      typeof data?.message === "string"
        ? data.message
        : "Failed to load categories.";
    throw new ApiClientError(message, response.status);
  }

  if (!data || data.success !== true || !Array.isArray(data.data)) {
    throw new ApiClientError("Unexpected response from gallery server.", 502);
  }

  return data as unknown as PublicCategoriesResponse;
}

export async function getPublicMediaByIdRequest(
  id: string
): Promise<PublicMediaDetailResponse> {
  const baseUrl = getApiBaseUrl();

  let response: Response;
  try {
    response = await fetch(`${baseUrl}/api/gallery/${id}`, {
      method: "GET",
      cache: "no-store",
    });
  } catch {
    throw new ApiClientError(
      "Unable to load media details.",
      0
    );
  }

  const data = await parseJsonSafe(response);

  if (!response.ok) {
    const message =
      typeof data?.message === "string"
        ? data.message
        : "Media not found.";
    throw new ApiClientError(message, response.status);
  }

  if (!data || data.success !== true || !data.data) {
    throw new ApiClientError("Unexpected response from gallery server.", 502);
  }

  return data as unknown as PublicMediaDetailResponse;
}
