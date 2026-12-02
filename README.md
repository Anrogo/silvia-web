# Silvia Ferrer · Psicología Sanitaria

Web de Silvia Ferrer, psicóloga general sanitaria en Granada y online. Está hecha con [Astro](https://astro.build) como sitio estático, rápido y pensado para el SEO. El contenido se edita desde un panel visual ([Sveltia CMS](https://sveltiacms.app), compatible con Decap) en `/admin`, que funciona también desde el móvil.

## Puesta en marcha

```bash
npm install
npm run dev        # web en http://localhost:4321
npm run build      # genera la web final en dist/
npm run pendientes # lista los datos que faltan por rellenar
```

**Panel en local:** con `npm run dev` en marcha, abre `http://localhost:4321/admin/index.html` en Chrome o Edge, pulsa **«Trabajar con un repositorio local»** y elige la carpeta del proyecto. Los cambios se guardan directamente en los ficheros. No funciona en Firefox ni Safari, y la carpeta debe tener `.git`.

**Organización del panel:** primero lo que se cambia a menudo (opiniones, preguntas, fotos, contacto, tarifas, textos) y al final, separado, «Ajustes avanzados». Cada sección enlaza a la **guía para Silvia** (`/admin/guia.html`, en `public/admin/guia.html`). Los datos de `src/data/` están en un JSON por sección del panel y `src/lib/site.ts` los une en el objeto `site`. Los campos SEO de páginas y especialidades van agrupados en `seo` (plegado en el panel).

## Dónde está cada cosa

| Qué | Dónde | Editable en el panel |
| --- | --- | --- |
| Opiniones de Doctoralia y Google | `src/content/opiniones.json` | Opiniones |
| Nota media de Doctoralia | `src/data/doctoralia.json` | Opiniones |
| Preguntas frecuentes | `src/content/faq.json` | Preguntas frecuentes |
| Fotos de portada, retrato y consulta | `src/data/fotos.json` (ficheros en `src/assets/images/`) | Fotos |
| Teléfono, WhatsApp, email, dirección, horario | `src/data/contacto.json` | Contacto y horario |
| Tarifas | `src/data/tarifas.json` | Tarifas |
| Textos de la portada | `src/data/portada.json` | Textos de las páginas |
| Sobre mí y Cómo trabajo | `src/content/paginas/*.md` | Textos de las páginas |
| Las 9 especialidades (una página cada una) | `src/content/especialidades/*.md` | Especialidades |
| Artículos del blog | `src/content/blog/*.md` | Artículos del blog |
| Nº de colegiada, NIF, Plausible | `src/data/identidad.json` | Ajustes avanzados |
| Textos legales | `src/content/paginas/aviso-legal.md`, etc. | Ajustes avanzados |
| Colores, tipografías y espaciados | `src/styles/global.css` | — |

## Datos pendientes

Cualquier texto con `[PENDIENTE: ...]` aparece resaltado en amarillo en la web y en los datos estructurados se omite. Antes de publicar:

1. Ejecuta `npm run pendientes` y rellena todo lo que salga.
2. Sube las fotos (portada, retrato y consulta) desde el panel, en **Fotos**.
3. Copia **literalmente** las opiniones reales y desmarca «Es un ejemplo». No inventes ni edites opiniones. Para las de Google, indica que proceden de la ficha de Alborán Psicólogos.
4. Cambia el dominio en `astro.config.mjs` y en `public/admin/config.yml`.
5. Revisa los textos legales con un profesional.

## Publicación (Netlify)

1. Sube el proyecto a un repositorio de GitHub y pon su nombre en `backend.repo` de `public/admin/config.yml`.
2. En Netlify: *Add new site → Import from Git*. El build ya está configurado en `netlify.toml`.
3. **Formulario:** Netlify Forms detecta el formulario `contacto` al desplegar. Activa las notificaciones por email en *Forms → Form notifications*. Incluye filtro antispam y campo trampa (honeypot).
4. **Panel de edición:** crea una OAuth App en GitHub (callback `https://api.netlify.com/auth/done`) y añádela en Netlify → *Project configuration → Security → OAuth → Install provider → GitHub*. Silvia entra en `/admin` con su cuenta de GitHub, y cada cambio que guarda se publica solo en un par de minutos. En el móvil puede entrar con **«Iniciar sesión con el móvil»** (código QR desde el menú de cuenta en el ordenador) o añadir el panel a la pantalla de inicio como una app.
5. **Dominio y SSL:** añade el dominio propio en Netlify; el certificado HTTPS es automático.
6. **Google Search Console:** verifica el dominio y envía `https://TU-DOMINIO/sitemap-index.xml`.
7. **Analítica (opcional):** para usar [Plausible](https://plausible.io) (sin cookies, sin banner) basta con poner el dominio en **Ajustes avanzados → Datos profesionales → Estadísticas de visitas**.

## Decisiones técnicas

- **Sin cookies ni terceros:** las fuentes (Cormorant Garamond y Lato) y los iconos (Lucide) se sirven desde la propia web, y no hay mapa incrustado (se enlaza a Google Maps). Por eso no hace falta un banner de cookies mientras no se añada nada que las use.
- **SEO:**
  - Cada especialidad tiene su propia URL, título y descripción.
  - Hay datos estructurados: `MedicalBusiness`, `Person`, `FAQPage`, `BreadcrumbList` y `BlogPosting`.
  - Se generan el sitemap, `robots.txt`, las URL canónicas y la imagen para redes (`public/og-image.png`, que se regenera con `npm run og-image`).
- **Accesibilidad:**
  - Contraste AA en los textos.
  - Navegación completa por teclado, con enlace para saltar al contenido y estados de foco visibles.
  - Se respeta `prefers-reduced-motion`.
  - Las preguntas frecuentes usan `<details>` nativo.
- **Móvil:** en pantallas pequeñas aparece una barra fija con «Pedir cita» y WhatsApp al hacer scroll.
- **Blog:** los artículos marcados como borrador se ven en `npm run dev`, pero no se publican.
