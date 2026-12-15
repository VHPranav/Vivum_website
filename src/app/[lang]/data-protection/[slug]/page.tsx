import { CatalogueRoute, catalogueMetadata, catalogueParams } from "@/components/catalogue/routes";

type Props = { params: Promise<{ lang: string; slug: string }> };

export const dynamicParams = true;
export const generateStaticParams = () => catalogueParams("data-protection");
export const generateMetadata = ({ params }: Props) => catalogueMetadata(params, "data-protection");
export default function Page({ params }: Props) {
  return <CatalogueRoute params={params} categoryId="data-protection" />;
}
