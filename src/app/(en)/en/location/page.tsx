import { LocationPage } from "@/components/pages/location";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("location", "en");

export default function Page() {
  return <LocationPage locale="en" />;
}
