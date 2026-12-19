import type { PublicEvent } from "@/lib/cms-events";
import { Frame, FrameHead } from "./Frame";

export function UpcomingEvents({ events, title }: { events: PublicEvent[]; title: string }) {
  if (events.length === 0) return null;

  const date = new Intl.DateTimeFormat("en-GB", {
    dateStyle: "long",
    timeZone: "Europe/Podgorica",
  });

  return (
    <Frame id="events" labelledBy="events-title">
      <FrameHead id="events-title" title={title} />
      <ul className="grid border-t border-[#e8e6e3] md:grid-cols-2">
        {events.map((event) => (
          <li key={event._id} className="border-b border-[#e8e6e3] px-5 py-8 last:border-b-0 md:px-8 md:[&:nth-last-child(2):nth-child(odd)]:border-b-0">
            <p className="text-sm text-[#666]"><time dateTime={event.startsAt}>{date.format(new Date(event.startsAt))}</time> · {event.venue}</p>
            <h3 className="mt-3 text-xl font-medium text-[#111]">{event.title}</h3>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#666]">{event.description}</p>
          </li>
        ))}
      </ul>
    </Frame>
  );
}
