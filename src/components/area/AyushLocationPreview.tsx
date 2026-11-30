import { Arrow } from "@/components/ui/Kit";
import { ayushLocationPreviews } from "@/content/en/ayush-location-previews";

export function AyushLocationPreview({ location }: { location: keyof typeof ayushLocationPreviews }) {
  const preview = ayushLocationPreviews[location];
  return (
    <section aria-labelledby="clinic-preview-title" className="container-page pb-16">
      <div className="rounded-2xl bg-paper p-5 text-navy sm:p-8 lg:p-12">
        <div className="grid gap-6 lg:grid-cols-[1fr_22rem] lg:items-end">
          <div>
            <p className="label">{preview.location}</p>
            <h2 id="clinic-preview-title" className="display-m mt-3">Treatments and clinic details</h2>
            <p className="mt-4 max-w-xl leading-relaxed">{preview.note}</p>
          </div>
          <address className="border-t border-line pt-4 text-sm leading-relaxed not-italic lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
            <p className="font-medium">{preview.address}</p>
            <p className="mt-1">{preview.hours}</p>
            <a className="link-u mt-2 inline-block" href={`tel:${preview.phone.replaceAll(" ", "")}`}>{preview.phone}</a>
          </address>
        </div>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {preview.items.map((item) => (
            <li key={item.name} className="rounded-xl border border-line bg-white p-4">
              <h3 className="text-lg font-medium">{item.name}</h3>
              <p className="mt-2 text-sm">{item.description}</p>
              <p className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-sm font-medium">
                <span>{item.duration}</span><span>{item.price}</span>
              </p>
            </li>
          ))}
        </ul>
        <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
          <a href="#enquiry" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-navy px-4 py-2 font-medium text-white hover:bg-navy-deep">Send an enquiry <Arrow className="h-4 w-4" /></a>
          {preview.links.map((link) => <a key={link.href} href={link.href} className="link-u inline-flex min-h-11 items-center">{link.label}</a>)}
        </div>
      </div>
    </section>
  );
}
