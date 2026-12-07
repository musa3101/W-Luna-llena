# Roadmap - Bar Luna Llena 16

## Tareas completadas
- [x] Web completa en producción (Cloudflare Pages) con carrusel, carta interactiva, textos legales y Supabase.
- [x] Optimización de imágenes, animaciones del logo, separadores Bangladesh y navegación suave.
- [x] Auditoría de seguridad y limpieza del proyecto (`_headers` CSP, datos reales de autónomo en `legal.html` y `legal/index.html`).
- [x] **Carta HTML Editorial Oficial en `/carta/`:** ruta limpia para QR de mesa (`https://barlunallena.pages.dev/carta`), 29 platos actualizados en `ES / EN / DE`, ilustraciones 3D en WebP (10x más ligeras), alérgenos oficiales, botón **Volver** con memoria, mini botón **Reservar mesa** y footer compacto negro.
- [x] **Redirecciones QR y limpieza:** `/assets/carta-es.pdf`, `/menu`, `/carta.html` y `/nueva%20carta/` redirigidos a `/carta/`; eliminado `carta.html` obsoleto y archivos temporales.
- [x] **Rediseño integral de portada y navegación:** header dinámico transparente→azul nocturno, carrusel Hero Autoplay de 4 fotos WebP con subtítulos, menú móvil con icono animado **MenuToggleIcon (21st.dev)** en oro, numeración editorial roja, bloqueo real del fondo y banner rojo claro vibrante.
- [x] **Sistema Tipográfico Open Foundry (Opción C) de la A a la Z:** **Young Serif** + **EB Garamond** + **Work Sans** en portada, carta y avisos legales.
- [x] **Nuestra Historia & Carta Digital:** nuevo vídeo sin sonido (`495 KB`) con póster WebP, carrusel de platos 2 en 2 en móvil/tablet y 3 en escritorio sin recortes.
- [x] **FAQ 05 (21st.dev / Hirael) en crema/vainilla (`#FAF8F4`):** reubicado antes del footer con 6 preguntas cortas (efectivo/tarjeta y reservas **Bavoli**).
- [x] **Footer editorial compacto azul nocturno + Wordmark interactivo** (`Luna llena 🌛`).
- [x] **Auditoría Lighthouse + Playwright + Modern Web Guidance:** Accessibility **100**, Best Practices **100**, SEO **100**, `bf-cache` **PASS**, memoria exacta de scroll y 0 errores JS.
- [x] **SEO + GEO avanzado (ChatGPT, Claude, Gemini, Perplexity):** `/llms.txt`, JSON-LD `BarOrPub`/`Menu` (29 platos reales) + `<noscript>` en `/carta/`, `robots.txt` ampliado y `sitemap.xml` actualizado y reenviado en Google Search Console.
- [x] **Nueva suite Favicon (`?v=2`) y Share Icon (`assets/share-og.jpg` `1200×630`):** desplegados en producción en todas las páginas.
- [x] **Pulido Móvil iPhone, Menú Inmersivo 21st.dev, TextEffect y Sincronización Legal/Carta:** menú derecha-izquierda con GSAP, separadores continuos BD, 7 títulos con `TextEffect`, 1 foto en carrusel móvil + `FrameButton`, descripciones/fotos reales de platos, tarjetas de reseñas arena apagado, tarjeta de contacto, FAQ cerradas por defecto, cookies tras scroll (180 días), alérgenos informativos y footer oficial con «Luna llena 🌛» en `/carta/` y `/legal.html`.

## Tareas en progreso
- [ ] Indexación automática de `/`, `/carta/` y nuevo favicon en Google Search Console tras el reenvío de `sitemap.xml`.
- [ ] Impresión de los nuevos QR físicos de mesa con `https://barlunallena.pages.dev/carta`.

## Próximas mejoras prioritarias
1. Añadir `https://barlunallena.pages.dev/carta` como enlace del menú en el **Perfil de Empresa de Google Maps** (impulso directo en Google Maps y Gemini).
2. Pasar **PageSpeed Insights** sobre la URL real en producción (`https://barlunallena.pages.dev/`) para verificar el rendimiento con Brotli de Cloudflare.
3. Valorar un **dominio propio** (ej. `barlunallena.com` o `barlunallena.es`) para consolidar marca, mejorar SEO local y disponer de cuota propia en Search Console.
4. Borrar o rotar la API key de Google que se pegó anteriormente en el chat (si aún no se ha hecho).
