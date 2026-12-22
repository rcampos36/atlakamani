import { HomePage } from "@/components/pages/home";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("home", "en");

export default function Page() {
  return <HomePage locale="en" />;
}
