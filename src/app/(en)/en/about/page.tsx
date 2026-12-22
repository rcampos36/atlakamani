import { AboutPage } from "@/components/pages/about";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("about", "en");

export default function Page() {
  return <AboutPage locale="en" />;
}
