"use client";

import { useEffect, useRef } from "react";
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
  const anchor = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const link = anchor.current;
    if (!floating || !link) return;

    // Solo observar la esquina que ocupa WhatsApp, sin medir la página en cada scroll.
    let observer: IntersectionObserver | undefined;
    function watchCorner(button: HTMLAnchorElement) {
      observer?.disconnect();
      if (window.innerWidth > 880) {
        button.removeAttribute("data-obstructed");
        return;
      }
      const { top, left } = button.getBoundingClientRect();
      const overlaps = new Set<Element>();
      observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) overlaps.add(entry.target);
          else overlaps.delete(entry.target);
        }
        button.toggleAttribute("data-obstructed", overlaps.size > 0);
      }, { rootMargin: `${8 - top}px 0px 0px ${8 - left}px` });

      const targets = document.querySelectorAll(
        "main a, main button, .goal-list, .faq, .process__steps, .contact-form, .plan-switch, .services__grid, .site-footer"
      );
      for (const target of targets) observer.observe(target);
    }
    const refresh = () => watchCorner(link);
    refresh();
    window.addEventListener("resize", refresh);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", refresh);
    };
  }, [floating, path]);

  return (
    <a ref={anchor} className={styles[placement]} target="_blank" rel="noreferrer"
      href={whatsappMessage(`¡Hola! Quiero recibir asesoría gratuita sobre ${topic}.`)}
      aria-label={floating ? "Contactar por WhatsApp" : undefined}
      data-event="whatsapp_click" data-cta-location={placement} data-service-name={service?.title}>
      {floating ? <WhatsappIcon size={26} /> : <>Asesoría gratis <ArrowUpRight size={16} /></>}
    </a>
  );
}
