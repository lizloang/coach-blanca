# Coach Blanca Mejía · Sitio web

Sitio de una entrenadora personal en General Escobedo, Nuevo León. Su meta es convertir visitas en conversaciones de WhatsApp y posicionarse en búsquedas locales ("entrenadora personal en Apodaca", "en San Nicolás", etc.). La clienta edita el contenido sola desde un panel, sin tocar código.

> **EN:** Marketing site for a personal trainer in Monterrey's metro area. Next.js 16 (App Router, Cache Components), strict TypeScript, Tailwind CSS v4 and an embedded Sanity Studio so the client can edit everything. Built for local SEO (one page per municipality, LocalBusiness/FAQ/Service JSON-LD, sitemap), WhatsApp lead tracking, and a 100/100 Lighthouse score. CI runs lint, types, Vitest, Playwright and Lighthouse CI.

## Stack

| Capa      | Elección                                  | Por qué                                                               |
| --------- | ----------------------------------------- | --------------------------------------------------------------------- |
| Framework | Next.js 16 (App Router, Cache Components) | Páginas estáticas rápidas con contenido que se actualiza sin redeploy |
| Lenguaje  | TypeScript estricto                       | Un solo modelo de contenido tipado para la web y el CMS               |
| Estilos   | Tailwind CSS v4                           | Tokens de marca en `globals.css` (`@theme`)                           |
| CMS       | Sanity, Studio embebido en `/admin`       | Blanca edita planes, precios, FAQ, testimonios y fotos                |
| Pruebas   | Vitest + Playwright + Lighthouse CI       | Lógica, flujos clave en desktop y móvil, y calidad (a11y, SEO)        |
| Hosting   | Netlify                                   | Plan gratuito permite uso comercial                                   |

## Arquitectura

```
src/
  app/
    (site)/                     Sitio público (layout propio con fuentes, header, footer)
      page.tsx                  Portada
      entrenadora-personal/[municipio]/   Una página por municipio (SEO local)
      aviso-de-privacidad/
      opengraph-image.tsx       Imagen para compartir, generada con next/og
    admin/[[...tool]]/          Sanity Studio
    api/revalidate/             Webhook de Sanity → revalida el contenido
    sitemap.ts · robots.ts
  components/                   UI y secciones de la página
  content/defaults.ts           Contenido por defecto (la web funciona sin Sanity)
  lib/
    content.ts                  getSiteContent(): Sanity + caché ("use cache" + cacheTag)
    merge.ts                    Mezcla lo editado en Sanity sobre los defaults
    schema.ts                   JSON-LD (LocalBusiness, FAQPage, Service, Breadcrumbs)
    whatsapp.ts                 Links wa.me con mensaje "EMPEZAR - <origen>"
  sanity/                       Cliente, consultas GROQ y esquemas del Studio
tests/
  unit/                         Vitest
  e2e/                          Playwright
```

Decisiones que vale la pena mencionar:

- **Contenido con respaldo.** `getSiteContent()` pide todo a Sanity en una sola consulta y lo mezcla sobre `content/defaults.ts`. Un campo vacío en el Studio nunca deja un hueco en la página, y si Sanity no responde el sitio sigue arriba con los defaults.
- **Caché y publicación.** La consulta está en una función `"use cache"` con `cacheTag("sanity")`. Cuando Blanca publica, un webhook firmado llama a `/api/revalidate`, que ejecuta `revalidateTag`. Sin webhook, el contenido se refresca cada hora.
- **Leads con origen.** Cada botón de WhatsApp manda un mensaje distinto (`EMPEZAR - vi tu página (Apodaca)`, `EMPEZAR - me interesa: Asesoría online`), así Blanca sabe de qué página y plan viene cada cliente sin herramientas extra.
- **SEO local.** Páginas por municipio con título, descripción, canonical y texto propios; schema `LocalBusiness` en todo el sitio, `Service` + `BreadcrumbList` por municipio, `FAQPage` en la portada; enlaces internos entre municipios. En municipios solo en línea se oculta el plan presencial.
- **Testimonios con permiso.** Un testimonio solo aparece si está marcado "Tengo su permiso por escrito". Sin testimonios ni fotos, esas secciones no se muestran.
- **Salud responsable.** Aviso visible de que el entrenamiento no sustituye la atención médica.

## Desarrollo

Requiere Node 22.

```bash
npm install
cp .env.example .env.local   # opcional: sin Sanity usa el contenido por defecto
npm run dev                  # http://localhost:3000
```

| Comando                                                       | Qué hace                                           |
| ------------------------------------------------------------- | -------------------------------------------------- |
| `npm run lint` · `npm run typecheck` · `npm run format:check` | Calidad de código                                  |
| `npm test`                                                    | Pruebas unitarias (Vitest)                         |
| `npm run build && npm run test:e2e`                           | Pruebas end-to-end en desktop y móvil (Playwright) |
| `npx @lhci/cli autorun`                                       | Lighthouse CI (después de `npm run build`)         |

## Sanity

1. Crea un proyecto en [sanity.io/manage](https://www.sanity.io/manage) con un dataset `production`.
2. Pon `NEXT_PUBLIC_SANITY_PROJECT_ID` en `.env.local` y en las variables de Netlify.
3. En el proyecto de Sanity, agrega como orígenes CORS (con credenciales) `http://localhost:3000` y el dominio del sitio.
4. Abre `/admin`, inicia sesión e invita a Blanca como editora.
5. Webhook para publicar al instante: en Sanity → API → Webhooks, URL `https://<dominio>/api/revalidate`, método POST, con un secreto. Ese mismo secreto va en `SANITY_REVALIDATE_SECRET` en Netlify.

## Despliegue (Netlify)

Conecta el repo en Netlify; detecta Next.js y aplica su adaptador. `netlify.toml` fija Node 22. Variables de entorno: las de `.env.example`.

## Pendiente con la clienta

- Número real de WhatsApp (hoy es de ejemplo; mientras lo sea, no se publica como teléfono en el schema).
- Fotos (portada, Sobre mí, galería) y testimonios con permiso.
- Confirmar en qué municipios entrena en persona y cómo contar lo de hipertensión y diabetes.
- Certificaciones.

## Notas

- Con Cache Components, una URL de municipio que no existe muestra la página "no existe" con `noindex`, pero puede responder `200` porque el shell estático ya empezó a enviarse ([detalle en la documentación de Next.js](https://nextjs.org/docs/app/api-reference/file-conventions/loading#status-codes)).
- No se guardan llaves ni datos de clientas en el repo.
