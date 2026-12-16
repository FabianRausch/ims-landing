import type { Metadata } from "next";
import { phone } from "@/lib/whatsapp";
import { services } from "@/lib/services";

export const siteUrl = "https://impulsomarketinglab.com";
const name = "Impulso Marketing Studio";
const organizationId = siteUrl + "/#agencia";

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const url = siteUrl + path;
  const image = siteUrl + "/assets/impulso-cohete.jpg";
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website", locale: "es_AR", siteName: name, url, title, description,
      images: [{ url: image, type: "image/jpeg", width: 1200, height: 630, alt: "Cohete de cristal rosa de Impulso Marketing Studio en órbita" }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export const agencySchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": organizationId,
  name,
  url: siteUrl,
  logo: siteUrl + "/assets/impulso-circular.svg",
  telephone: phone,
  email: "impulsemkt24@gmail.com",
  sameAs: ["https://www.instagram.com/impulsomarketingstudio"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Servicios de marketing digital",
    itemListElement: services.map(service => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        "@id": siteUrl + service.href + "#servicio",
        name: service.title,
        description: service.description,
        url: siteUrl + service.href,
        provider: { "@id": organizationId },
      },
    })),
  },
};
