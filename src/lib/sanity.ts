// Shared Sanity connection settings. The project id and dataset are public identifiers.
export const sanityProject = process.env.SANITY_PROJECT_ID || process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "lflok4yt";
export const sanityDataset = process.env.SANITY_DATASET || process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const sanityApiVersion = "2025-02-19";

/** Runs a published-perspective GROQ query. Returns null on any failure so callers fall back to static copy. */
export async function sanityQuery<T>(query: string, params: Record<string, unknown> = {}, tags: string[] = ["sanity"]): Promise<T | null> {
  if (!/^[a-z0-9]+$/.test(sanityProject) || !/^[a-z0-9_-]+$/.test(sanityDataset)) return null;
  const url = new URL(`https://${sanityProject}.api.sanity.io/v${sanityApiVersion}/data/query/${sanityDataset}`);
  url.searchParams.set("perspective", "published");
  url.searchParams.set("query", query);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(`$${k}`, JSON.stringify(v));
  const token = process.env.SANITY_READ_TOKEN;
  try {
    const res = await fetch(url, {
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      next: { revalidate: 60, tags },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return null;
    return ((await res.json()) as { result: T }).result ?? null;
  } catch {
    return null;
  }
}
