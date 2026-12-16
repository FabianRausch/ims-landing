import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";
import { services } from "@/lib/services";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...services.map(service => service.href)].map(path => ({ url: siteUrl + path }));
}
