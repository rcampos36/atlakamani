import { LegalPage } from "@/components/pages/legal";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("terms", "en");

export default function Page() {
  return <LegalPage locale="en" document="terms" />;
}
