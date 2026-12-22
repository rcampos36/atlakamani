import { RoomsPage } from "@/components/pages/rooms";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("rooms", "es");

export default function Page() {
  return <RoomsPage locale="es" />;
}
