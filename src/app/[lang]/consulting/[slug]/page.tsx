import { CatalogueRoute, catalogueMetadata, catalogueParams } from "@/components/catalogue/routes";

type Props = { params: Promise<{ lang: string; slug: string }> };

export const dynamicParams = true;
export const generateStaticParams = async () => [...(await catalogueParams("business-transformation")), { slug: "pricing" }];
export const generateMetadata = ({ params }: Props) => catalogueMetadata(params, "business-transformation");
export default function Page({ params }: Props) {
  return <CatalogueRoute params={params} categoryId="business-transformation" />;
}
