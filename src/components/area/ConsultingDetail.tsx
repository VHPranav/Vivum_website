import type { Content } from "@/content";

const cap = "text-[0.675rem] font-medium tracking-[0.02em] uppercase";

function List({ title, items }: { title: string; items: readonly (readonly [string, string])[] }) {
  return (
    <div>
      <h4 className={cap}>{title}</h4>
      <ul className="mt-3 border-t border-navy">
        {items.map(([k, v]) => (
          <li key={k} className="grid gap-1 border-b border-line py-3 text-[0.875rem] leading-snug md:grid-cols-[9rem_minmax(0,1fr)] md:gap-6"><strong className="font-medium">{k}</strong><span className="text-navy/80">{v}</span></li>
        ))}
      </ul>
    </div>
  );
}

function Plain({ title, items }: { title: string; items: readonly string[] }) {
  return (
    <div>
      <h4 className={cap}>{title}</h4>
      <ul className="mt-3 border-t border-navy">
        {items.map((x) => <li key={x} className="border-b border-line py-2.5 text-[0.875rem] leading-snug">{x}</li>)}
      </ul>
    </div>
  );
}

/** Extra detail for the Strategy and Process areas, shown as a collapsed block under the area row. */
export function ConsultingDetail({ area, content }: { area: "strategy" | "process"; content: Content }) {
  const { consultingDetail } = content.extras;
  const L = content.text.consultingLabels;
  const toggle = (
    <span aria-hidden="true" className="flex size-6 shrink-0 items-center justify-center border border-navy/30 text-base leading-none motion-safe:transition-transform group-open:rotate-45">+</span>
  );
  const summary = "flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-3 text-sm font-medium transition-colors hover:text-azure focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy [&::-webkit-details-marker]:hidden";

  if (area === "strategy") {
    const d = consultingDetail.strategy;
    return (
      <details className="group mt-2 border-t border-line">
        <summary className={summary}>{d.title}: {L.detailSuffix} {toggle}</summary>
        <div className="grid gap-10 pt-4 pb-4 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-5">
            <p className={cap}>{d.label}</p>
            <p className="mt-4 max-w-[30rem] text-[1.0625rem] leading-relaxed text-navy/80">{d.intro}</p>
            <ol className="mt-8 border-t border-navy">
              {d.documents.map(([k, v], i) => (
                <li key={k} className="grid grid-cols-[2rem_minmax(0,1fr)] border-b border-line py-3 text-[0.875rem] leading-snug"><span className="text-navy/50 tabular-nums">{String(i + 1).padStart(2, "0")}</span><span><strong className="font-medium">{k}.</strong> {v}</span></li>
              ))}
            </ol>
            <p className="mt-6 text-[0.8125rem] leading-relaxed text-navy/70">{d.note}</p>
          </div>
          <div className="space-y-8 lg:col-span-6 lg:col-start-7">
            <List title={d.stepsLabel} items={d.steps} />
            <List title={d.indicatorsLabel} items={d.indicators} />
            <Plain title={d.addOnsLabel} items={d.addOns} />
          </div>
        </div>
      </details>
    );
  }

  const d = consultingDetail.process;
  return (
    <details className="group mt-2 border-t border-line">
      <summary className={summary}>Four phases, measures and team trainings {toggle}</summary>
      <div className="pt-4 pb-4">
        <p className="max-w-[36rem] text-[1.0625rem] leading-relaxed text-navy/80">{d.intro}</p>
        <ol className="mt-8 border-t border-navy">
          {d.phases.map(([name, time, body, result], i) => (
            <li key={name} className="grid gap-x-10 gap-y-2 border-b border-line py-5 lg:grid-cols-12">
              <span className="text-[0.675rem] font-medium text-navy/50 tabular-nums lg:col-span-1">{String(i + 1).padStart(2, "0")}</span>
              <div className="lg:col-span-4"><h4 className="text-[1.125rem] leading-tight font-medium">{name}</h4><p className={`${cap} mt-2`}>{time}</p></div>
              <p className="text-[0.875rem] leading-relaxed text-navy/85 lg:col-span-4">{body}</p>
              <p className="text-[0.875rem] leading-relaxed lg:col-span-3"><span className={cap}>{L.detailResult}</span><br />{result}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 max-w-[40rem] text-[0.8125rem] leading-relaxed text-navy/75">{d.principles} {d.contracting}</p>
        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-5">
            <Plain title={d.measuresLabel} items={d.measures} />
            <p className="mt-3 text-[0.75rem] text-navy/65">{d.measuresNote}</p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7"><List title={d.trainingLabel} items={d.training} /></div>
        </div>
      </div>
    </details>
  );
}
