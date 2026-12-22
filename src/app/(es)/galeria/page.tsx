import { GalleryPage } from "@/components/pages/gallery";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("gallery", "es");

export default function Page() {
  return <GalleryPage locale="es" />;
}
