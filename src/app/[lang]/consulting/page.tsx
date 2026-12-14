import type { Metadata } from "next";
import { AreaRoute, areaMetadata } from "@/components/area/renderArea";

export async function generateMetadata({ params }: PageProps<"/[lang]/consulting">): Promise<Metadata> {
  return areaMetadata((await params).lang, "consulting");
}

export default async function Page({ params, searchParams }: PageProps<"/[lang]/consulting">) {
  const [{ lang }, { interest, solution }] = await Promise.all([params, searchParams]);
  return <AreaRoute lang={lang} id="consulting" enquiryCategory={typeof interest === "string" ? interest : undefined} solution={typeof solution === "string" ? solution : undefined} />;
}
