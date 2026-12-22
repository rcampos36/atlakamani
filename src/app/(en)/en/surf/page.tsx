import { SurfPage } from "@/components/pages/surf";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("surf", "en");

export default function Page() {
  return <SurfPage locale="en" />;
}
