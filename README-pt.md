<div align="center">

<img src="https://raw.githubusercontent.com/PerryLink/dsh-irb/main/docs/assets/dsh-irb-tool-card-2026-12-13.png" width="100%" alt="Cartão real do resultado de dsh-irb: a chamada irb_export expandida na interface web do DeepSeek Harness, com os argumentos de entrada e a saída real">

<sub>a lista de 18 itens acerta 18/18 com 0 essenciais em falta; o nível de risco orientativo é greater_than_minimal (participantes vulneráveis, menores, temas sensíveis) com 3 salvaguardas recomendadas; a lista Markdown + SARIF está exportada. Uma lista de partida, não uma decisão do comité.</sub>

# dsh-irb

Versão atual `0.1.15`.

**Prepare a solicitação de ética antes que o comitê o faça — e saiba quais declarações essenciais ainda faltam.**

*Uma lista de verificação de 18 itens por palavra-chave para solicitações de ética, um nível de risco orientativo com as salvaguardas que ele implica e uma exportação Markdown + SARIF que você pode anexar à submissão.*

[English](README.md) · [简体中文](README-zh.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%5E22.19%20%7C%7C%20%3E%3D24.9-brightgreen.svg)]()

</div>

---

## O que faz

- **`irb_check`** — 18 itens: título, IP/contato, finalidade, desenho, participantes/elegibilidade, recrutamento, consentimento informado, assentimento de menores, riscos, benefícios, confidencialidade/proteção de dados, grupos vulneráveis, compensação, conflitos, retenção, divulgação, ética animal (3R) e biossegurança/amostras humanas. Os itens presentes recebem localizadores de caracteres; os itens essenciais ausentes recebem recomendações.
- **`irb_risk`** — sinalizadores estruturados (grupos vulneráveis, menores, prisioneiros, gravidez, comprometimento cognitivo, engano, temas sensíveis, procedimentos invasivos, amostras biológicas, dados genéticos, provocação em humanos, terapia gênica, decisões automatizadas) → nível orientativo mais as salvaguardas que cada fator exige.
- **`irb_export`** — Markdown (tabela de itens, tabela de risco, salvaguardas) + SARIF 2.1.0, além de evidência REP quando a solicitação é verificada.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-irb/main/docs/assets/dsh-irb-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-irb/main/docs/assets/dsh-irb-flow-v5-light.svg" width="100%" alt="dsh-irb estrutura: o texto da solicitação ou um caminho do espaço de trabalho é lido com verificações de contenção, confrontado com 18 itens de palavras-chave, registrado como checks[] de REP com pass, warn e skipped, combinado com o nível de risco orientativo e exportado para Markdown e SARIF 2.1.0">
</picture>

*Estrutura: ler → verificar → exportar; `checks[]` e o `risk` orientativo são as duas saídas, e um item opcional ausente fica como `skipped` com `code: not_applicable`, nunca como pass. Os rótulos internos do diagrama são os nomes reais de ferramentas, itens e campos, então a mesma imagem serve aos cinco idiomas.*

## O que não faz

- **Sem aprovação nem orientação jurídica.** Uma lista de verificação não substitui a decisão do IRB/IACUC; a exportação diz isso.
- **Sem julgamento de suficiência.** Detecta se uma declaração existe, não se ela é suficiente.
- **Sem padrão de classificação de risco.** O nível é orientativo e deve ser confirmado pelo comitê.
- **Sem DOCX/PDF.** Converta para `.md`/`.txt` (texto de PDF: `dsh-doc-anchor`).
- **Sem integração com o portal de submissão.**

## Fatores de risco e salvaguardas

| Sinalizador | Salvaguarda recomendada |
|---|---|
| grupos vulneráveis | procedimentos adicionais de consentimento/assentimento e supervisão independente |
| menores | assentimento adequado à idade mais consentimento dos responsáveis |
| prisioneiros | defensor independente e proteção contra coerção |
| gestantes/fetos | avaliação específica do risco fetal e materno |
| comprometimento cognitivo | avaliação de capacidade e consentimento do representante autorizado |
| engano | sessão informativa posterior e dispensa justificada da divulgação completa |
| temas sensíveis | fluxos de encaminhamento e treinamento de entrevistadores |
| procedimento invasivo | supervisão clínica, notificação de eventos adversos e regras de interrupção |
| amostras biológicas | manuseio de amostras, biossegurança e consentimento para uso secundário |
| dados genéticos | consentimento específico e política de achados incidentais |
| provocação em humanos | comitê de monitoramento de segurança e regras de escalonamento de dose |
| terapia gênica | acompanhamento de longo prazo e aprovação regulatória |
| decisões automatizadas | revisão humana e uma via de recurso |

## Ferramentas

### `irb_check`

`{ text? | path?, persist? }` → `{ ok, analysis, evidenceId?, recordPath? }`.

### `irb_risk`

`{ vulnerableGroups?, minors?, prisoners?, pregnantWomen?, cognitiveImpairment?, deception?, sensitiveTopics?, invasiveProcedure?, biologicalSamples?, geneticData?, humanChallenge?, geneTherapy?, aiDecisionMaking? }` → `{ ok, risk }`.

### `irb_export`

`{ analysis, risk?, title? }` → `{ ok, markdown, sarif }`.

### Códigos de erro

`INVALID_INPUT` · `NOT_FOUND` · `PATH_ESCAPE` · `NOT_A_FILE` · `TOO_LARGE` · `UNSUPPORTED_FILE` · `STORE_ERROR`

## Compatibilidade e instalação

| | |
|---|---|
| DeepSeek Harness | **`dsh-v0.3.0-rc.4`** (verificado em 2026-12-18); peer `>=0.1.2-rc.1 <0.2.0 \|\| >=0.1.5-alpha.1 <0.2.0 \|\| >=0.1.6-0 <0.2.0 \|\| >=0.1.7-0 <0.2.0 \|\| >=0.2.0-0 <0.4.0-0 \|\| >=0.2.1-0 <0.4.0-0 \|\| >=0.2.2-0 <0.4.0-0 \|\| >=0.2.3-0 <0.4.0-0 \|\| >=0.3.0-0 <0.4.0-0` |
| Node | `^22.19.0 \|\| >=24.9.0` (testado em `24.22.1`), apenas ESM |
| Pares | `@perrylink/dsh-research-core ^0.1.0`, `@deepseek-ai/cordis ^4.0.5-alpha.1 \|\| ~4.2.0-alpha.3`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/schemastery ^3.18.5-alpha.1 \|\| ~3.20.0-alpha.3` |
| Dependências de execução | **zero** |

```sh
dsh plugin --profile <name> add @perrylink/dsh-research-core dsh-irb
dsh --profile <name> --dump-config | grep dsh-irb
```

## Configuração

| Chave | Padrão | Significado |
|---|---|---|
| `enabled` | `true` | `false` não monta nada |
| `root` | `.irb` | raiz do armazenamento e dos registros |
| `workspaceRoot` | `process.cwd()` | os caminhos da solicitação devem resolver dentro dele |
| `maxChars` | `1000000` | limite de caracteres (falha, nunca trunca) |
| `persist` | `true` | armazena a solicitação verificada como evidência REP + registro |

## Limites de segurança

- Somente leitura sobre a solicitação; escritas apenas sob `root`.
- Contenção por `realpath`; DOCX/PDF são rejeitados com uma indicação de conversão.
- Com `persist: true` (o padrão) o texto da solicitação verificada é armazenado como evidência REP sob `root`; ele pode conter dados pessoais, então use `persist: false` ou proteja o armazenamento de acordo.
- O texto da solicitação são dados; conteúdo com aparência de instrução nunca é executado.

## Avaliação

O hero do README é agora uma **captura real do cartão de resultado da ferramenta**, `docs/assets/dsh-irb-tool-card-2026-12-13.png`: a saída real da ferramenta foi transformada por `make-session.mjs` numa sessão fixture v4 validada pelo host, renderizada pela interface web do DSH v0.3.0-rc.1 num `DSH_HOME` isolado e capturada com Playwright (2026-12-13; este repositório não inclui `samples/quickstart`, pelo que a entrada é a entrada legal mínima construída a partir do esquema da ferramenta e do README, marcada `input_constructed: true` no spec; pipeline de captura: [`00-live/fleet-2026-12-13/assets/toolview-capture/README.md`](https://github.com/PerryLink/deepseek-community-hub/blob/main/00-live/fleet-2026-12-13/assets/toolview-capture/README.md)). Os banners hero antigos gerados, o diagrama de fluxo e as imagens de demonstração permanecem em `docs/assets/` para ligações externas.

![conjunto de testes do dsh-irb: uma mockup ilustrativo (saída real renderizada) dos 3 arquivos de teste — 6 testes da lista de verificação, 7 testes de execução e ferramentas e o contrato de montagem passam](https://raw.githubusercontent.com/PerryLink/dsh-irb/main/docs/assets/dsh-irb-demo.gif)

*Animado: a saída real de `pnpm test` em 2026-11-21 (3 arquivos de teste). O plugin não tem CLI, então seu próprio conjunto de testes é a execução — lista de verificação, risco orientativo, registro REP e exportação.*

**14 testes**: itens presentes/ausentes da lista de verificação e lista de essenciais ausentes, menções genéricas de consentimento ou comitê de ética que não são confundidas com assentimento ou conteúdo animal, rejeição de texto vazio, risco mínimo, salvaguardas de menores + engano, os treze sinalizadores de risco, execução (validade do registro REP, verificações opcionais ausentes registradas como skipped, rejeição de travessia/binário/excesso de tamanho/vazio), proteções das ferramentas contra análise/risco malformados, esquemas das ferramentas, de verificação a risco e a exportação de ponta a ponta, ramos de falha e contrato do pacote.

Nenhum benchmark é declarado: a presença de palavras-chave é fixada por fixtures; não existe um corpus rotulado de solicitações de ética.

## Limitações conhecidas (v0.1)

- Apenas pistas de palavras-chave em inglês e chinês; uma declaração redigida de outra forma pode passar despercebida.
- Os sinalizadores de risco vêm de quem chama, não do texto da solicitação.
- Sem regras específicas de jurisdição (detalhes de HIPAA, GDPR e 涉及人的生命科学和医学研究伦理审查办法).
- Sem estrutura de seções para protocolos animais além da verificação de palavras-chave 3R.

## Licença

Apache-2.0. Nenhum código de terceiros em tempo de execução.

## Família e agradecimentos

<details>
<summary>Expandir todos os plugins</summary>

| Plugin | Estado |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 RETIRADO — ver o README do repositório |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 CONGELADO — ver o README do repo |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 CONGELADO — ver o README do repositório |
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
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 CONGELADO — ver o README do repo |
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
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 CONGELADO — ver o README do repo |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 RETIRADO — ver o README do repositório |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 RETIRADO — ver o README do repositório |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
