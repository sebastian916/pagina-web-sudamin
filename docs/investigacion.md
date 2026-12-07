# Investigación — Sitio web Sudamin (BORRADOR)

> Estado: **borrador**. Fecha: 2026-12-07.
> Regla nº1: no se inventa nada. Lo no verificable se marca `[[CONFIRMAR]]` y se registra en [pendientes.md](./pendientes.md).
> Jerarquía de fuentes de verdad: `_insumos/` (vacío a la fecha) → sitio actual (ilegible, ver abajo) → fuentes públicas citadas aquí.

## 1. Estado de las fuentes

| Fuente | Estado | Nota |
|---|---|---|
| `_insumos/` | **Vacío / inexistente** | No hay logo, datos de empresa, fotos ni fichas técnicas. |
| Sitio actual `https://www.sudamin.com.co` | **Ilegible** | Error TLS: el host presenta un certificado de `*.prod.sin2.secureserver.net` (GoDaddy) que no cubre el dominio. Fallo permanente para las herramientas automáticas. **Hallazgo relevante para la migración.** |
| Fuentes públicas | Parcial | Directorios de empresas y datos de comercio exterior (abajo). |

## 2. Datos confirmables (con fuente)

- **Razón social:** Sudamin S.A.S. — **NIT 800085480**. Sector refractario. Fuente: Veritrade.
- **Comercio exterior:** importa de China, Brasil y Turquía; exporta a Venezuela, Ecuador y Perú; ~245 operaciones de importación registradas. Fuente: Veritrade / Panjiva.
- **Industrias atendidas:** metalurgia/siderurgia, cemento, petroquímica. Fuente: ZoomInfo. (Coincide con el supuesto del encargo.)
- **Sede:** perfiles de empresa ubican la sede principal en **Bogotá**. Fuente: EMIS.

### Fuentes
- Veritrade (comercio exterior, NIT): https://www.veritradecorp.com/en/colombia/imports-y-exports-sudamin-sas/nit-800085480
- EMIS (perfil Sudamin S A S, Bogotá): https://www.emis.cn/php/company-profile/CO/Sudamin_S_A_S_en_1214933.html
- EMIS (Sudamin Services SAS, 2010): https://www.emis.cn/php/company-profile/CO/Sudamin_Services_SAS_en_3406012.html
- ZoomInfo (industrias): https://www.zoominfo.com/c/sudamin/546927843
- informacolombia (directorio refractarios): https://www.informacolombia.com/directorio-empresas/actividad/2391_FABRICACION-DE-PRODUCTOS-REFRACTARIOS

## 3. Datos ambiguos o no confirmados

- **Sogamoso (Boyacá):** un directorio lista "Sudamin S.A.S." en Sogamoso, pero las fuentes no concuerdan (¿planta?, ¿otra entidad?, ¿error?). En Sogamoso existe además otra empresa del sector ("Refractarios Magnesita Colombia"). → `[[CONFIRMAR]]`
- **Direcciones y teléfonos exactos** por sede → `[[CONFIRMAR]]`
- **"Sudamin Services S.A.S."** (EMIS, constituida 2010-03-03): relación con Sudamin S.A.S. → `[[CONFIRMAR]]`
- **Nº de empleados** (EMIS: 52 en 2024) → `[[CONFIRMAR]]`
- **Catálogo de productos, servicios, materias primas** específicos de Sudamin → `[[CONFIRMAR]]` (los listados "made-in-china" de la búsqueda son genéricos, NO de Sudamin).
- **Certificaciones, año de fundación, misión/eslogan oficiales** → `[[CONFIRMAR]]`
- **Identidad visual** (logo vectorial, colores de marca, tipografías) → `[[CONFIRMAR]]` (no hay fuente; depende de `_insumos/`).

## 4. Supuestos del encargo (a validar con insumos)

- Público: jefes de mantenimiento, ingenieros de proceso y compradores de plantas industriales.
- Objetivo: generar solicitudes de cotización técnica; catálogo técnico confiable.
- Tono: técnico, sobrio, directo; trato de usted; español de Colombia.
- Sin login ni área privada.

## 5. Pendiente de esta fase

- Análisis de 4–6 referentes del sector (competidores) para diferenciación — **no realizado aún**.
- Extracción del sitio actual — realizada por **vía alterna**: WebFetch está bloqueado para archive.org y los hosts en vivo tienen el certificado vencido/incorrecto (`www.`/`web.`) o DNS caído (`crm.`), pero **PowerShell sí alcanza Wayback Machine** y se leyó el contenido archivado real (ver sección 6).

## 6. Contenido real del sitio (vía Wayback Machine)

> Fuente: snapshots archivados de `sudamin.com.co/es/` (2025) leídos con PowerShell desde web.archive.org. Es contenido del propio sitio de Sudamin.

**Corrección importante de supuesto:** Sudamin NO es un fabricante de ladrillos. Se presenta como empresa de **servicios de ingeniería refractaria, representación/distribución de marcas y materias primas** para la industria **siderúrgica**. Sitio **bilingüe español/portugués**; operación **Colombia + Brasil**.

- **Título/eslogan:** "Sudamin | Soluciones en refractarios y materias primas". Home: "Soluciones en refractarios, servicios y materias primas".
- **Desde 1990.**
- **Misión (textual):** "Ofrecemos soluciones para la industria latinoamericana, actuando en la producción de materiales refractarios, materiales para el tratamiento de metales líquidos y servicios industriales…".
- **Visión:** ampliar actuación en América Latina en industrias metalúrgica, cementera y petroquímica.
- **Valores:** seguridad/salud/medio ambiente, flexibilidad, compromiso, fiabilidad, calidad y servicio, innovación, sencillez.
- **Servicios:** secado y calentamiento; confort térmico; aislamiento térmico; mantenimiento de refractarios; mantenimiento mecánico; montajes y reparaciones industriales; montaje mecánico.
- **Tecnología:** metodología BIM, realidad virtual, gestión de activos.
- **Representadas:** INTOCAST, MAPEKO, CARBOOX (Colombia, siderurgia: refractarios moldeados, arenas y sistemas de calentamiento; áreas de reducción, fusión y colada); VisionTIR (Sudamérica, termografía).
- **Sedes de contacto:** Turbaco–Arjona (Bolívar, Colombia), tel +57 317 364 8330; Belo Horizonte (Brasil), Rua Queluzita 34 Local 1712, tel +55 31 3197 6430. Correo: contato@sudamin.com.co. Otras líneas: +57 318 285 6153, +57 608 772 4848 (Boyacá). Redes: Facebook (facebook.com/sudaminsas), LinkedIn e Instagram <span>[[CONFIRMAR URLs]]</span>.
- **Páginas legales reales:** Política de privacidad, Código ético, Línea ética, Informes de equidad salarial, SGI, Certificaciones, Seguridad en el trabajo.
- **Estructura real (slugs):** /es/empresa, /es/o-que-fazemos, /es/nossos-locais, /es/missao-visao-e-valores, /es/representadas, /es/servicos (+ cada servicio), /es/metodologia-bim, /es/realidade-virtual, /es/gestao-de-ativos, /es/clientes, /es/noticias, /es/contato.

### Pendiente real
- Confirmar la relación entre este Sudamin (servicios; Turbaco/Belo Horizonte) y los registros de directorios (NIT 800085480, Bogotá/Sogamoso). Puede haber más de una entidad o direcciones antiguas.
- Dominio en vivo con **TLS roto** (`www`/`sudamin.com.co` sirven cert de GoDaddy; `web.` vencido): hallazgo para la migración.
