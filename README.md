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

## Publicación (Cloudflare Pages)

La web es estática: Cloudflare Pages la compila con Astro y publica el contenido de `dist/`. No necesita un adaptador de Cloudflare ni Wrangler. Se puede probar primero con la URL `*.pages.dev`, sin conectar el dominio definitivo.

### Cambios previos en el proyecto

La configuración actual todavía incluye ajustes específicos de Netlify. Antes del primer despliegue:

1. **Formulario:** sustituye Netlify Forms por [Web3Forms](https://web3forms.com), enviando el formulario a `https://api.web3forms.com/submit` con la clave de acceso, asunto y nombre del remitente. Mantén el campo trampa y descarta en el navegador los envíos que lo rellenen. La guía indica activar hCaptcha solo si aparece spam.
2. **CSP:** permite `https://api.web3forms.com` en `connect-src` para que el navegador permita enviar el formulario.
3. **Cabeceras:** copia las cabeceras de seguridad y caché de `netlify.toml` a `public/_headers`; cuando estén verificadas, elimina `netlify.toml`.
4. **Node.js:** añade `.node-version` con `24`.
5. **Panel:** en `public/admin/config.yml`, configura el repositorio y la rama reales en `backend.repo` y `backend.branch`, y añade en `base_url` la URL del servicio de autenticación compatible con Sveltia CMS.
6. **Privacidad:** actualiza la política de privacidad y el aviso legal del formulario para identificar Cloudflare y Web3Forms como proveedores y describir el tratamiento y las transferencias de datos. Revisa los textos legales con un profesional.

### Puesta en marcha

1. **GitHub:** Silvia crea una cuenta con verificación en dos pasos y un repositorio privado vacío. Añade a quien vaya a preparar la web como colaborador. Sube el proyecto a la rama `main` y configura ese repositorio en `public/admin/config.yml`.
2. **Web3Forms:** crea una clave de acceso vinculada a `silviaferrer.psico@gmail.com` y configúrala en el formulario. La guía contempla el plan gratuito de hasta 250 envíos al mes; confirma el límite y las condiciones vigentes con el proveedor.
3. **Cloudflare Pages:** importa el repositorio desde GitHub y configura la rama de producción `main`, el comando de compilación `npm run build` y el directorio de salida `dist`. Usa Node.js 24. Cloudflare publicará automáticamente los cambios que lleguen a esa rama; otras ramas pueden servir para probar mediante sus URL de Pages.
4. **Panel de edición:** configura el servicio de autenticación de Sveltia CMS con GitHub y pon su URL en `base_url`. Comprueba que Silvia puede iniciar sesión, guardar un cambio en el repositorio y que Cloudflare publica ese cambio.
5. **Dominio:** el dominio y el correo siguen en Hostalia. Añade el dominio a Cloudflare y cambia en Hostalia los servidores DNS por los que indique Cloudflare. Comprueba HTTPS, el dominio raíz y `www`.
6. **Revisión:** ejecuta `npm run pendientes`, prueba el formulario y el panel, y revisa las páginas y el sitemap. Después, verifica el dominio en Google Search Console y envía `https://TU-DOMINIO/sitemap-index.xml`.

Las cuentas de GitHub, Cloudflare y Hostalia quedan a nombre de Silvia; añade al colaborador al repositorio de GitHub y a la cuenta de Cloudflare con el rol necesario para administrar Pages y DNS. Según la guía, Hostalia cuesta 24 €/año con IVA, GitHub y Cloudflare usan sus planes gratuitos y Web3Forms incluye hasta 250 envíos mensuales gratis. Web3Forms reenvía los mensajes al Gmail de Silvia. Comprueba los precios y límites vigentes al configurar cada servicio.

**Analítica (opcional):** para usar [Plausible](https://plausible.io), pon el dominio en **Ajustes avanzados → Datos profesionales → Estadísticas de visitas**.

## Decisiones técnicas

- **Cookies y terceros:** las fuentes (Cormorant Garamond y Lato) y los iconos (Lucide) se sirven desde la propia web, y no hay mapa incrustado (se enlaza a Google Maps). El formulario envía los datos a Web3Forms; la política de privacidad debe explicar este tratamiento. Revisa si futuras integraciones usan cookies antes de decidir si hace falta un banner.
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
