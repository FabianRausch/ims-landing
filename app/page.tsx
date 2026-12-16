import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import { ClientStrip, Portfolio, TeamPhotos } from "@/components/portfolio";
import { GoalFinder } from "@/components/goal-finder";
import { PlanPicker } from "@/components/plan-picker";
import { HomeQuestions } from "@/components/home-questions";
import { MotionStage } from "@/components/motion-stage";
import {
  ArrowUpRight,
  ChevronRight,
  ExternalLink,
  Sparkles,
} from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { PlanCard } from "@/components/plan-card";
import { ServiceCard } from "@/components/service-card";
import { WhatsappIcon } from "@/components/whatsapp-icon";
import { adsPlans, adsPlansNote, communityPlans } from "@/lib/plans";
import { services } from "@/lib/services";
import { whatsappMessage } from "@/lib/whatsapp";

export const metadata = pageMetadata(
  "/",
  "Impulso Marketing Studio | Publicidad, redes y diseño web en Córdoba",
  "Llevamos tu marca a otra órbita. Campañas en Meta y Google, gestión de redes, sitios web y medición para tu negocio.",
);

const process = [
  ["01", "Entendemos", "Conocemos tu negocio, tu audiencia y el resultado que querés alcanzar."],
  ["02", "Diseñamos", "Armamos una estrategia con mensajes, campañas y objetivos medibles."],
  ["03", "Activamos", "Lanzamos tus campañas y ponemos tu marca frente a la demanda real."],
  ["04", "Optimizamos", "Leemos los datos, mejoramos lo que funciona y ajustamos lo que no."],
];

export default function Home() {
  return (
      <main>
        <section className="hero" id="inicio">
          <div className="hero__content page-width">
            <div className="hero__copy reveal-up">
              <p className="eyebrow eyebrow--light"><span /> Agencia de marketing digital · Córdoba</p>
              <h1>Tu marca, <em>en órbita.</em></h1>
              <p className="hero__lead">Creamos estrategias de publicidad, contenido y diseño web para que más personas descubran tu negocio y se conviertan en clientes.</p>
              <div className="hero__actions">
                <a className="button button--bright" href={whatsappMessage("Hola! Quiero recibir asesoría gratuita sobre los servicios de Impulso Marketing Studio.")} target="_blank" rel="noreferrer" data-event="whatsapp_click" data-cta-location="hero">Quiero hacer crecer mi negocio <ArrowUpRight size={18} /></a>
                <a className="text-link text-link--light" href="#servicios">Ver servicios <ChevronRight size={17} /></a>
              </div>
            </div>
            <MotionStage />
          </div>
          <a className="hero__scroll" href="#intro" aria-label="Explorar objetivos de marketing"><span>Explorar</span><i /></a>
        </section>

        <ClientStrip />
        <GoalFinder />

        <section className="services section-pad" id="servicios">
          <div className="page-width">
            <div className="section-head"><div><p className="eyebrow"><span /> Lo que hacemos</p><h2>Nuestros <em>servicios.</em></h2></div><p className="section-head__aside">Un equipo estratégico para conectar tu negocio con las personas que ya están buscando lo que ofrecés.</p></div>
            <div className="services__grid">
              {services.map((service) => <ServiceCard service={service} key={service.number} />)}
            </div>
            <div className="services__footer"><span>También podemos ayudarte con</span><b>estrategia · web · creatividades · métricas · optimización</b><a href="#contacto">Hablemos de tu negocio <ArrowUpRight size={16} /></a></div>
          </div>
        </section>

        <Portfolio />

        <section className="spotlight page-width section-pad">
          <div className="spotlight__image"><Image width={800} height={976} sizes="(max-width: 720px) 85vw, 470px" src="/assets/strategy-editorial.jpg" alt="Herramientas de estrategia y planificación de marketing" /><span className="spotlight__caption">Estrategia antes que ruido.</span></div>
          <div className="spotlight__copy"><p className="eyebrow"><span /> Por qué elegir Impulso</p><h2>No adivinamos.<br /><em>Medimos.</em></h2><p>Acordamos qué cuenta como resultado para tu negocio, desde una consulta hasta una venta. Cruzamos esos datos con el costo de cada campaña para decidir qué ajustar y dónde invertir.</p><div className="spotlight__quote"><Sparkles size={19} /><span>Medimos desde el primer clic hasta la consulta y revisamos con vos qué mejorar.</span></div><a className="text-link" href="#proceso">Conocé nuestro proceso <ChevronRight size={17} /></a></div>
        </section>

        <section className="plans section-pad" id="planes">
          <div className="page-width">
            <div className="section-head section-head--light">
              <div>
                <p className="eyebrow eyebrow--light"><span /> Publicidad y contenido</p>
                <h2>Elegí <em>tu plan.</em></h2>
              </div>
              <p className="section-head__aside">Compará el alcance de cada propuesta y pedinos un presupuesto según lo que necesitás.</p>
            </div>

            <PlanPicker
              ads={
                <div className="plans__group">
                  <div className="plans__group-head">
                    <h3>Planes de Ads</h3>
                    <p>Base incluye Meta. Pro permite sumar Google y Growth combina las dos plataformas. <a className="plans__google" href={whatsappMessage("¡Hola! Quiero anunciarme solo en Google Ads. ¿Podemos evaluar un presupuesto?")} target="_blank" rel="noreferrer" data-event="whatsapp_click" data-service-name="Google Ads" data-cta-location="google_only">Consultar solo por Google Ads</a></p>
                  </div>
                  <div className="plans__grid">
                    {adsPlans.map((plan) => <PlanCard plan={plan} key={plan.name} />)}
                  </div>
                  <p className="plans__note">{adsPlansNote}</p>
                </div>
              }
              community={
                <div className="plans__group">
                  <div className="plans__group-head">
                    <h3>Planes de contenido</h3>
                    <p>Compará cuántas publicaciones y días de historias incluye cada plan por mes.</p>
                  </div>
                  <div className="plans__grid">
                    {communityPlans.map((plan) => <PlanCard plan={plan} key={plan.name} emphasizeVolume />)}
                  </div>
                </div>
              }
            />
          </div>
        </section>

        <section className="process section-pad" id="proceso">
          <div className="page-width">
            <div className="process__intro">
              <p className="eyebrow"><span /> Cómo trabajamos</p>
              <h2>Menos improvisación.<br /><em>Más impulso.</em></h2>
              <p>Un proceso claro para que sepas qué estamos haciendo, por qué lo hacemos y cómo impacta en tu negocio.</p>
            </div>
            <ol className="process__steps">
              {process.map(([number, title, description]) => (
                <li className="process__step" key={number}>
                  <span className="process__number" aria-hidden="true">{number}</span>
                  <div><h3>{title}</h3><p>{description}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section className="intro page-width section-pad" id="nosotros">
          <div className="intro__media">
            <div className="hero__visual">
              <div className="hero__image-frame"><Image width={760} height={864} sizes="(max-width: 720px) 85vw, 420px" src="/assets/hero-campaign.jpg" alt="Estrategia de campañas digitales de Impulso" /></div>
            </div>
          </div>
          <div className="intro__body">
            <p className="eyebrow"><span /> Sobre nosotros</p>
            <div className="intro__statement">
              <h2>Hacemos que tu presencia online <em>tenga dirección.</em></h2>
              <div>
                <p>Somos Impulso Marketing Studio, una agencia de marketing digital de Córdoba. Trabajamos con negocios que quieren que su presencia en redes y Google se traduzca en consultas.</p>
                <p>En Impulso, conectamos creatividad, pauta y datos para que cada acción tenga un propósito y cada peso invertido trabaje mejor.</p>
              </div>
            </div>
            <a className="text-link" href="#contacto">Contanos tu proyecto <ArrowUpRight size={17} /></a>
          </div>
        </section>

        <TeamPhotos />
        <HomeQuestions />

        <section className="contact section-pad" id="contacto"><div className="page-width"><div className="contact__layout"><div className="contact__heading"><p className="eyebrow"><span /> Tu próximo paso</p><h2>¿Hablamos de<br /><em>tu negocio?</em></h2><p>Contanos qué estás buscando y armamos juntos el próximo movimiento de tu marca.</p><div className="contact__direct"><a href={whatsappMessage("Hola! Quiero recibir asesoría sobre los servicios de Impulso Marketing Studio.")} target="_blank" rel="noreferrer" data-event="whatsapp_click" data-cta-location="contact"><WhatsappIcon size={18} /> Escribinos por WhatsApp <ArrowUpRight size={16} /></a><a href="mailto:impulsemkt24@gmail.com" data-event="contact_click" data-method="email" data-cta-location="contact"><ExternalLink size={18} /> impulsemkt24@gmail.com</a></div></div><ContactForm /></div></div></section>
      </main>
  );
}
