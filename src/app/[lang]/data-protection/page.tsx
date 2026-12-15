import { CatalogueRoute, catalogueMetadata } from "@/components/catalogue/routes";

type Props = { params: Promise<{ lang: string }> };

export const generateMetadata = ({ params }: Props) => catalogueMetadata(params, "data-protection");
export default function Page({ params }: Props) {
  return <CatalogueRoute params={params} categoryId="data-protection" />;
}
