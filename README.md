# Impulso Marketing Studio

Sitio de la agencia en Next.js App Router, TypeScript y Tailwind CSS v4.

## Desarrollo

```sh
npm ci
npm run dev
```

Abrí [localhost:3000](http://localhost:3000). Para validar producción, ejecutá `npm run build` y después `npm start`.

## Edición de contenido

- `app/page.tsx` reúne la portada, los objetivos, los servicios, los planes, el proceso, la presentación del estudio, las preguntas y el contacto.
- `lib/services.ts` asocia cada servicio a su ruta, objetivo y recomendación. Las páginas en `app/<servicio>/page.tsx` comparten `components/service-page.tsx`.
- `lib/plans.ts` define los planes de publicidad y redes sociales. Los enlaces directos son `/#planes-publicidad` y `/#planes-community-manager`.
- `components/home-questions.tsx` contiene las preguntas generales.

### Publicar material aprobado

Cargá los archivos autorizados en `public/assets` y completá las listas correspondientes en `lib/portfolio.ts`. Usá rutas que comiencen por `/assets/`. Cada lista vacía oculta su bloque completo.

| Lista | Contenido |
| --- | --- |
| `clients` | Nombre y logo de la marca |
| `projects` | Cliente, desafío, trabajo, resultado verificado, período, imagen y enlace opcional |
| `testimonials` | Nombre, empresa y cita autorizada |
| `team` | Nombre, función y retrato |

No guardes documentación privada ni material pendiente de autorización en `public`. Revisá las imágenes y los datos en la vista previa antes de publicar.

## Movimiento

`components/motion-stage.tsx` combina un video con el fondo de `lib/scene.ts`. Cada servicio usa el nombre de su ruta para elegir sus archivos en `public/assets`. Por ejemplo, `meta-ads.mp4`, `meta-ads-sm.mp4` y `meta-ads.webp`. La portada usa `impulso`. La pausa se conserva durante la sesión. La preferencia de movimiento reducido activa la imagen estática hasta que el visitante elija reproducir.

## Contacto y medición

El formulario abre WhatsApp con un mensaje para revisar y enviar. El número se configura en `lib/whatsapp.ts`. La variable opcional `NEXT_PUBLIC_GTM_ID` permite cargar Google Tag Manager. Los eventos de contacto indican una acción en el sitio. Para comprobar mensajes recibidos o ventas, contrastá los eventos con las conversaciones o el registro comercial.
