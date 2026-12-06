import Image from "next/image";
import { Arrow } from "@/components/ui/Kit";

export function AyurvedaIntroduction() {
  return (
    <section id="about-ayurveda" aria-labelledby="about-ayurveda-title" className="scroll-mt-24 bg-cream py-12 text-navy md:py-16">
      <div className="container-page">
        <div className="grid overflow-hidden rounded-2xl border border-navy/10 bg-white lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div className="relative aspect-[16/9] bg-mist lg:aspect-auto">
            <Image
              src="/images/ayurveda-introduction.webp"
              alt="Brass vessels, fresh leaves and linen arranged on warm stone"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>

          <div className="p-6 sm:p-9 xl:p-12">
            <h2 id="about-ayurveda-title" className="display-m">What is Ayurveda?</h2>
            <p className="mt-4 max-w-xl leading-relaxed">
              Ayurveda is a traditional system of medicine from India. It considers daily habits, diet, movement and individual needs together.
            </p>

            <div className="mt-6 border-l-2 border-gold bg-mist p-4 sm:p-5">
              <h3 className="text-lg font-medium">Your first AYUSH consultation</h3>
              <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm leading-relaxed marker:text-green-deep">
                <li>Talk through your goals and daily routine with a practitioner.</li>
                <li>Ask which treatments are available and may be suitable for you.</li>
                <li>Discuss the next steps before deciding how to proceed.</li>
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm font-medium">
              <a href="#pathways" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-navy px-5 py-2 text-white transition-colors hover:bg-navy-deep">
                Explore AYUSH clinics <Arrow className="h-4 w-4 shrink-0" />
              </a>
              <a href="https://www.nccih.nih.gov/health/ayurvedic-medicine-in-depth" className="link-u">
                Read the NCCIH overview
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
