# Inventario de herramientas — Sitio web Sudamin (BORRADOR)

> Estado: **borrador**. Fecha: 2026-12-07.
> Qué hay realmente disponible en esta sesión, mapeado a las fases del encargo. Honesto: separa lo usable ahora de lo que requiere autenticación o no aplica.

## Disponibles y usables ahora

| Herramienta | Fase | Para qué | Estado |
|---|---|---|---|
| WebSearch | Investigación | Fuentes públicas citables sobre Sudamin | Usada (resultados en `investigacion.md`) |
| Agente `web-fetch` | Investigación | Leer sitio actual y competidores | Usado; **sitio actual falla por TLS** |
| `searchfit-seo` (skills) + agentes `competitor-analyzer`, `seo-auditor` | Investigación/Estrategia/QA | Brechas SEO, keywords, auditoría | Disponible, no usado aún |
| `frontend-design` (obligatoria) | Diseño | Dirección de arte | Disponible, pendiente (necesita colores/logo reales) |
| `design:ux-copy`, `design:design-system`, `design:accessibility-review`, `design:design-critique` | Estrategia/Diseño/QA | Copy, tokens, WCAG, crítica | Disponible |
| `engineering:code-review`, `testing-strategy`, `deploy-checklist`, `documentation` | Construcción/QA/Entrega | Seguridad, pruebas, docs | Disponible (código pendiente de toolchain) |
| `pdf`, `docx`, `xlsx` | Investigación | Leer fichas técnicas/FDS | Disponible, **sin archivos aún** (`_insumos/` vacío) |
| Claude Artifacts / Claude Docs | Varias | Prototipos y documentos | Disponible |
| Figma MCP, Canva MCP, Gamma | Diseño | Tokens, componentes, piezas | Disponible (requiere definir archivo/marca) |

## Requieren autenticación (NO disponibles en esta sesión)

Cloudflare, Supabase, Microsoft 365 / SharePoint, Google Calendar, Slack, Trello, WordPress, Miro.
- Impacto: **hosting/preview Cloudflare, Turnstile y variables** no se pueden tocar sin autorizar/autenticar; **SharePoint/Drive** para traer logo/fotos tampoco.

## Fallaron al conectar

- n8n MCP (404) y `definite` (endpoint no encontrado) → el flujo de leads n8n no es operable ahora.

## Faltan en el sistema (no instaladas)

- **Node.js / npm / Git**: sin ellas no hay proyecto Astro, build, `npm audit`, Lighthouse CI ni Playwright.
- **Playwright MCP**: no conectado (e2e pendiente).

## No se usan por política del encargo

- Generadores de imágenes IA para personas, planta, productos u obras.
- `theme-factory` (temas prefabricados), `design-mirror` (replicar otro sitio).
- Conectores de correo, empleo y video (sin relación con la web).
