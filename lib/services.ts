import { BarChart3, LayoutTemplate, MousePointerClick, Target, Users, type LucideIcon } from "lucide-react";

export type ServiceAccent = "pink" | "orange" | "violet" | "lime" | "aqua";

export type Service = {
  number: string;
  icon: LucideIcon;
  kicker: string;
  title: string;
  description: string;
  goal: string;
  approach: string;
  href: string;
  accent: ServiceAccent;
};

export const services: Service[] = [
  {
    number: "01",
    goal: "Recibir consultas por Instagram o Facebook",
    approach: "Mostrá tu propuesta a personas con intereses afines y llevá la conversación a WhatsApp.",
    icon: MousePointerClick,
    kicker: "Publicidad que convierte",
    title: "Meta Ads",
    description: "Campañas en Facebook e Instagram para que tu marca aparezca frente a las personas correctas, en el momento justo.",
    href: "/meta-ads",
    accent: "pink",
  },
  {
    number: "02",
    goal: "Aparecer cuando buscan lo que vendo",
    approach: "Elegimos las búsquedas que muestran intención de compra y dirigimos a esas personas a tu sitio.",
    icon: Target,
    kicker: "Demanda activa",
    title: "Google Ads",
    description: "Capturamos búsquedas de personas que ya están buscando lo que ofrecés y las llevamos directo a tu negocio.",
    href: "/google-ads",
    accent: "orange",
  },
  {
    number: "03",
    goal: "Publicar con constancia en mis redes",
    approach: "Organizamos tus ideas en un calendario de publicaciones, historias y reels con la voz de tu marca.",
    icon: Users,
    kicker: "Comunidad que crece",
    title: "Community Manager",
    description: "Ordenamos tu presencia digital con estrategia, contenido y una voz de marca que genera conversación.",
    href: "/community-manager",
    accent: "violet",
  },
  {
    number: "04",
    goal: "Saber qué campañas traen clientes",
    approach: "Configuramos la medición de consultas y ventas para comparar canales y decidir dónde invertir.",
    icon: BarChart3,
    kicker: "Datos para decidir",
    title: "Data Tracking",
    description: "Entendé qué campañas generan resultados, cómo se comportan tus clientes y dónde está cada oportunidad.",
    href: "/data-tracking",
    accent: "lime",
  },
  {
    number: "05",
    goal: "Tener una web que genere consultas",
    approach: "Diseñamos una página que explica tu propuesta y facilita que te pidan un presupuesto.",
    icon: LayoutTemplate,
    kicker: "Presencia que convierte",
    title: "Sitios Web",
    description: "Diseñamos landing pages y sitios de varias páginas para que tu marca se vea profesional, cargue rápido y convierta visitas en consultas.",
    href: "/sitios-web",
    accent: "aqua",
  },
];
