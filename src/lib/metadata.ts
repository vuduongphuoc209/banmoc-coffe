import type { Metadata } from "next";
import { site } from "@/data/site";

export const defaultMetadata: Metadata = {
  title: {
    default: site.name,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: site.name,
    title: site.name,
    description: site.description,
  },
};
