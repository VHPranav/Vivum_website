import { CatalogueRoute, catalogueMetadata } from "@/components/catalogue/routes";

type Props = { params: Promise<{ lang: string }> };

export const generateMetadata = ({ params }: Props) => catalogueMetadata(params, "marketing-communications");
export default function Page({ params }: Props) {
  return <CatalogueRoute params={params} categoryId="marketing-communications" />;
}
