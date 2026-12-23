import type { Viewport } from "next";
import type { ReactNode } from "react";
import { SiteDocument } from "@/components/layout/site-document";
import "../globals.css";

export const viewport: Viewport = { themeColor: "#faf7f0", viewportFit: "cover" };

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return <SiteDocument locale="en">{children}</SiteDocument>;
}
