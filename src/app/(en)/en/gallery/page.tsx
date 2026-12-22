import { GalleryPage } from "@/components/pages/gallery";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("gallery", "en");

export default function Page() {
  return <GalleryPage locale="en" />;
}
