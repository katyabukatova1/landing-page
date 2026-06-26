export const BS = "/belitsoft";

export function bs(path: string): string {
  if (path.startsWith("http") || path.startsWith("#")) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (normalized.startsWith(BS)) return normalized;
  return `${BS}${normalized}`;
}
