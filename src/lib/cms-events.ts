import type { Locale } from "@/i18n/config";

export type PublicEvent = {
  _id: string;
  title: string;
  description: string;
  startsAt: string;
  venue: string;
};

function isUpcomingEvent(value: unknown): value is PublicEvent {
  if (!value || typeof value !== "object") return false;
  const event = value as Partial<PublicEvent>;
  return typeof event._id === "string"
    && typeof event.title === "string" && !!event.title.trim()
    && typeof event.description === "string" && !!event.description.trim()
    && typeof event.venue === "string" && !!event.venue.trim()
    && typeof event.startsAt === "string" && Date.parse(event.startsAt) > Date.now();
}

export async function getUpcomingEvents(locale: Locale): Promise<PublicEvent[]> {
  const project = process.env.SANITY_PROJECT_ID;
  const dataset = process.env.SANITY_DATASET;
  const token = process.env.SANITY_READ_TOKEN;
  if (!project || !/^[a-z0-9]+$/.test(project) || !dataset || !/^[a-z0-9_-]+$/.test(dataset)) return [];

  const endpoint = new URL(`https://${project}.api.sanity.io/v2025-02-19/data/query/${dataset}`);
  endpoint.searchParams.set("perspective", "published");
  endpoint.searchParams.set("$language", JSON.stringify(locale));
  endpoint.searchParams.set("query", '*[_type == "event" && language == $language && approved == true && archived != true && dateTime(startsAt) > dateTime(now())] | order(startsAt asc)[0...12]{_id,title,description,startsAt,venue}');

  try {
    const response = await fetch(endpoint, {
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return [];
    const { result } = await response.json();
    return Array.isArray(result) ? result.filter(isUpcomingEvent) : [];
  } catch {
    return [];
  }
}
