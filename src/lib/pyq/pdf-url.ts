
const PDF_BASE_URL = (
  process.env.NEXT_PUBLIC_PDF_BASE_URL ?? ""
).replace(/\/+$/, "");

export function getPdfUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) {
    return path;
  }

  const normalizedPath = path.startsWith("/")
    ? path
    : `/${path}`;

  // Cloudflare R2 uses uppercase "Gate" for GATE papers.
  const storagePath = normalizedPath.replace(
    /^\/assets\/pyq\/papers\/gate\//,
    "/assets/pyq/papers/Gate/",
  );

  return PDF_BASE_URL
    ? `${PDF_BASE_URL}${storagePath}`
    : normalizedPath;
}
