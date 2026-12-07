# Pendientes y `[[CONFIRMAR]]` — Sitio web Sudamin

> Estado: **borrador**. Última actualización: 2026-12-07.
> Esta lista recoge lo que NO se puede dar por cierto sin que el cliente lo confirme o entregue.

## ✔ Resuelto en esta versión (con fuente real)

- **Fotografías de obra:** 9 imágenes entregadas por la empresa, distribuidas en todas las páginas y mostradas **completas** (sin recorte). Ver [creditos-imagenes.md](./creditos-imagenes.md).
- **Logo:** PNG oficial en uso (naranja/gris). *Falta el vector.*
- **Colores de marca:** naranja `#f05a22`, gris `#86888a` (del logo).
- **Año de fundación:** "Desde 1990" (del propio sitio).
- **Misión, visión y valores:** textuales del sitio de Sudamin.
- **Servicios (9):** montaje de refractarios, mantenimiento refractario, demolición robotizada, secado y calentamiento, aislamiento térmico, confort térmico, ingeniería térmica, termografía y monitoreo (VisionTIR), montaje mecánico.
- **Tecnología:** la página independiente se **eliminó** (a pedido); su contenido útil (demolición robotizada, termografía/VisionTIR, monitoreo y centros de comando) se integró en **Servicios**.
- **Representadas:** INTOCAST, MAPEKO, CARBOOX, VisionTIR (del sitio).
- **Aplicaciones (antes "Industrias"):** reconstruida con el dossier — 7 sectores + "otros", con equipos por sector, producto representativo y el ciclo completo de aplicación.
- **Sedes y contacto:** Turbaco–Arjona (Bolívar, Colombia) y Belo Horizonte (Brasil); correo `contato@sudamin.com.co`; teléfonos y redes (Facebook, Instagram, LinkedIn) del sitio.
- **Dominio canónico:** `https://www.sudamin.com.co` (confirmado por el dominio del correo).
- **Rediseño (2026-12-07):** estructura inspirada en iunge.cl (hero + tira de estadísticas + familias de producto + "por qué Sudamin" + industrias + representadas + CTA con teléfono) sobre la marca de Sudamin, con animaciones de entrada suaves.
- **Página de Productos (nueva):** `productos.html`, con botón en el menú de las 7 páginas. Portafolio del dossier: no moldeados (SUCRAX, SUCAST, SUDACAST, SUDABOND + líneas Sudamag/Sudagun/Sudajet/Sudamix), moldeados (ladrillos básicos/dolomíticos/alúmina), pre-moldeados (portatapón, deltas, inhibidores), tratamiento de metales líquidos y materias primas.
- **Empresa reconstruida:** historia (línea de tiempo), tres pilares (productos/servicios/materias primas), MVV textual y presencia Colombia–Brasil.
- **Menú (2026-12-07):** Empresa · Productos · Aplicaciones · Servicios · Representadas · Contacto. Se eliminó "Tecnología" (contenido movido a Servicios) y se omitió "Aplicaciones Domésticas" del ejemplo iunge.

## ⚠ Datos del dossier NO publicados (a propósito, hasta que confirmes)

Se integró un dossier corporativo detallado. Por prudencia **no** se pusieron en el sitio público, pero quedan listos para añadir si los confirmas:

- **NIT 800.085.480-9** (ahora corroborado por Tusdatos/eInforma) y **CNPJ 30.957.357/0001-23** (Sudamin Brasil). Es normal poner el NIT en el pie en Colombia.
- **Direcciones exactas:** planta S.A.S en **Sogamoso, Boyacá** (Calle 54 #10E-65) vs. operación de servicios en **Cartagena/Turbaco, Bolívar**. El sitio actual mezclaba ambas; en Empresa se dejó a nivel de región (Boyacá y Bolívar) para no publicar datos en conflicto.
- **Cifras financieras y nº de empleados:** las fuentes se contradicen (52/94/137/201–500 empleados; ingresos) → no van en una web de marketing.
- **Origen histórico** ("fundada por exfuncionarios de Amerex S.A.") y el **proceso arbitral** con Refractarios Magnesita: omitidos del sitio por ser sensibles; la historia se contó en positivo (fundación 1990, transferencia tecnológica, alianzas, expansión a Brasil).
- **Fichas técnicas de producto:** las temperaturas mostradas en `productos.html` son **orientativas** y están marcadas `[[CONFIRMAR]]`; falta la ficha oficial (composición, densidad, T° de servicio) de cada referencia.

## A. Bloqueos de entorno (lo decides tú)

- [ ] **Toolchain:** Node.js LTS + Git no instalados → sin Astro, build, pruebas ni commits. (Decisión actual: *no construir en local por ahora*.)
- [ ] **Ubicación OneDrive:** riesgo de sincronización si más adelante se instala `node_modules` aquí.

## B. Datos de empresa — pendientes de confirmar

- [ ] **NIT y razón social exactos.** Candidato público: **NIT 800085480** (Veritrade asocia ese NIT a "Sudamin S.A.S."). **No se puso en el sitio** por no poder verificarlo de forma independiente (Veritrade responde 403; sin confirmación en RUES/DIAN). Confírmalo y lo agrego.
- [ ] **"Sudamin Services S.A.S."** (EMIS, constituida 2010): ¿es la misma empresa o una relacionada?
- [ ] **Discrepancia de ubicación:** el sitio indica Turbaco (Bolívar); directorios listan Sudamin en **Sogamoso (Boyacá)** y perfiles en **Bogotá**. ¿Cuántas sedes hay y cuál es la función de cada una? (Hay una línea telefónica de Boyacá: +57 608 772 4848.)
- [ ] **Nº de empleados** (EMIS indica 52 en 2024, sin confirmar).
- [ ] **Certificaciones** (ISO u otras) — solo si son reales y verificables.

## C. Catálogo técnico — pendiente de ampliar

- [ ] Descripción **detallada** (alcance) de cada servicio; hoy hay descripciones generales correctas pero sin especificaciones.
- [x] Catálogo de **productos** publicado en `productos.html` (del dossier). *Falta la ficha técnica oficial de cada referencia (composición, densidad, T° máxima de servicio); las temperaturas mostradas son orientativas y van marcadas `[[CONFIRMAR]]`.*
- [ ] Logos oficiales y portafolio de cada **representada** (INTOCAST, MAPEKO, CARBOOX, VisionTIR) — no se usan sin autorización.
- [ ] Fotografía específica por **sector industrial** (hoy cada sector usa ícono).

## D. Identidad visual — pendiente

- [ ] Logo en **vector** (SVG/AI/PDF).
- [ ] Tipografías **de marca** oficiales (hoy se usan Archivo + IBM Plex Mono, de licencia libre, como aproximación).
- [ ] **Videos** de obra (mencionados por el cliente, aún no entregados).

## E. Legal — pendiente

- [ ] **Política de Tratamiento de Datos** (Ley 1581 de 2012) oficial. El sitio real la tiene; falta construir la página y enlazarla desde el formulario (hoy apunta a `#politica`).
- [ ] Términos de uso y política de cookies oficiales.
- [ ] Autorización de imagen de personas identificables en las fotos (Ley 1581).

## F. Tareas del cliente (fase de entrega)

- [ ] Verificar/arreglar el **certificado TLS** del dominio actual (hoy roto: sirve cert de GoDaddy).
- [ ] Search Console, Perfil de Empresa en Google, DNS (cuando haya sitio en producción).
