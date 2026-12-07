# Arquitectura — Sitio web Sudamin (BORRADOR)

> Estado: **borrador estático** (sin Node.js, sin base de datos). Fecha: 2026-12-07.

## Qué es hoy

Un sitio **estático de una sola página** (`index.html`) que se abre con doble clic, sin servidor ni build. CSS y JS propios, separados por carpetas. Fuentes auto-hospedadas. No usa Astro todavía porque no hay cadena de herramientas instalada (decisión del cliente: no construir en local por ahora).

## Estructura de carpetas

```
borrador paguina web/
├── index.html              # página única (Inicio con secciones ancladas)
├── robots.txt              # BORRADOR: Disallow total hasta producción
├── assets/
│   ├── favicon.svg         # marca propia (corte de revestimiento + filo incandescente)
│   └── fonts/              # Archivo (400/600/800) + IBM Plex Mono (500), woff2, OFL
├── css/
│   ├── tokens.css          # variables de diseño + @font-face
│   ├── base.css            # reset, tipografía, utilidades, botones, accesibilidad
│   └── componentes.css     # cabecera, hero, secciones, formulario, pie, cookies
├── js/
│   └── app.js              # menú móvil, formulario (no envía), consentimiento cookies
└── docs/                   # investigacion, pendientes, herramientas, direccion-de-arte, arquitectura
```

## Secciones de la página

Cabecera (barra de utilidad + nav) → Hero → 01 Empresa → 02 Servicios → 03 Representadas (placa oscura) → 04 Tecnología → 05 Misión/Visión/Valores → 06 Industrias → 07 Contacto (sedes + formulario) → Pie.

## Camino a producción (cuando se autorice el toolchain)

1. Instalar Node.js LTS + Git.
2. Migrar a **Astro** (salida estática): `src/layouts/`, `src/components/`, `src/content/` (servicios, representadas, industrias), `src/styles/` (reutilizar tokens/base/componentes), `src/pages/` con rutas reales en español.
3. Separar la página única en rutas: `/`, `/empresa/`, `/servicios/<servicio>/`, `/representadas/`, `/industrias/<sector>/`, `/contacto/` + `/contacto/gracias/`, legales, `404`.
4. Endpoint del formulario (Cloudflare Pages Functions o Workers) con validación en servidor, Turnstile, honeypot, rate limiting y webhook.
5. SEO técnico (sitemap, canonicals, JSON-LD), analítica con consentimiento, pruebas (axe, Lighthouse, Playwright) y cabeceras de seguridad.

Detalle del mapa de rutas y del endpoint: pendiente, en `docs/pendientes.md`.
