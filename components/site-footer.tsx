import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Instagram } from "lucide-react";
import { AdviceLink } from "@/components/advice-link";
import { phone } from "@/lib/whatsapp";

export function SiteFooter() {
  return (
    <>
      <footer className="site-footer">
        <div className="page-width site-footer__inner">
          <div>
            <Link className="brand brand--footer" href="/" aria-label="Impulso Marketing Studio, inicio"><span className="brand__mark-wrap"><Image width={56} height={56} src="/assets/impulso-circular.svg" alt="" /></span><span className="brand__wordmark">Impulso{" "}<span>Marketing Studio</span></span></Link>
            <p>Publicidad, contenido y datos para marcas que quieren crecer.</p>
          </div>
          <div className="footer__nav"><Link href="/#servicios">Servicios</Link><Link href="/#planes">Planes</Link><Link href="/#proceso">Proceso</Link><Link href="/#nosotros">Nosotros</Link><Link href="/#preguntas">Preguntas frecuentes</Link><Link href="/#contacto">Contacto</Link></div>
          <div className="footer__contact"><a href={"tel:" + phone.replaceAll(" ", "")} data-event="contact_click" data-method="phone" data-cta-location="footer">{phone}</a><a href="mailto:impulsemkt24@gmail.com" data-event="contact_click" data-method="email" data-cta-location="footer">impulsemkt24@gmail.com</a><a href="https://www.instagram.com/impulsomarketingstudio" target="_blank" rel="noreferrer" data-event="contact_click" data-method="instagram" data-cta-location="footer"><Instagram size={16} /> @impulsomarketingstudio</a></div>
          <div className="footer__bottom"><span>© {new Date().getFullYear()} Impulso Marketing Studio</span><a href="#top">Volver arriba <ArrowUpRight size={14} /></a></div>
        </div>
      </footer>
      <AdviceLink placement="floating" />
    </>
  );
}
