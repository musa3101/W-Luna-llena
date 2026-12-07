# Última Sesión - Bar Luna Llena 16 (7 dic 2026)

## Qué se ha hecho hoy (este chat + chat paralelo)

### 1. Nueva Carta Oficial en `/carta/` y QR limpio
- Renombrada `/nueva carta/` → **`/carta/`** para tener una URL limpia en los QR de mesa: `https://barlunallena.pages.dev/carta`.
- Conectado el botón principal **VER CARTA COMPLETA** de `index.html` a `./carta/` y eliminado el segundo botón (*VER CARTA EN DETALLE*).
- Actualizadas redirecciones en `_redirects` y `server.py` (`/assets/carta-es.pdf`, `/menu`, `/carta.html`, `/nueva%20carta/` → `/carta/`), eliminado el viejo `carta.html` y limpiados archivos temporales (`.taste-skill/`, `.jpg` y `.svg` sin usar).
- Ilustraciones 3D optimizadas 10x de PNG (5,4 MB) a WebP transparente (497 KB).
- En `carta/index.html`: botón **Volver** con memoria `history.back()`, mini botón minimalista **Reservar mesa** (`.carta-btn6`) tras alérgenos, nuevo **footer editorial compacto en negro** y traducciones gastronómicas `ES / EN / DE` pulidas.

### 2. Rediseño del Hero, Header, Menú Móvil, Historia, FAQ y Footer
- **Header dinámico:** transparente sobre el hero (`100svh`), pasa a azul nocturno translúcido al hacer scroll; compacto (`56 / 64 / 80 px`).
- **Carrusel Hero Autoplay (4 fotos WebP):** 3 tazas → granos → café vertido → molinos de Es Jonquet (móvil) / `nuevo-hero.webp` (escritorio), con *crossfade*, *Ken Burns* sutil y subtítulos humanos.
- **Menú móvil:** icono animado **MenuToggleIcon (21st.dev)** en oro (sin píldora `CERRAR`), cabecera azul marino, secciones numeradas `1, 2, 3, 4` en rojo editorial, bloqueo real del fondo (`position: fixed` + `overscroll-behavior: contain`) y banda ticker en rojo claro vibrante.
- **Sistema tipográfico Opción C (Open Foundry) en toda la web:** **Young Serif** (títulos) + **EB Garamond** (subtítulos/citas) + **Work Sans** (eyebrows/cuerpo) en `index.html`, `carta/index.html`, `legal.html` y `legal/index.html`.
- **Nuestra Historia (`#origen`):** vídeo reemplazado por el nuevo `assets/video-origen.mp4` sin audio (**495 KB**) + póster `video-poster.webp` (**31 KB**), sin botón de sonido.
- **Carrusel de platos:** 2 en 2 en móvil/tablet y 3 en escritorio sin recortes.
- **FAQ 05 (21st.dev / Hirael) en crema/vainilla (`#FAF8F4`):** movido justo antes del footer con 6 preguntas cortas y reales (efectivo/tarjeta y reservas **Bavoli**).
- **Footer editorial compacto azul nocturno + Wordmark interactivo** (`Luna llena 🌛`) y **avisos legales actualizados** (`ES / EN`) con datos reales de autónomo (*Anwar Miah*, NIE `Y4286544W`, `barlunallena16@gmail.com`) y **Bavoli**.

### 3. Auditoría Lighthouse / Playwright + SEO & GEO + Nuevos Logos
- **Auditoría completa:** Accessibility **100**, Best Practices **100**, SEO **100**, `bf-cache` **PASS**, memoria exacta de scroll al ir y volver de la carta, 0 errores JS y 0 desbordamientos en móvil/tablet/escritorio.
- **SEO + GEO:** creados `/llms.txt` y bloque `<noscript>` + JSON-LD de los **29 platos oficiales** en `index.html` y `carta/index.html`; eliminado el bloque oculto obsoleto `#carta-completa` (888 líneas); ampliado `robots.txt` para bots de IA y actualizado `sitemap.xml` (`2026-12-07`, ya enviado en Google Search Console).
- **Nueva suite Favicon (`?v=2`) y Share Icon (`assets/share-og.jpg` `1200×630`):** generados desde `logos/` y conectados en todas las páginas.

---

## Mini-merges y Despliegues de Hoy (producción Cloudflare Pages)
- `2026-12-07T15:16:50 | merge: dev -> main (autorizado por Musa) | rediseño integral hero, carta, FAQ, legales, tipografía y auditoría | push=1` (`93f1a25`)
- `2026-12-07T15:26:26 | feat: renombrar /nueva carta a /carta para QR oficial | dev->main | push=1` (`67dfa71`)
- `2026-12-07T15:41:30 | feat(seo-geo): schemas 29 platos, llms.txt, carta SSR noscript y sitemap actualizado | push=1` (`bfc905f`)
- `2026-12-07T15:53:31 | feat: actualizar favicon suite y share-og 1200x630 | push=1` (`ce87472`)

---

## Archivos modificados / añadidos en producción
- `index.html`, `carta/index.html`, `legal.html`, `legal/index.html`
- `llms.txt` (nuevo), `robots.txt`, `sitemap.xml`, `_redirects`, `server.py`
- `assets/hero/` (8 WebP), `assets/video-origen.mp4`, `assets/origen/video-poster.webp`
- `carta/assets/illustrations/*.webp` (5 WebP; borrados los 5 PNG pesados)
- `favicon.ico`, `assets/favicon-*.png`, `assets/apple-touch-icon.png`, `assets/share-og.jpg`
- Eliminado: `carta.html` obsoleto.
- Solo en local (sin subir a producción): `fotos de hero/`, `logos/`, `carta/menu-nuevo.md`, `scripts/`.

---

## Problemas solucionados
1. **Cuelgue al abrir la carta en Safari local:** resuelto pasando `server.py` a `ThreadingHTTPServer` multihilo y optimizando ilustraciones 10x a WebP.
2. **Caso Linux/Cloudflare en vídeo:** renombrado `assets/video-origen.MP4` → `assets/video-origen.mp4` en Git para evitar 404 en producción.
3. **Bloqueo real del menú móvil y memoria de scroll:** fijado `body` con `top: -scrollY` + `overscroll-behavior: contain` y `history.back()` + `pageshow`/`pagehide`.
4. **Accesibilidad 97 → 100:** ajustado contraste de `.faq05-eyebrow` (`#6E563B`) y `aria-label` de las tarjetas de platos.
5. **Precios antiguos visibles para Google/IAs:** purgado el bloque oculto `#carta-completa` y actualizados todos los JSON-LD a los 29 platos reales (pagos solo efectivo/tarjeta y reservas Bavoli).
6. **Cartel «Cuota superada» en Google Search Console:** explicado el límite compartido del dominio `pages.dev` (el `sitemap.xml` ya enviado indexa automáticamente sin depender de ese botón).

---

## Qué queda pendiente
- Conectar `https://barlunallena.pages.dev/carta` en el campo *Enlace del menú* del **Perfil de Empresa de Google Maps** (y verificar el enlace de reservas Bavoli en la ficha).
- Generar e imprimir los nuevos códigos QR físicos de mesa apuntando a `https://barlunallena.pages.dev/carta`.
- Valorar compra de **dominio propio** (ej. `barlunallena.com` o `barlunallena.es`) para quitar el límite compartido de Search Console en `.pages.dev` y reforzar marca y SEO local.

---

## Qué se recomienda hacer en la próxima sesión
1. Comprobar en **Google Search Console** que `sitemap.xml` haya indexado `/carta/` y el nuevo favicon tras unos días.
2. Medir **Google PageSpeed Insights / Lighthouse** directamente sobre la URL de producción (`https://barlunallena.pages.dev/`) con Brotli de Cloudflare activo.
3. Si decidís adquirir **dominio propio**, configurar DNS en Cloudflare, redirección `301` desde `pages.dev` y nueva propiedad limpia en Search Console.
