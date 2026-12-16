import { pageMetadata } from "@/lib/seo";
import { ServicePage } from "@/components/service-page";

export const metadata = pageMetadata(
  "/google-ads",
  "Google Ads | Impulso Marketing Studio",
  "Campañas en Google para conectar con personas en el momento exacto en que buscan lo que ofrecés: búsqueda, Display, YouTube, Gmail y Maps.",
);

export default function GoogleAdsPage() {
  return (
    <ServicePage
      href="/google-ads"
      lead={["Elegimos las búsquedas que importan para tu negocio y creamos anuncios para que te encuentren en Google. Según tu objetivo, también podemos trabajar con Display, YouTube, Gmail y Maps."]}
      blocks={[
        {
          title: "¿Cómo se puede segmentar mi campaña?",
          intro: "En Google, la segmentación es muy potente y se divide principalmente en:",
          items: [
            "Palabras clave (Keywords): Basado en lo que la gente escribe en el buscador.",
            "Temas e intereses: Según los sitios que visitan o sus hábitos de navegación.",
            "Datos demográficos: Edad, género, ubicación e ingresos familiares.",
            "Remarketing: Mostrar anuncios a quienes ya visitaron tu web o usaron tu app.",
            "Segmentos de intención: Personas que están investigando activamente para comprar un producto.",
          ],
        },
        {
          title: "¿Qué necesito para poder publicar?",
          items: [
            "Una Cuenta de Google (Gmail).",
            "Un sitio web o una página de aterrizaje (landing page) a donde dirigir el tráfico.",
            "Un método de pago válido configurado en la plataforma (tarjeta de crédito/débito o cuenta bancaria, según el país).",
          ],
        },
      ]}
      faqs={[
        {
          question: "¿Qué plan me conviene si solo quiero Google Ads?",
          answer: "Pedinos una propuesta solo para Google con el botón de asesoría. El plan Base es para Meta. Si querés combinar canales, Pro permite sumar Google y Growth ya incluye ambas plataformas.",
        },
        {
          question: "¿Google me cobra cada vez que alguien ve mi anuncio?",
          answer: "Depende del tipo de campaña. Lo más común es el Pago por Clic (CPC), donde solo pagás si alguien entra a tu web. También existe el pago por cada mil impresiones (CPM), ideal para branding, o el pago por visualizaciones (CPV) en YouTube.",
        },
        {
          question: "¿Cómo se determina el costo de los anuncios?",
          answer: "Funciona mediante una subasta en tiempo real. El costo no depende solo de cuánto dinero ofrezcas (puja), sino también del Nivel de Calidad: Google premia que tu anuncio sea relevante y que tu página web sea buena.",
        },
        {
          question: "¿Puedo limitar mi inversión mensual?",
          answer: "Sí. El presupuesto diario es un promedio, así que algunos días podés gastar más y otros menos. En la mayoría de las campañas, si mantenés el mismo presupuesto durante todo el mes, el límite mensual de facturación es ese promedio multiplicado por 30,4.",
        },
        {
          question: "¿Qué pasa si mi presupuesto es bajo?",
          answer: "Un presupuesto acotado puede limitar la cantidad de clics. Podemos concentrarlo en búsquedas específicas, dentro de tu zona de atención, y revisar cuánto cuesta cada consulta.",
        },
        {
          question: "¿Cómo se realizan los pagos en Google Ads?",
          answer: "Los pagos se gestionan desde la sección de Facturación. Dependiendo de tu país, podés pagar de forma automática (se debita de tu tarjeta tras acumular gastos) o manual (cargás saldo previamente mediante tarjeta, transferencia o proveedores locales).",
        },
      ]}
      secondaryLink={{ href: "/#planes-publicidad", label: "Ver planes de publicidad" }}
      cta={{
        title: <>Que te encuentren<br /><em>cuando te buscan.</em></>,
        text: "Llevamos a tu negocio a las personas que ya están buscando lo que ofrecés en Google.",
      }}
    />
  );
}
