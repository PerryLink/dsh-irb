# dsh-irb

**Checklist ético pré-submissão de 18 itens, níveis de risco consultivos estruturados com salvaguardas e exportação em Markdown/SARIF 2.1.0 para DeepSeek Harness.**

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![Node](https://img.shields.io/badge/node-%5E22.19%20%7C%7C%20%3E%3D24.9-brightgreen.svg)]()

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

![dsh-irb real tool-result card in DeepSeek Harness Web UI](docs/assets/dsh-irb-tool-card-2026-12-13.png)

<!-- automd:npm-downloads -->
> Downloads acumulados no npm: **2,934** (2026-11-08 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-11-08:2026-12-21/dsh-irb); contagem bruta do npm incl. CI/espelhos/bots)
<!-- /automd:npm-downloads -->

## Visão geral

`dsh-irb` ajuda pesquisadores a montar pacotes completos de solicitação ética/IRB antes da submissão ao comitê. Ele verifica o texto do rascunho contra um checklist inicial de 18 itens por palavras-chave com localizadores de caracteres, avalia 13 sinalizadores estruturados de risco em um nível de risco consultivo com salvaguardas concretas, registra evidências REP v1 opcionais e exporta checklists em Markdown e SARIF 2.1.0.

## Início rápido

Instale `dsh-research-core` e `dsh-irb` no seu perfil DeepSeek Harness:

```bash
dsh plugin --profile <name> add dsh-research-core dsh-irb
```

Execute `irb_check` na sua solicitação ética (`.md`/`.txt`), avalie os fatores de risco do estudo com `irb_risk` e exporte um resumo pronto para submissão em Markdown + SARIF com `irb_export`.

## Recursos principais

- **Checklist ético de 18 itens (`irb_check`)**: Verifica título do protocolo, pesquisador principal/contato, objetivo, desenho, participantes/elegibilidade, recrutamento, consentimento informado, assentimento para menores, riscos, benefícios, confidencialidade/proteção de dados, grupos vulneráveis, compensação, conflitos de interesse, retenção de dados, disseminação, ética animal (3Rs) e biossegurança/amostras humanas.
- **Mapeamento consultivo de risco e salvaguardas (`irb_risk`)**: Mapeia 13 sinalizadores estruturados (grupos vulneráveis, menores, pessoas privadas de liberdade, gravidez, comprometimento cognitivo, engano, temas sensíveis, procedimentos invasivos, amostras biológicas, dados genéticos, desafio humano, terapia gênica, decisões automatizadas) para um nível de risco consultivo e salvaguardas exigidas.
- **Exportação Markdown, SARIF 2.1.0 e REP v1 (`irb_export`)**: Combina tabelas de itens, resumos de risco consultivo e salvaguardas em Markdown e SARIF 2.1.0; itens opcionais ausentes são marcados como `skipped` (`not_applicable`), nunca `pass`.

## Como funciona

![dsh-irb checklist and risk workflow](docs/assets/dsh-irb-flow-v5-light.svg)

1. `irb_check` lê texto inline ou um arquivo local do workspace dentro de `workspaceRoot` e localiza cada um dos 18 itens do checklist com deslocamentos de caracteres.
2. `irb_risk` avalia sinalizadores booleanos de risco fornecidos pelo chamador e anexa recomendações concretas de salvaguarda.
3. `irb_export` renderiza o relatório combinado em Markdown e SARIF 2.1.0, com persistência opcional de REP v1.

## Comandos, ferramentas e interface

| Ferramenta | Finalidade |
| --- | --- |
| `irb_check` | Verifica 18 itens de solicitação ética com localizadores de caracteres e orientação sobre lacunas |
| `irb_risk` | Calcula um nível de risco consultivo e salvaguardas concretas a partir de 13 sinalizadores estruturados de risco |
| `irb_export` | Exporta tabelas de itens, tabelas de risco e salvaguardas como Markdown e SARIF 2.1.0 |

## Configuração

Todos os 13 mapeamentos de salvaguardas por sinalizador de risco, configurações de privacidade `persist`, limites de caracteres e códigos de error estão documentados em [docs/configuration.md](docs/configuration.md).

## Limites de segurança, permissões e limitações conhecidas

- **Aviso sobre dados pessoais**: Com `persist: true` (padrão), o texto verificado da solicitação é armazenado em `root` como evidência REP; defina `persist: false` se seu rascunho contiver dados pessoais sensíveis que não devem ser armazenados.
- **Offline e somente leitura**: Nunca modifica arquivos de solicitação, faz zero requisições de rede e trata o texto da solicitação estritamente como dados.
- **Apenas checklist inicial**: Não constitui aprovação IRB/IACUC nem aconselhamento jurídico; a presença de palavras-chave não avalia a adequação ética, e arquivos DOCX/PDF devem ser convertidos primeiro para `.md`/`.txt` (ou extraídos via `dsh-doc-anchor`).

## Compatibilidade

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1` · Node.js `>=24.9.0 <25 || >=26.13.1` · OS: Windows / macOS / Linux · License: Apache-2.0
<!-- automd:compat -->

## Extensões e uso avançado

- **Combine com `dsh-dmp` e `dsh-dataset-card`**: Alinhe declarações de confidencialidade, retenção e anonimização entre sua solicitação ética, o Plano de Gestão de Dados e o Datasheet.

## Perguntas frequentes

**`irb_risk` classifica oficialmente meu estudo como isento ou de risco mínimo?**
Não. O nível de risco é estritamente consultivo e deve ser confirmado pelo seu comitê institucional IRB/IACUC.

**Por que itens opcionais ausentes são marcados como `skipped` em vez de `pass`?**
Marcar itens opcionais ausentes como `skipped` (`not_applicable`) mantém a trilha de auditoria honesta em vez de inflar contagens de aprovação.

## Ecossistema e interoperabilidade

`dsh-irb` integra-se com `dsh-research-core`, `dsh-dmp`, `dsh-dataset-card`, `dsh-grant-cn` e `dsh-academic-workbench`. Veja todos os 99 plugins em [docs/family.md](docs/family.md).

## Desenvolvimento e licença

```bash
pnpm install
pnpm test
pnpm build
```

Licenciado sob a [Licença Apache-2.0](LICENSE). Plugin comunitário, não afiliado à DeepSeek.

<!-- automd:footer -->
