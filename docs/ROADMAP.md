# Roadmap - Bar Luna Llena 16

## Tareas completadas
- [x] Web completa en producción (Cloudflare Pages) con carrusel, carta interactiva, textos legales y Supabase.
- [x] Optimización de imágenes, animaciones del logo, separadores Bangladesh y navegación suave.
- [x] Auditoría de seguridad y limpieza del proyecto (`_headers` CSP, datos reales de autónomo en `legal.html` y `legal/index.html`).
- [x] **Carta HTML Editorial Oficial en `/carta/`:** ruta limpia para QR de mesa (`https://barlunallena.pages.dev/carta`), 29 platos actualizados en `ES / EN / DE`, ilustraciones 3D en WebP, alérgenos oficiales, botón **Volver** con memoria, mini botón **Reservar mesa** y footer compacto negro.
- [x] **Redirecciones QR y limpieza:** `/menu`, `/carta.html` y `/nueva%20carta/` redirigidos a `/carta/`; eliminados PDF antiguo (`assets/carta-es.pdf`) e imágenes obsoletas (`menu-es/en`).
- [x] **Rediseño integral de portada y navegación:** header dinámico transparente→azul nocturno, carrusel Hero Autoplay de 4 fotos WebP con subtítulos, menú móvil inmersivo con GSAP, botón `Reservar Mesa` centrado, selector `ES / EN` en tonos suaves de bandera, icono `✕` en rojo y línea fina bajo el header.
- [x] **Sistema Tipográfico Open Foundry (Opción C) de la A a la Z:** **Young Serif** + **EB Garamond** + **Work Sans** en portada, carta, visor PDF y avisos legales.
- [x] **Nuestra Historia & Carta Digital:** vídeo sin sonido (`495 KB`) con póster WebP, carrusel de platos con fotos WebP y descripciones reales.
- [x] **FAQ 05 (21st.dev / Hirael) en crema/vainilla (`#FAF8F4`):** 6 preguntas cerradas por defecto (efectivo/tarjeta y reservas **Bavoli**).
- [x] **Footer editorial compacto + Wordmark interactivo «Luna llena 🌛» + Nieve Estacional:** copos hexagonales cayendo y acumulación `snowDrift` automáticos del 1 de noviembre a fin de febrero (desactivación automática de marzo a octubre).
- [x] **Visor Full-Responsive Carta Impresa 2026 (`/carta-pdf/`):** 3 páginas A4 en Retina WebP (`ES / EN`), selector de idioma en header, *pinch-to-zoom* nativo, `noindex, follow`, acceso desde el botón «Ver la carta» del Hero (nueva pestaña) y mini-botón discreto en `/carta/` bajo el aviso de alérgenos.
- [x] **Organización limpia del repositorio:** `media-original/`, `scripts/`, `docs/` y `_tools/` estructurados sin romper ninguna ruta de Cloudflare Pages.
- [x] **Auditoría Lighthouse + Playwright + Modern Web Guidance:** Accessibility **100**, Best Practices **100**, SEO **100**, `bf-cache` **PASS**, 0 errores JS.
- [x] **SEO + GEO avanzado (ChatGPT, Claude, Gemini, Perplexity):** `/llms.txt`, JSON-LD `BarOrPub`/`Menu` (29 platos reales) + `<noscript>` en `/carta/`, `robots.txt` y `sitemap.xml`.
- [x] **Nueva suite Favicon (`?v=2`) y Share Icon (`assets/share-og.jpg` `1200×630`).**

## Tareas en progreso
- [ ] Indexación automática de `/`, `/carta/` y nuevo favicon en Google Search Console tras el reenvío de `sitemap.xml`.
- [ ] Impresión de los nuevos QR físicos de mesa con `https://barlunallena.pages.dev/carta`.

## Próximas mejoras prioritarias
1. Verificar en iPhone la web ya desplegada en producción (`https://barlunallena.pages.dev/`): botón «Ver la carta» → `/carta-pdf/`, menú móvil y nieve en el footer.
2. Añadir `https://barlunallena.pages.dev/carta` como enlace del menú en el **Perfil de Empresa de Google Maps** (impulso directo en Google Maps y Gemini).
3. Pasar **PageSpeed Insights** sobre la URL real en producción (`https://barlunallena.pages.dev/`) para verificar el rendimiento con Brotli de Cloudflare.
4. Valorar un **dominio propio** (ej. `barlunallena.com` o `barlunallena.es`) para consolidar marca, mejorar SEO local y disponer de cuota propia en Search Console.
5. Borrar o rotar la API key de Google que se pegó anteriormente en el chat (si aún no se ha hecho).
