import { revalidateTag } from "next/cache";
import { timingSafeEqual } from "node:crypto";

// Sanity webhook target: publishes in the Studio refresh the site within seconds.
// Set SANITY_REVALIDATE_SECRET here and as the webhook's secret header (x-revalidate-secret).
export async function POST(request: Request) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  const given = request.headers.get("x-revalidate-secret") ?? "";
  const ok = !!secret && given.length === secret.length && timingSafeEqual(Buffer.from(given), Buffer.from(secret));
  if (!ok) return Response.json({ revalidated: false }, { status: 401 });
  revalidateTag("sanity", "max");
  return Response.json({ revalidated: true });
}
