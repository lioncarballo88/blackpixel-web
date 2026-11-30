# Black Pixel

Sitio web estático tipo portafolio/agencia para practicar maquetación, UI responsiva y manejo de datos desde frontend.

**Demo:** [bpmkt.netlify.app](https://bpmkt.netlify.app/)

## Resumen

Este proyecto muestra una landing page principal y una estructura multi-página (servicios, proyectos, nosotros, contacto, privacidad y blog) con URLs limpias. Está pensado para que un reclutador pueda revisar rápido:

- criterio visual
- estructura del proyecto
- manejo de componentes reutilizables
- formularios con Netlify Forms y respaldo por WhatsApp
- accesibilidad básica y diseño responsive

## Stack

- HTML5 + CSS compartido (`bin/styles.css`, sin Tailwind ni AOS)
- Tipografía: Clash Display y General Sans (Fontshare) + Space Mono (Google Fonts)
- JavaScript vanilla (solo menú móvil; sin dependencias)
- Formulario de contacto con Netlify Forms (solo funciona desplegado en Netlify) y WhatsApp
- Meta Pixel (eventos `PageView` y `Lead`)
- Netlify para el despliegue estático (`publish = "bin"`)

## Lo que resuelve

- Home vitrina: hero, propuesta de valor, servicios resumidos, proyectos destacados, método corto, testimonio y CTA
- Índice de servicios (`/servicios/`) + 3 páginas de servicio (qué incluye, proceso, FAQ, CTA)
- Índice de proyectos (`/proyectos/`) + 3 casos de estudio (reto, solución, lo entregado)
- Página "Nosotros" (`/nosotros/`) con bio y el Método Black Pixel completo
- Blog (`/blog/`) con 3 artículos como páginas completas
- Contacto (`/contacto/`) con Netlify Forms + WhatsApp y zona de cobertura
- Aviso de privacidad y términos (`/privacidad/`) como página real
- Landing de anuncios "Tarjeta Digital" (`/tarjeta-digital/`, noindex)

## Estructura

```text
blackpixelwebpage/
├── bin/
│   ├── index.html               # landing principal (home)
│   ├── nosotros.html            # página "Nosotros" (bio + método)
│   ├── contacto.html            # formulario de contacto
│   ├── privacidad.html          # aviso de privacidad y términos
│   ├── blog.html                # índice del blog (3 artículos)
│   ├── servicios.html           # índice de servicios
│   ├── proyectos.html           # índice de proyectos
│   ├── tarjeta-digital.html     # landing para anuncios (noindex)
│   ├── servicio-*.html          # 3 páginas de servicio (URLs limpias)
│   ├── proyecto-*.html          # 3 casos de estudio (URLs limpias)
│   ├── blog-*.html              # 3 posts del blog (URLs limpias)
│   ├── styles.css               # sistema de diseño compartido
│   ├── _redirects               # URLs limpias → archivos planos
│   ├── robots.txt
│   ├── sitemap.xml              # 17 URLs
│   └── assets/
│       ├── css/
│       └── images/
├── netlify.toml                 # publish = "bin"
└── README.md
```

> La versión anterior usaba Tailwind + AOS + Inter y páginas legacy con
> `?slug=` (`post-detail.html`, `proyecto.html`, `layout.js`, `main.js`,
> `tailwind.css`, `style.css`). Esos archivos quedaron obsoletos y ya no se
> enlazan desde el sitio.

## Cómo correrlo

No hay dependencias ni build. Sirve la carpeta `bin/` con cualquier servidor estático:

```bash
cd bin && python -m http.server 8000
```

Abre `http://localhost:8000` y navega a los archivos `.html` (los rewrites de
`_redirects` solo funcionan en Netlify).

## Tailwind CSS

El sitio YA NO usa Tailwind. Todo el diseño vive en `bin/styles.css` (tema
oscuro monocromo, glassmorphism, acento cyan `#00e5ff`, tipografía Clash Display
/ General Sans / Space Mono). No hay pipeline de build ni CDN de Tailwind.

`tarjeta-digital.html` tampoco usa Tailwind: tiene su propio CSS embebido.

## Despliegue

El sitio se publica en Netlify con `netlify.toml` (`publish = "bin"`). Cada push a
`master` redepliega. El sitio se llama `bpmkt` y su URL base es
`https://bpmkt.netlify.app`; si cambia de nombre, reemplaza esa base en
`bin/*.html`, `bin/sitemap.xml` y `bin/robots.txt`.

El proyecto debe estar en **Project visibility: Public**
(**Project configuration → General → Visitor access**). Los proyectos nuevos de
Netlify nacen privados y responden `401` hasta que se hacen públicos.

El formulario de contacto usa Netlify Forms: el deploy detecta el form `contacto`
de `bin/index.html` y los envíos quedan en **Project configuration → Forms**. Para
recibir aviso por correo, activa una notificación en ese panel después del primer
envío. En Vercel, Cloudflare o local el POST de Netlify Forms no existe y el
formulario ofrece el respaldo por WhatsApp con los datos ya escritos.

`vercel.json` y `wrangler.jsonc` quedan como alternativas de despliegue.

## Dominio y SEO

Mientras el dominio propio no esté publicado, el sitio usa como base:

```text
https://bpmkt.netlify.app
```

Aparece en `canonical`, `og:url`, `og:image` y `twitter:image` de las páginas HTML,
en `bin/sitemap.xml` y en `bin/robots.txt`. Cuando el dominio definitivo esté activo,
hay que reemplazar esa base en `bin/*.html`, `bin/sitemap.xml` y `bin/robots.txt`.

## Landing de anuncios (Tarjeta Digital)

`bin/tarjeta-digital.html` es una landing independiente para campañas de Meta:

```text
https://bpmkt.netlify.app/tarjeta-digital
```

- Lleva `noindex` para no competir con el sitio principal en Google.
- El formulario arma el mensaje y abre WhatsApp con los datos ya escritos
  (nombre, tipo de tarjeta, servicios y plan elegido).
- Píxel de Meta: código base **inline en el `<head>`** de las 5 páginas (formato
  oficial de Meta), ID `29146698098325912`. Si cambias de píxel, hay que
  reemplazar el ID en las 5 páginas.
  Eventos: `PageView` en todas, `Lead` al enviar el formulario de la landing o el
  de contacto del sitio, y `PremiumClick` en la CTA de la tarjeta Premium.
- Las fotos viven en `bin/assets/images/tarjeta-*.jpg`, fuera del HTML, para que
  el navegador pueda cachearlas.

## Decisiones técnicas

- El sitio es estático para mantener despliegue simple y rápido.
- La lógica de UI vive en un solo archivo JS para no depender de framework.
- El blog se renderiza desde datos internos del frontend para evitar backend extra.
- El formulario usa Netlify Forms: los envíos quedan en el panel de Netlify
  (Forms) y se pueden notificar por correo. No hay claves ni SDK en el cliente.
  Solo funciona desplegado en Netlify; en Vercel, Cloudflare o local el POST
  devuelve error y el sitio ofrece el respaldo por WhatsApp.

## Estructura multi-página y URLs limpias

El sitio usa una página HTML real por URL limpia:

- `/servicios/` + `/servicios/diseno-web/`, `/servicios/publicidad-redes-google/`, `/servicios/estrategia-crecimiento/`
- `/proyectos/` + `/proyectos/zavala-ashane-builders/`, `/proyectos/repro-ai/`, `/proyectos/interprete-legal/`
- `/nosotros/`, `/contacto/`, `/privacidad/`, `/blog/`
- `/blog/cuanto-cuesta-una-pagina-web-veracruz/`, `/blog/seo-local-tres-valles/`, `/blog/tarjeta-digital-vs-tarjeta-impresa/`
- `/tarjeta-digital/` (noindex, se conserva como está)

Las páginas son archivos planos en `bin/` (`servicio-*.html`, `proyecto-*.html`,
`blog-*.html`, etc.). El archivo `bin/_redirects` de Netlify mapea cada URL limpia
a su archivo plano con un rewrite `200`, así el navegador conserva la URL limpia.
Todas las páginas usan rutas absolutas desde la raíz (`/styles.css`,
`/assets/images/...`) para que los rewrites no rompan los recursos.

> En local (`python -m http.server`) los rewrites de `_redirects` no se aplican:
> abre directamente los archivos `.html` (ej. `http://localhost:8000/nosotros.html`).
> Las URLs limpias funcionan en Netlify.

`netlify.toml` redirige `www.bpmkt.netlify.app` → `bpmkt.netlify.app` y las rutas
legacy `/proyecto` y `/proyecto.html` → `/proyectos/` con 301.

## Mejoras pendientes

- Mover el contenido del blog a una sola fuente de verdad (hoy vive en los `blog-*.html` estáticos).
- Subir las dos capturas pendientes (`repro-ai.jpg` e `interprete-legal.jpg`, 1200×900) a `bin/assets/images/proyectos/` y conectar el `<img>` en sus tarjetas y casos de estudio.
- Conectar Search Console y enviar el sitemap para medir los resultados de Zavala Ashane (el caso conserva su nota de "medición pendiente").
- Sacar `node_modules/` del repositorio con `git rm -r --cached node_modules` (ya está en `.gitignore`).
- Retirar los archivos legacy (`post-detail.html`, `proyecto.html`, `layout.js`, `main.js`, `tailwind.css`, `tailwind-fallback.css`, `style.css` y los 12 posts antiguos del blog) una vez confirmado el despliegue.

## Para reclutadores

Este repo intenta demostrar que puedo:

- construir interfaces limpias y responsivas
- mantener consistencia visual
- integrar servicios externos sin framework
- detectar y corregir deuda técnica

## Contacto

- GitHub: [lioncarballo88](https://github.com/lioncarballo88)
- Instagram: [lion_carballo](https://www.instagram.com/lion_carballo/)
- WhatsApp: https://wa.me/529842044965
- Email: lioncarballo@gmail.com

## Licencia

© 2026 Black Pixel. Todos los derechos reservados.
