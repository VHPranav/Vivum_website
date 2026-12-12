import type { PublicEvent } from "@/lib/cms-events";

export function UpcomingEvents({ events, title }: { events: PublicEvent[]; title: string }) {
  if (events.length === 0) return null;

  const date = new Intl.DateTimeFormat("en-GB", {
    dateStyle: "long",
    timeZone: "Europe/Podgorica",
  });

  return (
    <section id="events" aria-labelledby="events-title" className="bg-[#f1f0ec] py-16 md:py-24">
      <div className="container-page">
        <h2 id="events-title" className="display-m text-navy">{title}</h2>
        <ul className="mt-10 grid gap-8 md:grid-cols-2">
          {events.map((event) => (
            <li key={event._id} className="border-t border-navy/20 pt-6">
              <p className="text-sm text-muted"><time dateTime={event.startsAt}>{date.format(new Date(event.startsAt))}</time> · {event.venue}</p>
              <h3 className="mt-3 text-2xl font-medium text-navy">{event.title}</h3>
              <p className="mt-3 max-w-xl leading-relaxed">{event.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
