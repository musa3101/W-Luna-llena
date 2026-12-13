# Última Sesión - Bar Luna Llena 16 (7 dic 2026)

## Qué se ha hecho hoy (noche)

### 1. Subida de cambios pendientes a `dev`
- Subidos a `origin/dev` (`c900038`) los 13 archivos pendientes de la sesión anterior (`carta/menu-nuevo.md`, `fotos de hero/`, `logos/`, `scripts/` y `docs/`).

### 2. Pulido Integral en iPhone / Safari y Desktop (`index.html`, `carta/index.html`, `legal.html`, `legal/index.html`)
- **Hero & Móvil (`index.html`):** eliminada la flecha inferior (`expand_more`), ajustada la altura (`calc(100lvh + 56px)` en móvil) para que el primer separador no asome detrás de Safari, subidos los botones por encima de la barra flotante y configurado `viewport-fit=cover` + `theme-color` (`#0F1B38`). El botón **«Ver la carta»** del Hero ahora centra el botón **«VER CARTA COMPLETA»**.
- **Menú Móvil Nuevo (21st.dev *Immersive Full Screen Navigation*):** apertura `clip-path` de derecha a izquierda con **GSAP**, nuevo icono de 3 barras → `✕`, 4 secciones en `Young Serif`, selector `ES / EN` + **«Reservar Mesa»**, redes a la izquierda y *«Santa Catalina, Palma»* a la derecha (sin fotos ni banner ticker dentro).
- **Banner Rojo Ticker & Separadores BD:** el banner rojo ticker se movió entre **Inicio** y **Sobre Nosotros**; los separadores de las demás secciones pasaron a ser una **línea continua** homenaje a la bandera de Bangladesh (verde + núcleo rojo integrado).
- **Sobre Nosotros (`#origen`):** nuevo texto real en `ES / EN / DE` (blindado frente a Supabase), quitadas las comillas grandes superiores y añadido el eslogan *«Un lugar para disfrutar, compartir y volver.»* en **Cormorant Garamond Italic** rojo apagado (`#D16066`).
- **Animación de Títulos (`TextEffect` 21st.dev):** efecto *Blur + Slide* por palabra (`0.85s`, `85ms` entre palabras) en los **7 títulos de sección**, activándose **1 sola vez por carga** al hacer scroll.
- **Carta Digital (`#carta`):** subtítulo **«Nuestros Platos»**, **1 sola foto** en móvil, flechas en rojo con borde oro, botón **`FrameButton`** (21st.dev), descripciones reales (sin ingredientes inventados) y **3 nuevas fotos WebP** (`burger.webp`, `tapas.webp`, `pepito.webp`).
- **Reseñas (`#opiniones`):** tarjetas en **crema/arena apagado** (`#EAE3D5 → #DFD7C6`) con texto oscuro y sin píldora en `Comida | Servicio | Ambiente`.
- **Contacto (`#ubicacion`) & FAQ (`#faq`):** teléfono debajo de `TELÉFONO`, textos en `EB Garamond`, iconos rojo/oro, tarjeta azul Prusia (`#131C32 → #0E1526`) y todas las **FAQ cerradas por defecto**.
- **Cookies:** aparecen solo al hacer **scroll** hacia la 2.ª/3.ª sección y guardan memoria real de **180 días** (`bar_luna_cookies` + `localStorage`).
- **Carta Completa (`carta/index.html`):** guía de alérgenos 100% informativa (sin *«Mostrar todos»* ni filtros), mini-sección separada de **Reservar Mesa** con enlace directo a Contacto, añadido el wordmark punteado **«Luna llena 🌛»** (`assets/halftone-footer.js`) y eliminada la franja blanca inferior en Safari iOS.
- **Páginas Legales (`legal.html` y `legal/index.html`):** eliminado `ES | EN` del header, botón atrás rojo/oro, sin textos de relleno ni píldoras de filtro, y actualizado al **footer oficial completo con «Luna llena 🌛»**.

---

## Mini-merges a Producción (`main` / Cloudflare Pages)
- `2026-12-07T21:22:27 | feat: mobile UX polish, immersive nav, menu & legal updates | index.html carta/index.html legal.html legal/index.html assets/halftone-footer.js assets/burger.webp assets/pepito.webp assets/tapas.webp | push=1` (`1af3b2f` en `main`, `56fb3c1` en `dev`).

---

## Problemas solucionados
1. **Sobreescrituras antiguas desde Supabase:** blindadas las claves `menu_subtitle`, `story_quote`, `story_p1..p3` y las descripciones de los 3 platos en `loadSupabaseContent()`.
2. **Enlace «Reservar mesa» desde `/carta/`:** corregido el borrado del `#hash` en `index.html` al cargar para que aterrice centrado en el botón de Contacto.
3. **Franja blanca inferior en `/carta/` (iPhone Safari):** movido `--paper` al contenedor `.carta-page` y fijado `html, body` en `#050608`.
4. **Limpieza:** eliminada la carpeta temporal de referencias `refe/`.

---

## Qué queda pendiente
- Conectar `https://barlunallena.pages.dev/carta` en el **Perfil de Empresa de Google Maps** e imprimir los nuevos códigos QR físicos de mesa.
- Valorar compra de **dominio propio** (`barlunallena.com` / `barlunallena.es`).

---

## Qué se recomienda hacer en la próxima sesión
1. Comprobar la web ya desplegada en producción (`https://barlunallena.pages.dev/`) desde el iPhone y en **PageSpeed Insights**.
2. Revisar en **Google Search Console** la indexación de `/` y `/carta/`.
3. Si se compra dominio propio, configurarlo en Cloudflare Pages con redirección `301` desde `pages.dev`.
