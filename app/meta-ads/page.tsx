import { pageMetadata } from "@/lib/seo";
import { ServicePage } from "@/components/service-page";
import { adsPlans, adsPlansNote } from "@/lib/plans";

export const metadata = pageMetadata(
  "/meta-ads",
  "Meta Ads | Impulso Marketing Studio",
  "Campañas de publicidad en Facebook e Instagram para que tu marca aparezca frente a las personas correctas, en el momento justo.",
);

export default function MetaAdsPage() {
  return (
    <ServicePage
      href="/meta-ads"
      lead={["Armamos campañas en Instagram y Facebook para que las personas interesadas en tu propuesta puedan escribirte o comprar. Adaptamos los anuncios al feed, las historias y los reels."]}
      blocks={[
        {
          title: "¿Cómo se puede segmentar mi campaña?",
          intro: "Podés elegir tu público según:",
          items: [
            "Intereses y comportamientos (ej: personas interesadas en fitness, moda, tecnología, etc.).",
            "Datos demográficos (edad, género, ubicación).",
            "Públicos personalizados (ej: tus seguidores, lista de clientes, quienes visitaron tu web).",
            "Públicos similares (personas con características parecidas a tus clientes actuales).",
          ],
        },
        {
          title: "¿Qué necesito para poder publicar?",
          items: [
            "Una página de Facebook o cuenta de Instagram de tu negocio.",
            "Un Administrador Comercial de Meta.",
            "Un método de pago válido (tarjeta de crédito/débito o PayPal).",
          ],
        },
      ]}
      faqs={[
        {
          question: "¿Qué recibo el primer mes?",
          answer: "Con el plan Base definimos el público, redactamos los anuncios y activamos una campaña. Cada semana revisamos su rendimiento. Al cierre del mes recibís un reporte con la inversión, los resultados del objetivo elegido y los ajustes propuestos.",
        },
        {
          question: "¿Meta me cobra cada vez que alguien ve mi anuncio?",
          answer: "La forma de cobro depende de la configuración de tu campaña. El costo por clic o por consulta indica cuánto te costó conseguir ese resultado en promedio, aunque Meta facture por impresiones.",
        },
        {
          question: "¿Cómo se determina el costo de los anuncios?",
          answer: "Meta Ads funciona con un sistema de subasta, donde competís con otros anunciantes por la atención del mismo público. El precio varía según la demanda, tu segmentación y la calidad del anuncio.",
        },
        {
          question: "¿Puedo limitar mi inversión mensual?",
          answer: "Sí. Podés fijar un presupuesto total para un período o un promedio diario. Con el promedio, Meta puede gastar más unos días y menos otros. Si tenés un monto definido para todo el mes, revisamos las fechas y el presupuesto total antes de activar los anuncios.",
        },
        {
          question: "¿Qué pasa si mi presupuesto es bajo?",
          answer: "Tus anuncios se mostrarán menos veces y a menos personas. Aun así, con una buena segmentación y creatividad, se pueden lograr resultados interesantes incluso con poca inversión.",
        },
        {
          question: "¿Cómo se realizan los pagos en Meta Ads?",
          answer: "Los pagos se hacen con tarjeta de crédito, débito o PayPal directamente desde la plataforma.",
        },
      ]}
      plans={{
        eyebrow: "Publicidad online",
        title: <>Planes de Ads para<br /><em>tu campaña.</em></>,
        aside: "Elegí el plan que mejor encaje con el momento de tu negocio.",
        items: adsPlans,
        note: adsPlansNote,
      }}
      secondaryLink={{ href: "#planes", label: "Ver planes de publicidad" }}
      cta={{
        title: <>¿Listo para aparecer<br /><em>donde está tu cliente?</em></>,
        text: "Armamos campañas en Facebook e Instagram pensadas para tu negocio, tu público y tu presupuesto.",
      }}
    />
  );
}
