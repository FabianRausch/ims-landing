"use client";

import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/services";
import { whatsappMessage } from "@/lib/whatsapp";
import { WhatsappIcon } from "@/components/whatsapp-icon";

type Placement = "header" | "header_mobile" | "floating";
const styles = { header: "header-cta", header_mobile: "mobile-menu__cta", floating: "whatsapp-float" };

export function AdviceLink({ placement }: { placement: Placement }) {
  const path = usePathname();
  const service = services.find(item => item.href === path);
  const floating = placement === "floating";
  const topic = service?.title ?? "los servicios de Impulso Marketing Studio";
  return (
    <a className={styles[placement]} target="_blank" rel="noreferrer"
      href={whatsappMessage(`¡Hola! Quiero recibir asesoría gratuita sobre ${topic}.`)}
      aria-label={floating ? "Contactar por WhatsApp" : undefined}
      data-event="whatsapp_click" data-cta-location={placement} data-service-name={service?.title}>
      {floating ? <WhatsappIcon size={26} /> : <>Asesoría gratis <ArrowUpRight size={16} /></>}
    </a>
  );
}
