<div align="center">

<img src="https://raw.githubusercontent.com/PerryLink/dsh-irb/main/docs/assets/dsh-irb-tool-card-2026-12-13.png" width="100%" alt="Tarjeta real del resultado de dsh-irb: la llamada irb_export expandida en la interfaz web de DeepSeek Harness, con sus argumentos de entrada y la salida real">

<sub>la lista de 18 elementos acierta 18/18 con 0 esenciales ausentes; el nivel de riesgo orientativo es greater_than_minimal (participantes vulnerables, menores, temas sensibles) con 3 salvaguardas recomendadas; la lista Markdown + SARIF está exportada. Una lista de partida, no una decisión del comité.</sub>

# dsh-irb

Versión actual `0.1.14`.

**Prepara la solicitud de ética antes de que lo haga el comité — y sabe qué declaraciones esenciales siguen faltando.**

*Una lista de comprobación de 18 ítems por palabra clave para solicitudes de ética, un nivel de riesgo orientativo con las salvaguardas que implica y una exportación Markdown + SARIF que puedes adjuntar a la solicitud.*

[English](README.md) · [简体中文](README-zh.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%5E22.19%20%7C%7C%20%3E%3D24.9-brightgreen.svg)]()

</div>

---

## Qué hace

- **`irb_check`** — 18 ítems: título, IP/contacto, finalidad, diseño, participantes/elegibilidad, reclutamiento, consentimiento informado, asentimiento de menores, riesgos, beneficios, confidencialidad/protección de datos, grupos vulnerables, compensación, conflictos, retención, difusión, ética animal (3R) y bioseguridad/muestras humanas. Los ítems presentes obtienen localizadores de caracteres; los ítems esenciales ausentes obtienen recomendaciones.
- **`irb_risk`** — marcas estructuradas (grupos vulnerables, menores, prisioneros, embarazo, deterioro cognitivo, engaño, temas sensibles, procedimientos invasivos, muestras biológicas, datos genéticos, provocación en humanos, terapia génica, decisiones automatizadas) → nivel orientativo más las salvaguardas que exige cada factor.
- **`irb_export`** — Markdown (tabla de ítems, tabla de riesgo, salvaguardas) + SARIF 2.1.0, además de evidencia REP cuando se comprueba la solicitud.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-irb/main/docs/assets/dsh-irb-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-irb/main/docs/assets/dsh-irb-flow-v5-light.svg" width="100%" alt="dsh-irb estructura: el texto de la solicitud o una ruta del espacio de trabajo se lee con comprobaciones de contención, se contrasta con 18 ítems de palabras clave, se registra como checks[] de REP con pass, warn y skipped, se combina con el nivel de riesgo orientativo y se exporta a Markdown y SARIF 2.1.0">
</picture>

*Estructura: leer → comprobar → exportar; `checks[]` y el `risk` orientativo son las dos salidas, y un ítem opcional ausente queda como `skipped` con `code: not_applicable`, nunca como pass. Las etiquetas internas del diagrama son los nombres reales de herramientas, ítems y campos, así que la misma imagen sirve para los cinco idiomas.*

## Qué no hace

- **Sin aprobación ni asesoramiento jurídico.** Una lista de comprobación no puede sustituir la decisión del IRB/IACUC; la exportación lo dice.
- **Sin juicio de suficiencia.** Detecta si una declaración existe, no si es suficiente.
- **Sin estándar de clasificación del riesgo.** El nivel es orientativo y debe confirmarlo el comité.
- **Sin DOCX/PDF.** Convierte a `.md`/`.txt` (texto de PDF: `dsh-doc-anchor`).
- **Sin integración con el portal de envío.**

## Factores de riesgo y salvaguardas

| Marca | Salvaguarda recomendada |
|---|---|
| grupos vulnerables | procedimientos adicionales de consentimiento/asentimiento y supervisión independiente |
| menores | asentimiento adecuado a la edad más consentimiento de los padres |
| prisioneros | defensor independiente y protección contra la coacción |
| mujeres embarazadas/fetos | evaluación específica del riesgo fetal y materno |
| deterioro cognitivo | evaluación de la capacidad y consentimiento del representante autorizado |
| engaño | sesión informativa posterior y una exención justificada de la divulgación completa |
| temas sensibles | vías de derivación y formación de entrevistadores |
| procedimiento invasivo | supervisión clínica, notificación de eventos adversos y reglas de detención |
| muestras biológicas | manejo de muestras, bioseguridad y consentimiento para uso secundario |
| datos genéticos | consentimiento específico y política de hallazgos incidentales |
| provocación en humanos | comité de monitorización de seguridad y reglas de escalada de dosis |
| terapia génica | seguimiento a largo plazo y aprobación regulatoria |
| decisiones automatizadas | revisión humana y una vía de apelación |

## Herramientas

### `irb_check`

`{ text? | path?, persist? }` → `{ ok, analysis, evidenceId?, recordPath? }`.

### `irb_risk`

`{ vulnerableGroups?, minors?, prisoners?, pregnantWomen?, cognitiveImpairment?, deception?, sensitiveTopics?, invasiveProcedure?, biologicalSamples?, geneticData?, humanChallenge?, geneTherapy?, aiDecisionMaking? }` → `{ ok, risk }`.

### `irb_export`

`{ analysis, risk?, title? }` → `{ ok, markdown, sarif }`.

### Códigos de error

`INVALID_INPUT` · `NOT_FOUND` · `PATH_ESCAPE` · `NOT_A_FILE` · `TOO_LARGE` · `UNSUPPORTED_FILE` · `STORE_ERROR`

## Compatibilidad e instalación

| | |
|---|---|
| DeepSeek Harness | **`dsh-v0.3.0-rc.4`** (verificado 2026-12-18); peer `>=0.1.2-rc.1 <0.2.0 \|\| >=0.1.5-alpha.1 <0.2.0 \|\| >=0.1.6-0 <0.2.0 \|\| >=0.1.7-0 <0.2.0 \|\| >=0.2.0-0 <0.4.0-0 \|\| >=0.2.1-0 <0.4.0-0 \|\| >=0.2.2-0 <0.4.0-0 \|\| >=0.2.3-0 <0.4.0-0 \|\| >=0.3.0-0 <0.4.0-0` |
| Node | `^22.19.0 \|\| >=24.9.0` (probado en `24.22.1`), solo ESM |
| Pares | `@perrylink/dsh-research-core ^0.1.0`, `@deepseek-ai/cordis ^4.0.5-alpha.1 \|\| ~4.2.0-alpha.3`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/schemastery ^3.18.5-alpha.1 \|\| ~3.20.0-alpha.3` |
| Dependencias en tiempo de ejecución | **cero** |

```sh
dsh plugin --profile <name> add @perrylink/dsh-research-core dsh-irb
dsh --profile <name> --dump-config | grep dsh-irb
```

## Configuración

| Clave | Predeterminado | Significado |
|---|---|---|
| `enabled` | `true` | `false` no monta nada |
| `root` | `.irb` | raíz del almacén y de los registros |
| `workspaceRoot` | `process.cwd()` | las rutas de la solicitud deben resolverse dentro de él |
| `maxChars` | `1000000` | límite de caracteres (falla, nunca trunca) |
| `persist` | `true` | guarda la solicitud comprobada como evidencia REP + registro |

## Límites de seguridad

- Solo lectura sobre la solicitud; escrituras solo bajo `root`.
- Contención mediante `realpath`; DOCX/PDF se rechazan con una indicación de conversión.
- Con `persist: true` (el valor predeterminado) el texto de la solicitud comprobada se guarda como evidencia REP bajo `root`; puede contener datos personales, así que usa `persist: false` o protege el almacén en consecuencia.
- El texto de la solicitud son datos; el contenido con forma de instrucción nunca se ejecuta.

## Evaluación

El hero del README es ahora una **captura real de la tarjeta de resultado de la herramienta**, `docs/assets/dsh-irb-tool-card-2026-12-13.png`: la salida real de la herramienta se convirtió con `make-session.mjs` en una sesión fixture v4 validada por el host, la renderizó la interfaz web de DSH v0.3.0-rc.1 en un `DSH_HOME` aislado y se capturó con Playwright (2026-12-13; este repositorio no incluye `samples/quickstart`, así que la entrada es la entrada legal mínima construida a partir del esquema de la herramienta y el README, marcada `input_constructed: true` en el spec; tubería de captura: [`00-live/fleet-2026-12-13/assets/toolview-capture/README.md`](https://github.com/PerryLink/deepseek-community-hub/blob/main/00-live/fleet-2026-12-13/assets/toolview-capture/README.md)). Los banners hero antiguos generados, el diagrama de flujo y las imágenes de demostración permanecen en `docs/assets/` para enlaces externos.

![conjunto de pruebas de dsh-irb: una mockup ilustrativo (salida real renderizada) de los 3 archivos de prueba — 6 pruebas de la lista de comprobación, 7 pruebas de tiempo de ejecución y herramientas y el contrato de montaje pasan](https://raw.githubusercontent.com/PerryLink/dsh-irb/main/docs/assets/dsh-irb-demo.gif)

*Animado: la salida real de `pnpm test` el 2026-11-21 (3 archivos de prueba). El plugin no tiene CLI, así que su propio conjunto de pruebas es la ejecución — lista de comprobación, riesgo orientativo, registro REP y exportación.*

**14 pruebas**: ítems presentes/ausentes de la lista de comprobación y lista de esenciales ausentes, menciones genéricas de consentimiento o comité de ética que no se confunden con asentimiento o contenido animal, rechazo de texto vacío, riesgo mínimo, salvaguardas de menores + engaño, las trece marcas de riesgo, tiempo de ejecución (validez del registro REP, comprobaciones opcionales ausentes registradas como skipped, rechazo de traversals/binarios/exceso de tamaño/vacío), protecciones de las herramientas ante análisis/riesgo malformados, esquemas de las herramientas, de comprobación a riesgo y a exportación de extremo a extremo, ramas de fallo y contrato del paquete.

No se declara ningún benchmark: la presencia de palabras clave está fijada por fixtures; no existe un corpus etiquetado de solicitudes de ética.

## Limitaciones conocidas (v0.1)

- Solo señales de palabras clave en inglés y chino; una declaración redactada de otra forma puede pasarse por alto.
- Las marcas de riesgo vienen de quien llama, no del texto de la solicitud.
- Sin reglas específicas de jurisdicción (detalles de HIPAA, GDPR y 涉及人的生命科学和医学研究伦理审查办法).
- Sin estructura de secciones para protocolos animales más allá de la comprobación de palabras clave 3R.

## Licencia

Apache-2.0. Ningún código de terceros en tiempo de ejecución.

## Familia y agradecimientos

<details>
<summary>Desplegar todos los plugins</summary>

| Plugin | Estado |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 RETIRADO — ver el README del repositorio |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 CONGELADO — ver el README del repo |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-drill-script-check](https://github.com/PerryLink/dsh-drill-script-check)** |  |
| **[dsh-eia-guide-check](https://github.com/PerryLink/dsh-eia-guide-check)** |  |
| **[dsh-emergency-plan](https://github.com/PerryLink/dsh-emergency-plan)** |  |
| **[dsh-essay-rubric-check](https://github.com/PerryLink/dsh-essay-rubric-check)** |  |
| **[dsh-evidence-check](https://github.com/PerryLink/dsh-evidence-check)** |  |
| **[dsh-export-ctl-check](https://github.com/PerryLink/dsh-export-ctl-check)** |  |
| **[dsh-fast](https://github.com/PerryLink/dsh-fast)** |  |
| **[dsh-fmea-table-check](https://github.com/PerryLink/dsh-fmea-table-check)** |  |
| **[dsh-forecast-penalty](https://github.com/PerryLink/dsh-forecast-penalty)** |  |
| **[dsh-fund-research](https://github.com/PerryLink/dsh-fund-research)** |  |
| **[dsh-github-bot](https://github.com/PerryLink/dsh-github-bot)** |  |
| **[dsh-gongwen-flow-check](https://github.com/PerryLink/dsh-gongwen-flow-check)** |  |
| **[dsh-gongwen-word-check](https://github.com/PerryLink/dsh-gongwen-word-check)** |  |
| **[dsh-guard-plan-qc](https://github.com/PerryLink/dsh-guard-plan-qc)** |  |
| **[dsh-hazchem-check](https://github.com/PerryLink/dsh-hazchem-check)** |  |
| **[dsh-hazplan-check](https://github.com/PerryLink/dsh-hazplan-check)** |  |
| **[dsh-hidden-risk-map](https://github.com/PerryLink/dsh-hidden-risk-map)** |  |
| **[dsh-hs-classify](https://github.com/PerryLink/dsh-hs-classify)** |  |
| **[dsh-icd-rule-check](https://github.com/PerryLink/dsh-icd-rule-check)** |  |
| **[dsh-industry-research](https://github.com/PerryLink/dsh-industry-research)** |  |
| **[dsh-lawcite-adapter](https://github.com/PerryLink/dsh-lawcite-adapter)** |  |
| **[dsh-laya](https://github.com/PerryLink/dsh-laya)** |  |
| **[dsh-lc-doc-check](https://github.com/PerryLink/dsh-lc-doc-check)** |  |
| **[dsh-learning-gap-check](https://github.com/PerryLink/dsh-learning-gap-check)** |  |
| **[dsh-library](https://github.com/PerryLink/dsh-library)** |  |
| **[dsh-local-ai](https://github.com/PerryLink/dsh-local-ai)** |  |
| **[dsh-lsp-actions](https://github.com/PerryLink/dsh-lsp-actions)** |  |
| **[dsh-mask](https://github.com/PerryLink/dsh-mask)** |  |
| **[dsh-mcp-panel](https://github.com/PerryLink/dsh-mcp-panel)** |  |
| **[dsh-medrec-qc](https://github.com/PerryLink/dsh-medrec-qc)** |  |
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 CONGELADO — ver el README del repo |
| **[dsh-nsfc-form-check](https://github.com/PerryLink/dsh-nsfc-form-check)** |  |
| **[dsh-nurse-record-check](https://github.com/PerryLink/dsh-nurse-record-check)** |  |
| **[dsh-observe](https://github.com/PerryLink/dsh-observe)** |  |
| **[dsh-origin-rvc-check](https://github.com/PerryLink/dsh-origin-rvc-check)** |  |
| **[dsh-ota-review-check](https://github.com/PerryLink/dsh-ota-review-check)** |  |
| **[dsh-output-styles](https://github.com/PerryLink/dsh-output-styles)** |  |
| **[dsh-paper-doc-adapter](https://github.com/PerryLink/dsh-paper-doc-adapter)** |  |
| **[dsh-param-repair](https://github.com/PerryLink/dsh-param-repair)** |  |
| **[dsh-permission-rules](https://github.com/PerryLink/dsh-permission-rules)** |  |
| **[dsh-permit-report-check](https://github.com/PerryLink/dsh-permit-report-check)** |  |
| **[dsh-phocinae](https://github.com/PerryLink/dsh-phocinae)** |  |
| **[dsh-phone-inbox](https://github.com/PerryLink/dsh-phone-inbox)** |  |
| **[dsh-pipeline-check](https://github.com/PerryLink/dsh-pipeline-check)** |  |
| **[dsh-pleading-draft](https://github.com/PerryLink/dsh-pleading-draft)** |  |
| **[dsh-policy-brief-draft](https://github.com/PerryLink/dsh-policy-brief-draft)** |  |
| **[dsh-power-loss-split](https://github.com/PerryLink/dsh-power-loss-split)** |  |
| **[dsh-power-ticket-check](https://github.com/PerryLink/dsh-power-ticket-check)** |  |
| **[dsh-ppap-check](https://github.com/PerryLink/dsh-ppap-check)** |  |
| **[dsh-primer](https://github.com/PerryLink/dsh-primer)** |  |
| **[dsh-protest-deadline](https://github.com/PerryLink/dsh-protest-deadline)** |  |
| **[dsh-railway-window](https://github.com/PerryLink/dsh-railway-window)** |  |
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 CONGELADO — ver el README del repo |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 RETIRADO — ver el README del repositorio |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 RETIRADO — ver el README del repositorio |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
