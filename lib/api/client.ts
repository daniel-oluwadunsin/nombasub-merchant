import { getPersistedAuthTokens } from "@/features/auth/store/auth.store";

type RequestOptions = RequestInit & {
  auth?: boolean;
};

export type ApiEnvelope<T> = {
  status: "success" | "error";
  message: string;
  data: T;
};

export class ApiError extends Error {
  statusCode: number;
  data: unknown;

  constructor(message: string, statusCode: number, data?: unknown) {
    super(message);
    this.name = "ApiError";
    this.statusCode = statusCode;
    this.data = data;
  }
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

function resolveUrl(path: string) {
  if (!API_BASE_URL) {
    throw new ApiError("NEXT_PUBLIC_API_URL is not configured.", 500);
  }

  return `${API_BASE_URL.replace(/\/$/, "")}/${path.replace(/^\//, "")}`;
}

async function parseResponse<T>(response: Response): Promise<ApiEnvelope<T>> {
  const contentType = response.headers.get("content-type");
  const payload = contentType?.includes("application/json")
    ? ((await response.json()) as ApiEnvelope<T>)
    : ({
        status: response.ok ? "success" : "error",
        message: response.statusText,
        data: null as T,
      } satisfies ApiEnvelope<T>);

  if (!response.ok || payload.status === "error") {
    throw new ApiError(
      payload.message || "Something went wrong. Please try again.",
      response.status,
      payload.data,
    );
  }

  return payload;
}

export async function apiRequest<T>(
  path: string,
  { auth = true, headers, body, ...init }: RequestOptions = {},
) {
  const requestHeaders = new Headers(headers);

  if (body && !requestHeaders.has("Content-Type")) {
    requestHeaders.set("Content-Type", "application/json");
  }

  if (auth) {
    const { accessToken } = getPersistedAuthTokens();

    if (accessToken) {
      requestHeaders.set("Authorization", `Bearer ${accessToken}`);
    }
  }

  const response = await fetch(resolveUrl(path), {
    ...init,
    body,
    headers: requestHeaders,
  });

  return parseResponse<T>(response);
}
