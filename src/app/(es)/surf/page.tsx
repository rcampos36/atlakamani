import { SurfPage } from "@/components/pages/surf";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("surf", "es");

export default function Page() {
  return <SurfPage locale="es" />;
}
