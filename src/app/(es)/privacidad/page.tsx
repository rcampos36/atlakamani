import { LegalPage } from "@/components/pages/legal";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("privacy", "es");

export default function Page() {
  return <LegalPage locale="es" document="privacy" />;
}
