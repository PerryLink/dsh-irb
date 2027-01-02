# dsh-irb

**Lista de verificación ética previa al envío de 18 elementos, niveles de riesgo orientativos estructurados con salvaguardas y exportación a Markdown/SARIF 2.1.0 para DeepSeek Harness.**

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![Node](https://img.shields.io/badge/node-%5E22.19%20%7C%7C%20%3E%3D24.9-brightgreen.svg)]()

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

![dsh-irb real tool-result card in DeepSeek Harness Web UI](docs/assets/dsh-irb-tool-card-2026-12-13.png)

<!-- automd:npm-downloads -->
> Descargas acumuladas en npm: **2,934** (2026-11-08 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-11-08:2026-12-21/dsh-irb); conteo bruto de npm incl. CI/espejos/bots)
<!-- /automd:npm-downloads -->

## Descripción general

`dsh-irb` ayuda a los investigadores a preparar paquetes completos de solicitud ética/IRB antes de presentarlos al comité. Examina el texto del borrador frente a una lista de verificación inicial de 18 elementos por palabras clave con localizadores de caracteres, evalúa 13 indicadores estructurados de riesgo en un nivel de riesgo orientativo con salvaguardas concretas, registra evidencia REP v1 opcional y exporta listas de verificación en Markdown y SARIF 2.1.0.

## Inicio rápido

Instala `dsh-research-core` y `dsh-irb` en tu perfil de DeepSeek Harness:

```bash
dsh plugin --profile <name> add dsh-research-core dsh-irb
```

Ejecuta `irb_check` en tu solicitud ética (`.md`/`.txt`), evalúa los factores de riesgo del estudio con `irb_risk` y exporta un resumen en Markdown + SARIF listo para envío con `irb_export`.

## Capacidades principales

- **Lista de verificación ética de 18 elementos (`irb_check`)**: Comprueba título del protocolo, investigador principal/contacto, propósito, diseño, participantes/elegibilidad, reclutamiento, consentimiento informado, asentimiento para menores, riesgos, beneficios, confidencialidad/protección de datos, grupos vulnerables, compensación, conflictos de interés, retención de datos, difusión, ética animal (3R) y bioseguridad/muestras humanas.
- **Mapeo orientativo de riesgos y salvaguardas (`irb_risk`)**: Asigna 13 indicadores estructurados (grupos vulnerables, menores, personas privadas de libertad, embarazo, deterioro cognitivo, engaño, temas sensibles, procedimientos invasivos, muestras biológicas, datos genéticos, estudios de desafío humano, terapia génica, decisiones automatizadas) a un nivel de riesgo orientativo y a las salvaguardas requeridas.
- **Exportación Markdown, SARIF 2.1.0 y REP v1 (`irb_export`)**: Combina tablas de elementos, resúmenes de riesgo orientativo y salvaguardas en Markdown y SARIF 2.1.0; los elementos opcionales ausentes se marcan como `skipped` (`not_applicable`), nunca `pass`.

## Cómo funciona

![dsh-irb checklist and risk workflow](docs/assets/dsh-irb-flow-v5-light.svg)

1. `irb_check` lee texto en línea o un archivo local del espacio de trabajo dentro de `workspaceRoot` y localiza cada uno de los 18 elementos de la lista con desplazamientos de caracteres.
2. `irb_risk` evalúa indicadores booleanos de riesgo proporcionados por el llamador y adjunta recomendaciones concretas de salvaguarda.
3. `irb_export` renderiza el informe combinado en Markdown y SARIF 2.1.0, con persistencia opcional de REP v1.

## Comandos, herramientas e interfaz

| Herramienta | Propósito |
| --- | --- |
| `irb_check` | Verifica 18 elementos de solicitud ética con localizadores de caracteres y consejos sobre brechas |
| `irb_risk` | Calcula un nivel de riesgo orientativo y salvaguardas concretas a partir de 13 indicadores estructurados de riesgo |
| `irb_export` | Exporta tablas de elementos, tablas de riesgo y salvaguardas como Markdown y SARIF 2.1.0 |

## Configuración

Todas las 13 asignaciones de salvaguardas por indicador de riesgo, la configuración de privacidad `persist`, los límites de caracteres y los códigos de error están documentados en [docs/configuration.md](docs/configuration.md).

## Límites de seguridad, permisos y limitaciones conocidas

- **Aviso sobre datos personales**: Con `persist: true` (valor por defecto), el texto de la solicitud verificado se almacena bajo `root` como evidencia REP; establece `persist: false` si tu borrador contiene datos personales sensibles que no deben almacenarse.
- **Sin conexión y solo lectura**: Nunca modifica archivos de solicitud, realiza cero solicitudes de red y trata el texto de la solicitud estrictamente como datos.
- **Solo lista de verificación inicial**: No constituye aprobación IRB/IACUC ni asesoramiento legal; la presencia de palabras clave no juzga la adecuación ética, y los archivos DOCX/PDF deben convertirse primero a `.md`/`.txt` (o extraerse mediante `dsh-doc-anchor`).

## Compatibilidad

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1` · Node.js `>=24.9.0 <25 || >=26.13.1` · OS: Windows / macOS / Linux · License: Apache-2.0
<!-- automd:compat -->

## Extensiones y uso avanzado

- **Combínalo con `dsh-dmp` y `dsh-dataset-card`**: Alinea las declaraciones de confidencialidad, retención y anonimización entre tu solicitud ética, el Plan de Gestión de Datos y la ficha de conjunto de datos (Datasheet).

## Preguntas frecuentes

**¿`irb_risk` clasifica oficialmente mi estudio como exento o de riesgo mínimo?**
No. El nivel de riesgo es estrictamente orientativo y debe ser confirmado por tu comité institucional IRB/IACUC.

**¿Por qué los elementos opcionales ausentes se marcan como `skipped` en lugar de `pass`?**
Marcar los elementos opcionales ausentes como `skipped` (`not_applicable`) mantiene honesta la pista de auditoría en lugar de inflar el conteo de aprobados.

## Ecosistema e interoperabilidad

`dsh-irb` se integra con `dsh-research-core`, `dsh-dmp`, `dsh-dataset-card`, `dsh-grant-cn` y `dsh-academic-workbench`. Consulta los 99 complementos en [docs/family.md](docs/family.md).

## Desarrollo y licencia

```bash
pnpm install
pnpm test
pnpm build
```

Licenciado bajo la [Licencia Apache-2.0](LICENSE). Complemento comunitario, no afiliado a DeepSeek.

<!-- automd:footer -->
