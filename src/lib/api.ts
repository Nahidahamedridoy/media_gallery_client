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

async function parseJsonSafe(response: Response): Promise<Record<string, unknown> | null> {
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
    throw new ApiClientError("Unexpected response from authentication server.", 502);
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
    });
  } catch {
    throw new ApiClientError(
      "Unable to verify session with the server.",
      0
    );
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
    throw new ApiClientError("Unexpected response from authentication server.", 502);
  }

  return data as unknown as CurrentAdminResponse;
}
