# Dirección de arte — Sitio web Sudamin (BORRADOR)

> Estado: **borrador**. Fecha: 2026-12-07.
> **El manual de marca real de Sudamin manda sobre todo esto.** Como `_insumos/` está vacío (sin logo ni colores oficiales), lo de abajo es una propuesta provisional derivada de la materialidad del sector, a validar/reemplazar con el vector del logo y el kit de marca.

## Concepto

La identidad parte de la **materialidad refractaria**: alúmina, chamota, magnesita, grafito y acero. La **incandescencia** (el color del material al rojo vivo) es el único acento cálido y se usa de forma **escasa**: un filete superior, el borde inferior de un título de sección, el foco visible y la cara caliente del gráfico de corte. Nada de degradados, brillos ni efectos: el calor se insinúa, no se decora.

## Color — paleta REAL de marca

Tomada del **logo oficial de Sudamin** (recuperado del sitio archivado): **naranja + gris** sobre blanco. Reemplaza a la paleta provisional derivada de materiales. Tema **claro y corporativo**.

| Token | Hex | Origen | Uso |
|---|---|---|---|
| `--naranja` | `#f05a22` | logo Sudamin | acento principal, CTA, enlaces |
| `--naranja-2` | `#d2491a` | — | hover / presionado |
| `--gris` | `#86888a` | logo Sudamin | gris secundario |
| `--tinta` | `#202124` | — | texto |
| `--papel` / `--papel-2` | `#ffffff` / `#f6f4ef` | — | fondos |
| `--carbon` | `#1b1c1f` | — | banda oscura (Representadas) y pie |

El naranja se reserva para acentos, CTA y enlaces (no para bloques grandes de texto; el texto es casi-negro sobre claro, contraste > 4.5:1). La materialidad (chamota/magnesita/acero) se conserva solo dentro del **diagrama SVG** del revestimiento. <span>[[CONFIRMAR: hex exactos contra el manual de marca]]</span>

## Tipografía (auto-hospedada, woff2)

Para un resultado **moderno** y sin dependencias de terceros en runtime, se auto-hospedan fuentes de **licencia libre (SIL OFL)** en `assets/fonts/`, fuera de la lista prohibida (Inter, Roboto, Arial, Poppins, Montserrat, etc.):

- **Display y texto:** **Archivo** (pesos 400/600/800) — grotesca industrial contemporánea, buena para titulares grandes y para texto.
- **Datos:** **IBM Plex Mono** (500) para líneas técnicas, teléfonos y etiquetas.
- Respaldos del sistema: `system-ui`/`Segoe UI` y `Consolas`.

Archivos descargados (subconjunto latino, ~14 KB c/u): `archivo-400/600/800.woff2`, `plexmono-500.woff2`. Licencia: SIL Open Font License 1.1 (Archivo © Omnibus-Type; IBM Plex © IBM).

**Pendiente de producción:** subconjunto específico (solo glifos usados) y precarga de la fuente crítica; verificar glifos ñ, tildes, °, ±, ≤, ₂, ³. La decisión final se valida contra el manual de marca de Sudamin. <span>[[CONFIRMAR: decisión final contra manual de marca]]</span>

## Composición y oficio

- Grilla flexible, **alineación a la izquierda** predominante; ritmo distinto entre secciones (no se repite la misma estructura: hero asimétrico, lista de definiciones, banda de 3 industrias con filete, tabla técnica, formulario).
- Radios y sombras discretos y consistentes (`--radio: 2px`).
- **Gráfico de oficio en SVG**: corte del revestimiento refractario (cara caliente → capa de trabajo → seguridad → aislante → carcasa de acero), con la temperatura decreciente. Es esquema genérico del sector; los valores salen de la ficha técnica real.
- **Fotografía**: solo real de Sudamin (planta, producto, EPP), con tratamiento de color consistente. Mientras no exista, marcador visible + entrada en `docs/shot-list.md`. **Prohibido** generar imágenes con IA de planta, producto o personas.

## Qué se evitó deliberadamente (lista anti-IA)

Sin degradados morado/azul/cian, blobs, glassmorphism, brillos, texto con degradado, partículas; sin hero centrado con dos botones; sin grilla de 3 tarjetas idénticas con ícono; sin emojis-ícono; sin contadores animados; sin logos de clientes ni testimonios; sin fotos de stock de gente sonriendo; sin muletillas ("soluciones integrales", "de vanguardia", etc.).

## Lenguaje visual (v2): ficha técnica / plano de ingeniería

Para alejarse de lo genérico, el sitio adopta la estética de un **documento técnico**:
- **Bloque superior oscuro** (barra de utilidad + cabecera + hero en acero) que contrasta con el cuerpo claro y el pie oscuro.
- **Encabezados de sección numerados** (`01 · EMPRESA`) en monoespaciada, con filete y un nodo incandescente.
- **Servicios como "libro de partidas"** (ledger numerado con hairlines y realce al pasar el cursor), no tarjetas clonadas.
- **Rejilla técnica tenue** de líneas en el hero (patrón de ingeniería, no degradado de color) y **esquinas técnicas** (`.marco`) en el diagrama.
- Números y datos en **IBM Plex Mono**; titulares grandes en **Archivo 800**.
- Incandescencia solo en: filos de sección, filo de la cara caliente del corte, estados hover y el CTA principal.

## Estructura de archivos (borrador estático, sin Astro aún)

CSS y JS separados por carpetas: `css/tokens.css` (variables + @font-face), `css/base.css` (reset, tipografía, utilidades), `css/componentes.css` (cabecera, hero, secciones, formulario, pie), `js/app.js` (menú, formulario, cookies). Al migrar a Astro, estos tokens y componentes se trasladan a `src/styles/` y `src/components/`.
