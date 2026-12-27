import { authClient } from "./auth-client";

const API_URL = process.env.NEXT_PUBLIC_API_URL!;

// export class ApiError extends Error {
//   status: number;
//   constructor(status: number, message: string) {
//     super(message);
//     this.status = status;
//   }
// }

export class ApiError extends Error {
  status: number;
  details?: unknown;
  constructor(status: number, message: string, details?: unknown) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

let cached: { token: string; exp: number } | null = null;

const readExp = (token: string): number => {
  try {
    const base64 = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    return JSON.parse(atob(base64)).exp * 1000;
  } catch {
    return 0;
  }
};

export const getToken = async (): Promise<string | null> => {
  if (cached && cached.exp - Date.now() > 60_000) return cached.token;

  const { data } = await authClient.token();
  if (!data?.token) {
    cached = null;
    return null;
  }
  cached = { token: data.token, exp: readExp(data.token) };
  return cached.token;
};

export const clearToken = () => {
  cached = null;
};

type ApiInit = RequestInit & { auth?: boolean };
export async function apiFetch<T = unknown>(
  path: string,
  { auth = true, ...init }: ApiInit = {},
): Promise<T> {
  const token = auth ? await getToken() : null;
  const headers = new Headers(init.headers);

  if (token) headers.set("Authorization", `Bearer ${token}`);
  if (init.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const res = await fetch(`${API_URL}${path}`, { ...init, headers });
  const json = await res.json().catch(() => null);

  // if (!res.ok) {
  //   throw new ApiError(res.status, json?.message ?? "Request failed");
  // }

  if (!res.ok) {
    throw new ApiError(
      res.status,
      json?.message ?? "Request failed",
      json?.errors,
    );
  }
  return json as T;
}

// সার্ভারের ভ্যালিডেশন এরর থাকলে প্রথমটা, নইলে সাধারণ মেসেজ
export const getErrorMessage = (
  error: unknown,
  fallback = "Something went wrong",
) => {
  if (error instanceof ApiError) {
    const details = error.details;
    if (Array.isArray(details) && details[0]?.message) {
      return String(details[0].message);
    }
    return error.message;
  }
  return error instanceof Error ? error.message : fallback;
};
