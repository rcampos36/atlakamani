import { RestaurantPage } from "@/components/pages/restaurant";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("restaurant", "en");

export default function Page() {
  return <RestaurantPage locale="en" />;
}
