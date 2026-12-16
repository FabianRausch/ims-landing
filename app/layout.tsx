import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { TrackingListener } from "@/components/tracking-listener";
import "./globals.css";
import "./studio.css";

export const metadata: Metadata = {
  title: "Impulso Marketing Studio | Publicidad, redes y diseño web en Córdoba",
  description: "Llevamos tu marca a otra órbita. Campañas en Meta y Google, gestión de redes, sitios web y medición para tu negocio.",
  icons: {
    icon: "/assets/impulso-circular.svg",
    shortcut: "/assets/impulso-circular.svg",
    apple: "/icon.png",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID;
  return (
    <html lang="es">
      <head>
        {gtmId ? (
          <script
            dangerouslySetInnerHTML={{
              __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${gtmId}');`,
            }}
          />
        ) : null}
      </head>
      <body>
        {gtmId ? (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            />
          </noscript>
        ) : null}
        <div className="site-shell">
          <SiteHeader />
          {children}
          <SiteFooter />
        </div>
        <TrackingListener />
        <Analytics />
      </body>
    </html>
  );
}
