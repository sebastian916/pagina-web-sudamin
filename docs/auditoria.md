# Informe de auditoría y fortalecimiento — Sitio Sudamin (BORRADOR)

**Fecha:** 2026-12-07
**Alcance:** sitio estático multipágina (HTML/CSS/TypeScript→JS), sin servidor desplegado todavía.
**Principio rector:** seguridad, privacidad, estabilidad y mantenibilidad **sin alterar la interfaz existente**.

> **Contexto honesto que condiciona todo el informe.** Esto es un **borrador local**. No hay
> despliegue en un servidor HTTPS, y el único "toolchain" disponible es el compilador de
> TypeScript del editor. Por eso una parte grande de la lista de seguridad es **del lado del
> servidor** y se entrega como **archivos de configuración listos para aplicar al desplegar**
> (`_headers`, `.htaccess`); **no es verificable** hasta que el sitio esté publicado por HTTPS.
> **No se declara el sitio "completamente seguro".**

---

## 1. Problemas encontrados

- Barra de utilidad superior (franja "Metalurgia · Cemento … + teléfono/correo/ES·PT") que se pidió retirar.
- JavaScript sin tipado estático.
- Un `<script>` **en línea** en el `<head>` de `index.html` (incompatible con una CSP estricta de scripts).
- Sin `robots.txt`, sin `sitemap.xml`, sin etiquetas Open Graph/Twitter.
- Sin conjunto de cabeceras de seguridad (no había forma de aplicarlas en un sitio estático sin servidor).
- Imágenes en JPG (sin WebP/AVIF) y sin minificación de HTML/CSS/JS (pasos de compilación/despliegue).
- Formulario de contacto sin backend (ya marcado como borrador: **no envía**).

## 2. Vulnerabilidades detectadas

- **No** se encontraron secretos, tokens, credenciales, configuraciones privadas ni rutas locales del
  desarrollador en los archivos publicables (HTML/CSS/JS). *(Verificado por lectura y búsqueda.)*
- **No** hay código de depuración/pruebas en los archivos de producción.
- **XSS:** el único texto dinámico (mensaje de estado del formulario) se escribe con `textContent`
  (no `innerHTML`): **sin vector XSS conocido** en el front actual. El futuro endpoint del formulario
  deberá validar y escapar en el servidor.
- **Clickjacking / HTTPS / HSTS:** sin protección **hasta** aplicar las cabeceras del servidor
  (se entregan configuradas, ver §5).
- **Limitación:** no se ejecutó ningún escáner de vulnerabilidades (no hay herramienta en este entorno).
  Por tanto **no puedo afirmar** ausencia de vulnerabilidades que solo se detectan con escaneo o en ejecución.

## 3. Cambios realizados

1. **Barra de utilidad eliminada** en las 7 páginas y su CSS correspondiente (coincide con el ejemplo, que no la tiene).
2. **Página "Aplicaciones" reestructurada** al patrón de `iunge.cl/aplicaciones`: rótulo
   *"Industrias que atendemos"* + **rejilla de tarjetas con imagen** (imagen, título, descripción,
   enlace "Ver aplicación →"). El **detalle por sector** (tablas equipo–producto) se conserva como
   secciones ancladas a las que apunta cada tarjeta — más completo que el detalle del ejemplo.
3. **JavaScript → TypeScript.** Fuente tipada en `src/app.ts` y `src/anim-init.ts`, con `tsconfig.json`
   en modo `strict`. **El navegador no ejecuta `.ts`**: se compila a `js/app.js` y `js/anim-init.js`,
   que son los que cargan las páginas.
4. **Script en línea retirado** del `<head>` de `index.html` → ahora `js/anim-init.js` (externo), para
   que `script-src 'self'` no tenga ningún script en línea que bloquear.
5. **SEO/compartición:** `robots.txt`, `sitemap.xml`, y por página `meta referrer` + Open Graph/Twitter.
6. **Cabeceras de seguridad y rendimiento** listas para desplegar: `_headers` (Netlify/Cloudflare) y
   `.htaccess` (Apache).
7. **Diseño visual intacto**, salvo los dos cambios solicitados (barra eliminada; chips→tarjetas en Aplicaciones).

## 4. Archivos modificados y creados

**Modificados:** `index.html`, `empresa.html`, `productos.html`, `industrias.html`, `servicios.html`,
`representadas.html`, `contacto.html`, `css/componentes.css`, `js/app.js`.

**Creados:** `tsconfig.json`, `src/app.ts`, `src/anim-init.ts`, `js/anim-init.js`, `robots.txt`,
`sitemap.xml`, `_headers`, `.htaccess`, `docs/auditoria.md` (este informe).

## 5. Configuraciones aplicadas (en `_headers` y `.htaccess`, para el despliegue)

- **Content-Security-Policy:** `default-src 'self'; base-uri 'self'; object-src 'none';
  frame-ancestors 'none'; img-src 'self' data:; font-src 'self'; style-src 'self' 'unsafe-inline';
  script-src 'self'; connect-src 'self'; form-action 'self'; upgrade-insecure-requests`.
  - `script-src 'self'` es posible porque **no queda ningún script ni manejador en línea**.
  - `style-src` conserva `'unsafe-inline'` porque hay estilos en atributo `style="…"` (p. ej.
    `--img:url(...)` de las franjas de foto). Endurecerlo exige migrarlos a clases CSS.
- **Strict-Transport-Security** (HSTS), **X-Content-Type-Options: nosniff**, **Referrer-Policy**,
  **Permissions-Policy** (geolocalización/cámara/micrófono/pago/usb/topics deshabilitados),
  **X-Frame-Options: DENY** (respaldo anti-clickjacking) y **Cross-Origin-Opener-Policy: same-origin**.
- **HTTPS forzado** (301), **compresión** (deflate), **caché** por tipo de recurso, **`Options -Indexes`**
  (sin listado de directorios).
- **Bloqueo de lo no público:** carpetas `/src` y `/docs`, dotfiles (salvo `.well-known`) y extensiones
  `.ts .map .json .md .log .bak .old .orig .ini .sh .ps1`.
- **TypeScript** en modo `strict` (`tsconfig.json`).

## 6. Pruebas realizadas

- **Diagnósticos del IDE** (HTML/CSS/TypeScript) en todo el proyecto: **0 errores, 0 advertencias**.
- **TypeScript `strict`:** compila **sin errores**.
- **Búsqueda dirigida:** **0** `<script>` en línea y **0** manejadores en línea (`onclick`, etc.) → la
  CSP de scripts no rompe nada; el texto dinámico usa `textContent`.
- **Revisión de secretos/rutas locales/depuración** en archivos publicables: **no encontrados**.

**No** realizadas (imposibles en este entorno, **no las doy por superadas**): despliegue HTTPS real,
verificación de cabeceras en navegador o en securityheaders.com, Lighthouse/Core Web Vitals, escaneo de
vulnerabilidades, pruebas con lector de pantalla y pruebas en dispositivos físicos.

## 7. Resultados obtenidos

- Estructura de **Aplicaciones alineada al ejemplo**.
- Código de front **tipado** (TypeScript) y **sin script en línea**.
- **SEO técnico**: `sitemap.xml`, `robots.txt`, `canonical` (ya existía) y Open Graph por página.
- **Conjunto completo de cabeceras** de seguridad listo para aplicar al desplegar.
- **Interfaz y experiencia sin alterar** (salvo lo solicitado).

## 8. Riesgos y pendientes (NO resueltos / NO verificables aquí)

- Las cabeceras (CSP, HSTS, X-Frame-Options, etc.) **solo surten efecto al desplegar** en un servidor
  HTTPS que lea `_headers` o `.htaccess`. En la vista local `file://` **no aplican**. **Sin verificar en producción.**
- **No se puede declarar el sitio "completamente seguro"** sin despliegue ni escaneo.
- `style-src 'unsafe-inline'` sigue activo por los estilos en atributo; para quitarlo hay que migrarlos a CSS.
- **Imágenes** sin convertir a WebP/AVIF ni redimensionar; **minificación** de HTML/CSS/JS **no hecha**
  (son pasos de build/despliegue; hacerlo a mano rompería la mantenibilidad).
- **Formulario** sin backend: no envía. Falta endpoint con validación en servidor, anti-spam (Turnstile/
  honeypot) y *rate limiting*.
- **Datos sin confirmar** del dossier (NIT, direcciones en conflicto, cifras, etc.) **siguen fuera** del
  sitio por decisión (ver `docs/pendientes.md`). Varias fichas de producto y asociaciones equipo–producto
  están marcadas `[[CONFIRMAR]]`.
- `og:image` usa una foto vertical; conviene una imagen dedicada 1200×630.
- **HSTS `preload`:** no inscribir el dominio en la lista *preload* hasta confirmar HTTPS estable en el dominio y subdominios.

## 9. Recomendaciones

1. **Desplegar con HTTPS.** Netlify/Cloudflare Pages usan `_headers`; Apache usa `.htaccess`; para IIS
   hace falta un `web.config` equivalente (se puede generar si se confirma ese hosting).
2. **Tras desplegar:** verificar cabeceras (securityheaders.com / DevTools), correr Lighthouse y confirmar
   consola sin errores (que la CSP no bloquee ningún recurso real).
3. **Pipeline de build:** `tsc` (ya configurado) + minificación (esbuild/terser) + conversión de imágenes a
   WebP/AVIF con *fallback*.
4. **Endpoint del formulario** con validación en servidor + anti-spam + *rate limiting*, y la
   **Política de Tratamiento de Datos** (Ley 1581 de 2012).
5. **Confirmar con Sudamin** los datos marcados `[[CONFIRMAR]]` antes de publicar.
6. **Opcional, para acercarse más al ejemplo:** páginas de *Información Técnica* y *Preguntas Frecuentes*,
   y versión en **portugués (PT)**.
