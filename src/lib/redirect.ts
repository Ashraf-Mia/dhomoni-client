export const getSafeRedirect = (raw: string | null, fallback = "/dashboard") =>
  raw && raw.startsWith("/") && !raw.startsWith("//") && !raw.startsWith("/\\")
    ? raw
    : fallback;
