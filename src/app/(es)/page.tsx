import { HomePage } from "@/components/pages/home";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("home", "es");

export default function Page() {
  return <HomePage locale="es" />;
}
